package in.nobroker.swap;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.Manifest;
import android.content.ActivityNotFoundException;
import android.content.pm.PackageManager;
import android.provider.MediaStore;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Handler;
import android.os.Looper;
import android.webkit.ConsoleMessage;
import android.webkit.GeolocationPermissions;
import android.webkit.ValueCallback;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

public class MainActivity extends Activity {
    private static final String TAG = "NoBrokerSwapNative";
    private WebView mWebView;
    private Vibrator mVibrator;

    public class NoBrokerNativeBridge {
        private Context mContext;

        NoBrokerNativeBridge(Context context) {
            mContext = context;
        }

        @JavascriptInterface
        public String getPlatform() {
            return "android-native";
        }

        @JavascriptInterface
        public String getAppVersion() {
            return "1.0.0-prod";
        }

        @JavascriptInterface
        public void triggerHaptic(int durationMs) {
            try {
                if (mVibrator != null && mVibrator.hasVibrator()) {
                    mVibrator.vibrate(durationMs > 0 ? durationMs : 40);
                }
            } catch (Exception e) {
                Log.w(TAG, "Haptic error: " + e.getMessage());
            }
        }

        @JavascriptInterface
        public void logEvent(String eventName, String payload) {
            Log.i(TAG, "[Event] " + eventName + ": " + payload);
        }

        @JavascriptInterface
        public String getSuggestedBackendUrl() {
            return getBackendUrl();
        }

        @JavascriptInterface
        public void setBackendUrl(String url) {
            saveBackendUrl(url);
        }

        @JavascriptInterface
        public void requestLocation(final String callbackId) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    startLocationRequest(callbackId);
                }
            });
        }

        // HMAC-SHA256 request signature; the key stays in the Java layer and never reaches the web bundle
        @JavascriptInterface
        public String signRequest(String method, String pathAndQuery, String ts, String nonce, String bodyHash) {
            try {
                javax.crypto.Mac mac = javax.crypto.Mac.getInstance("HmacSHA256");
                mac.init(new javax.crypto.spec.SecretKeySpec(Secrets.APP_SIGNING_KEY.getBytes("UTF-8"), "HmacSHA256"));
                byte[] out = mac.doFinal((method.toUpperCase() + "\n" + pathAndQuery + "\n" + ts + "\n" + nonce + "\n" + bodyHash).getBytes("UTF-8"));
                StringBuilder sb = new StringBuilder();
                for (byte b : out) sb.append(String.format("%02x", b));
                return sb.toString();
            } catch (Exception e) {
                Log.e(TAG, "Signing failed: " + e.getMessage());
                return "";
            }
        }

        @JavascriptInterface
        public void shareText(final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent send = new Intent(Intent.ACTION_SEND);
                    send.setType("text/plain");
                    send.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(send, "Share your swap listing"));
                }
            });
        }

        // Share code from an nbswap://swap/CODE link; returned once, then cleared
        @JavascriptInterface
        public String getPendingShare() {
            String code = mPendingShare;
            mPendingShare = null;
            return code;
        }

        @JavascriptInterface
        public void openNoBrokerApp(String section) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    launchNoBrokerApp();
                }
            });
        }
    }

    private static final String NOBROKER_PACKAGE = "com.nobroker.app";
    private static final int REQUEST_FILE_CHOOSER = 1001;
    private static final int REQUEST_LOCATION = 1002;

    private ValueCallback<Uri[]> mFilePathCallback;
    private String mPendingGeoOrigin;
    private GeolocationPermissions.Callback mPendingGeoCallback;

    // Opens the installed NoBroker app; falls back to its Play Store page, then the website
    private void launchNoBrokerApp() {
        Intent launch = new Intent(Intent.ACTION_MAIN);
        launch.addCategory(Intent.CATEGORY_LAUNCHER);
        launch.setPackage(NOBROKER_PACKAGE);
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(launch);
            return;
        } catch (ActivityNotFoundException e) {
            Log.i(TAG, "NoBroker app not installed, opening store");
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + NOBROKER_PACKAGE)));
        } catch (ActivityNotFoundException e) {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://www.nobroker.in/")));
        }
    }

    private static final int REQUEST_NATIVE_LOCATION = 1003;
    private String mPendingShare;

    private void readShareIntent(Intent intent) {
        if (intent == null || intent.getData() == null) return;
        Uri data = intent.getData();
        if ("nbswap".equals(data.getScheme()) && "swap".equals(data.getHost()) && data.getLastPathSegment() != null) {
            mPendingShare = data.getLastPathSegment();
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        readShareIntent(intent);
        if (mPendingShare != null && mWebView != null) {
            mWebView.evaluateJavascript("window.app && window.app.handleIncomingShare()", null);
        }
    }
    private String mPendingLocationCallback;

    // ---------- Native location for "Use current location" ----------

    private void startLocationRequest(String callbackId) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                && checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED
                && checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            mPendingLocationCallback = callbackId;
            requestPermissions(new String[] {
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            }, REQUEST_NATIVE_LOCATION);
            return;
        }
        fetchLocation(callbackId);
    }

    private void fetchLocation(final String callbackId) {
        final LocationManager lm = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
        if (lm == null) {
            deliverLocation(callbackId, null, "Location is not available on this phone.");
            return;
        }
        boolean gpsOn = lm.isProviderEnabled(LocationManager.GPS_PROVIDER);
        boolean netOn = lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER);
        if (!gpsOn && !netOn) {
            deliverLocation(callbackId, null, "Location is turned off. Turn it on in quick settings, or type your locality.");
            return;
        }
        try {
            Location best = null;
            for (String provider : new String[] { LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER }) {
                Location l = lm.getLastKnownLocation(provider);
                if (l != null && (best == null || l.getTime() > best.getTime())) best = l;
            }
            if (best != null && System.currentTimeMillis() - best.getTime() < 2 * 60 * 1000) {
                deliverLocation(callbackId, best, null);
                return;
            }
            final Location fallback = best;
            final boolean[] done = { false };
            final LocationListener listener = new LocationListener() {
                @Override public void onLocationChanged(Location location) {
                    if (done[0]) return;
                    done[0] = true;
                    lm.removeUpdates(this);
                    deliverLocation(callbackId, location, null);
                }
                @Override public void onStatusChanged(String p, int s, Bundle b) {}
                @Override public void onProviderEnabled(String p) {}
                @Override public void onProviderDisabled(String p) {}
            };
            if (netOn) lm.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 0, 0, listener, Looper.getMainLooper());
            if (gpsOn) lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 0, 0, listener, Looper.getMainLooper());
            new Handler(Looper.getMainLooper()).postDelayed(new Runnable() {
                @Override public void run() {
                    if (done[0]) return;
                    done[0] = true;
                    lm.removeUpdates(listener);
                    if (fallback != null) deliverLocation(callbackId, fallback, null);
                    else deliverLocation(callbackId, null, "Could not get a location fix. Move near a window, or type your locality.");
                }
            }, 15000);
        } catch (SecurityException e) {
            deliverLocation(callbackId, null, "Location permission was denied. Allow it in settings, or type your locality.");
        }
    }

    private void deliverLocation(String callbackId, Location loc, String error) {
        String js = loc != null
            ? "window.__nbLocationCallbacks && window.__nbLocationCallbacks['" + callbackId + "'] && window.__nbLocationCallbacks['" + callbackId + "'](" + loc.getLatitude() + "," + loc.getLongitude() + ",null)"
            : "window.__nbLocationCallbacks && window.__nbLocationCallbacks['" + callbackId + "'] && window.__nbLocationCallbacks['" + callbackId + "'](null,null," + org.json.JSONObject.quote(error) + ")";
        mWebView.evaluateJavascript(js, null);
    }

    private static final String PREFS_NAME = "nobroker_swap_prefs";
    private static final String PREF_BACKEND_URL = "backend_url";

    // Backend URL resolution order:
    // 1. Saved override (from the "backend_url" launch extra or the JS bridge)
    // 2. Emulator: 10.0.2.2 routes to the host machine's localhost:3001
    // 3. Physical device: 127.0.0.1:3001, forwarded over USB with `adb reverse tcp:3001 tcp:3001`
    private String getBackendUrl() {
        String saved = getSharedPreferences(PREFS_NAME, MODE_PRIVATE).getString(PREF_BACKEND_URL, null);
        if (saved != null && !saved.isEmpty()) {
            return saved;
        }
        if (isEmulator()) return "http://10.0.2.2:3001";
        // Wi-Fi deployment address baked in at build time; USB (adb reverse) otherwise
        return Secrets.DEFAULT_BACKEND_URL.isEmpty() ? "http://127.0.0.1:3001" : Secrets.DEFAULT_BACKEND_URL;
    }

    private void saveBackendUrl(String url) {
        String value = url == null ? "" : url.trim();
        if (value.endsWith("/")) {
            value = value.substring(0, value.length() - 1);
        }
        getSharedPreferences(PREFS_NAME, MODE_PRIVATE).edit().putString(PREF_BACKEND_URL, value).apply();
        Log.i(TAG, "Backend URL set to: " + (value.isEmpty() ? "(default)" : value));
    }

    private static boolean isEmulator() {
        return Build.FINGERPRINT.startsWith("generic")
            || Build.FINGERPRINT.contains("emulator")
            || Build.MODEL.contains("Emulator")
            || Build.MODEL.contains("Android SDK built for")
            || Build.HARDWARE.contains("goldfish")
            || Build.HARDWARE.contains("ranchu")
            || Build.PRODUCT.contains("sdk");
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Immersive and branding status bar styling
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            Window window = getWindow();
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            window.setStatusBarColor(Color.parseColor("#0F172A"));
            window.setNavigationBarColor(Color.parseColor("#0F172A"));
        }

        mVibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);

        // Optional override: adb shell am start -n in.nobroker.swap/.MainActivity -e backend_url http://HOST:3001
        readShareIntent(getIntent());
        Intent launchIntent = getIntent();
        if (launchIntent != null && launchIntent.hasExtra("backend_url")) {
            saveBackendUrl(launchIntent.getStringExtra("backend_url"));
        }

        // Programmatic full-screen layout
        FrameLayout rootLayout = new FrameLayout(this);
        rootLayout.setBackgroundColor(Color.parseColor("#0A0E1A"));

        mWebView = new WebView(this);
        mWebView.setBackgroundColor(Color.parseColor("#0A0E1A"));
        mWebView.setLayoutParams(new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ));

        setupWebView();

        rootLayout.addView(mWebView);
        setContentView(rootLayout);

        // Load built high-performance single page application
        mWebView.loadUrl("file:///android_asset/index.html");
    }

    private void setupWebView() {
        WebSettings settings = mWebView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setLoadsImagesAutomatically(true);
        settings.setGeolocationEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);

        // Add JavaScript interface for native capabilities
        mWebView.addJavascriptInterface(new NoBrokerNativeBridge(this), "NoBrokerNative");

        mWebView.setWebChromeClient(new WebChromeClient() {
            // <input type="file">: gallery / files, plus camera recording when the input asks for capture
            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback, FileChooserParams params) {
                if (mFilePathCallback != null) {
                    mFilePathCallback.onReceiveValue(null);
                }
                mFilePathCallback = filePathCallback;
                Intent picker = params.createIntent();
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    picker.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }
                Intent chooser = picker;
                String[] types = params.getAcceptTypes();
                boolean wantsVideo = types != null && types.length > 0 && types[0] != null && types[0].startsWith("video");
                if (wantsVideo && params.isCaptureEnabled()) {
                    chooser = new Intent(MediaStore.ACTION_VIDEO_CAPTURE);
                } else if (wantsVideo) {
                    chooser = Intent.createChooser(picker, "Choose a video");
                    chooser.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[] { new Intent(MediaStore.ACTION_VIDEO_CAPTURE) });
                }
                try {
                    startActivityForResult(chooser, REQUEST_FILE_CHOOSER);
                } catch (ActivityNotFoundException e) {
                    mFilePathCallback = null;
                    return false;
                }
                return true;
            }

            // navigator.geolocation: ask Android for location permission, then answer the page
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M
                        || checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                    callback.invoke(origin, true, false);
                    return;
                }
                mPendingGeoOrigin = origin;
                mPendingGeoCallback = callback;
                requestPermissions(new String[] {
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION
                }, REQUEST_LOCATION);
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                Log.d(TAG, "[WebView Console] " + consoleMessage.message() +
                    " -- From line " + consoleMessage.lineNumber() +
                    " of " + consoleMessage.sourceId());
                return true;
            }
        });

        mWebView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url.startsWith("file:///android_asset/") || url.startsWith(getBackendUrl()) || url.contains("localhost") || url.contains("10.0.2.2")) {
                    return false;
                }
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    startActivity(intent);
                    return true;
                } catch (Exception e) {
                    Log.e(TAG, "Failed to launch intent: " + e.getMessage());
                    return false;
                }
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                super.onPageStarted(view, url, favicon);
                Log.d(TAG, "Loading URL: " + url);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                Log.i(TAG, "Page loaded successfully: " + url);
            }
        });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode != REQUEST_FILE_CHOOSER || mFilePathCallback == null) {
            super.onActivityResult(requestCode, resultCode, data);
            return;
        }
        Uri[] results = null;
        if (resultCode == RESULT_OK && data != null) {
            if (data.getClipData() != null) {
                int count = data.getClipData().getItemCount();
                results = new Uri[count];
                for (int i = 0; i < count; i++) {
                    results[i] = data.getClipData().getItemAt(i).getUri();
                }
            } else if (data.getData() != null) {
                results = new Uri[] { data.getData() };
            }
        }
        mFilePathCallback.onReceiveValue(results);
        mFilePathCallback = null;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        if (requestCode == REQUEST_NATIVE_LOCATION && mPendingLocationCallback != null) {
            boolean granted = false;
            for (int r : grantResults) {
                if (r == PackageManager.PERMISSION_GRANTED) granted = true;
            }
            String id = mPendingLocationCallback;
            mPendingLocationCallback = null;
            if (granted) fetchLocation(id);
            else deliverLocation(id, null, "Location permission was denied. Allow it in settings, or type your locality.");
            return;
        }
        if (requestCode == REQUEST_LOCATION && mPendingGeoCallback != null) {
            boolean granted = false;
            for (int r : grantResults) {
                if (r == PackageManager.PERMISSION_GRANTED) granted = true;
            }
            mPendingGeoCallback.invoke(mPendingGeoOrigin, granted, false);
            mPendingGeoCallback = null;
            mPendingGeoOrigin = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (mWebView != null && mWebView.canGoBack()) {
            mWebView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (mWebView != null) {
            mWebView.onResume();
        }
    }

    @Override
    protected void onPause() {
        if (mWebView != null) {
            mWebView.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (mWebView != null) {
            mWebView.destroy();
        }
        super.onDestroy();
    }
}
