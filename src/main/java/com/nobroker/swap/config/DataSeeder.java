package com.nobroker.swap.config;

import com.nobroker.swap.entity.*;
import com.nobroker.swap.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BilateralMatchRepository matchRepository;
    private final TenancyTransitionRepository transitionRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      BilateralMatchRepository matchRepository,
                      TenancyTransitionRepository transitionRepository,
                      ChatMessageRepository chatMessageRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.matchRepository = matchRepository;
        this.transitionRepository = transitionRepository;
        this.chatMessageRepository = chatMessageRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return; // Already seeded
        }

        String commonPassword = passwordEncoder.encode("password123");

        // 1. CURRENT USER: Aditya Sharma (Bangalore -> Pune)
        User aditya = new User();
        aditya.setExternalId("user-current-001");
        aditya.setName("Aditya Sharma");
        aditya.setEmail("aditya.sharma@techcorp.in");
        aditya.setPhone("+91 98765 43210");
        aditya.setPassword(commonPassword);
        aditya.setAvatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80");
        aditya.setRoleTitle("Staff Software Engineer");
        aditya.setCompany("TechCorp India");
        aditya.setRole(Role.ROLE_VERIFIED_SWAPPER);
        aditya.setIsVerified(true);
        aditya.setIrisStatus("Matched 99.4%");
        aditya.setTenancyDocVerified(true);
        aditya.setLandlordConsentReceived(true);
        aditya.setRating(4.95);
        aditya.setSwapsCompleted(0);
        aditya.setRelocationReason("Transferring to Pune office cluster for executive systems leadership.");

        Property adityaProp = new Property();
        adityaProp.setPropertyCode("blr-kora-402");
        adityaProp.setTitle("Sunlit 2BHK with Lush Balcony & Work Pod");
        adityaProp.setCity("Bangalore");
        adityaProp.setLocality("Koramangala 4th Block");
        adityaProp.setSubLocality("4th Cross");
        adityaProp.setAddress("Tranquil Heights, 4th Cross, Koramangala 4th Block, Bengaluru");
        adityaProp.setRent(36500.0);
        adityaProp.setDeposit(100000.0);
        adityaProp.setBhk("2 BHK");
        adityaProp.setSqft(1200);
        adityaProp.setFloor("3rd of 4 Floors (Lift available)");
        adityaProp.setFurnishing("Fully Furnished");
        adityaProp.setAvailableFrom("2026-11-01");
        adityaProp.setSocietyName("Tranquil Residency Koramangala");
        adityaProp.setPhotos(Arrays.asList(
                "https://images.nobroker.in/images/ff808181681cb78101681ce5bb8925be/ff808181681cb78101681ce5bb8925be_75956_503526_medium.jpg",
                "https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg"
        ));
        adityaProp.setVibe(new PropertyVibe(true, "All Welcome (Non-Veg OK)", "Permitted responsibly", 
                "Very Peaceful / WFH Haven", "Super Chill NRI Owner (Singapore, zero intrusion)", "1 Covered Car + 1 Bike"));
        adityaProp.setFurnitureToSwap(Arrays.asList(
                "L-Shaped 5 Seater Linen Sofa", "Sheesham Wood 4-Seater Dining Table",
                "LG 260L Inverter Refrigerator", "King Size Teak Bed", "Dual Monitor Standing Desk"
        ));
        adityaProp.setAmenities(Arrays.asList("100% DG Power Backup", "Gated 24/7 Security & CCTV", "High-Speed ACT Fiber 300 Mbps"));
        aditya.setProperty(adityaProp);

        SwapPreferences adityaWants = new SwapPreferences();
        adityaWants.setTargetCity("Pune");
        adityaWants.setPreferredLocalities(Arrays.asList("Koregaon Park", "Kalyani Nagar", "Viman Nagar"));
        adityaWants.setBhk("2 BHK");
        adityaWants.setMinRent(30000.0);
        adityaWants.setMaxRent(40000.0);
        adityaWants.setRentParityTolerance(3500.0);
        adityaWants.setFurnishing("Fully Furnished");
        adityaWants.setMoveInDate("2026-11-01");
        adityaWants.setPetFriendly(true);
        adityaWants.setFoodPreference("Non-Veg Friendly");
        adityaWants.setAlcoholPolicy("Allowed");
        adityaWants.setNoiseLevel("Peaceful / WFH Friendly");
        adityaWants.setParkingNeeded("Covered Car Parking");
        adityaWants.setWillingToSwapFurniture(true);
        adityaWants.setCustomCriteria(Arrays.asList(
                "Good balcony with natural sunlight",
                "Quiet neighborhood for remote calls",
                "Reliable society power backup"
        ));
        adityaWants.setLlmSummaryPrompt("Moving to Pune near Koregaon Park in Nov. Need furnished 2BHK under ₹40k, pet-friendly, with parking.");
        aditya.setSwapPreferences(adityaWants);

        aditya = userRepository.save(aditya);

        // 2. CANDIDATE 1: Priya Deshmukh (Pune -> Bangalore)
        User priya = new User();
        priya.setExternalId("candidate-pune-01");
        priya.setName("Priya Deshmukh");
        priya.setEmail("priya.deshmukh@payedge.in");
        priya.setPhone("+91 98220 11223");
        priya.setPassword(commonPassword);
        priya.setAvatar("https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80");
        priya.setRoleTitle("Principal Product Manager");
        priya.setCompany("PayEdge India");
        priya.setRole(Role.ROLE_VERIFIED_SWAPPER);
        priya.setIsVerified(true);
        priya.setIrisStatus("VERIFIED");
        priya.setTenancyDocVerified(true);
        priya.setLandlordConsentReceived(true);
        priya.setRating(4.95);
        priya.setSwapsCompleted(1);
        priya.setRelocationReason("Promoted to lead Bangalore Fintech Core org at Koramangala. Relocating permanently!");

        Property priyaProp = new Property();
        priyaProp.setPropertyCode("pne-kp-101");
        priyaProp.setTitle("Designer Sunlit 2BHK in Koregaon Park Lane 5");
        priyaProp.setCity("Pune");
        priyaProp.setLocality("Koregaon Park");
        priyaProp.setSubLocality("Lane 5 (Near German Bakery)");
        priyaProp.setAddress("Gulmohar Enclave, Lane 5, Koregaon Park, Pune");
        priyaProp.setRent(38000.0);
        priyaProp.setDeposit(90000.0);
        priyaProp.setBhk("2 BHK");
        priyaProp.setSqft(1260);
        priyaProp.setFloor("2nd Floor with Garden View");
        priyaProp.setFurnishing("Fully Furnished");
        priyaProp.setAvailableFrom("2026-11-01");
        priyaProp.setSocietyName("Gulmohar Woods Gated Society");
        priyaProp.setPhotos(Arrays.asList(
                "https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg",
                "https://images.nobroker.in/images/8aa999cc9f5f8bc1019f5f993c700751/8aa999cc9f5f8bc1019f5f993c700751_83296_188027_medium.jpg"
        ));
        priyaProp.setVibe(new PropertyVibe(true, "All Welcome (Non-Veg OK)", "Allowed",
                "Peaceful / WFH Friendly", "Chill Senior Advocate (Visits only for annual agreement renewal)", "Covered Car Parking"));
        priyaProp.setFurnitureToSwap(Arrays.asList(
                "Teakwood 5-Seater Sofa", "Custom Solid Wood Dining Set", "Bosch 7kg Front-Load Washing Machine"
        ));
        priyaProp.setAmenities(Arrays.asList("Clubhouse & Gym", "24/7 Full Power Backup", "Covered Basement Car Park"));
        priya.setProperty(priyaProp);

        SwapPreferences priyaWants = new SwapPreferences();
        priyaWants.setTargetCity("Bangalore");
        priyaWants.setPreferredLocalities(Arrays.asList("Koramangala", "HSR Layout", "Indiranagar"));
        priyaWants.setBhk("2 BHK");
        priyaWants.setMinRent(34000.0);
        priyaWants.setMaxRent(39000.0);
        priyaWants.setRentParityTolerance(3000.0);
        priyaWants.setFurnishing("Fully Furnished");
        priyaWants.setMoveInDate("2026-11-01");
        priyaWants.setPetFriendly(true);
        priyaWants.setFoodPreference("Non-Veg Friendly");
        priyaWants.setParkingNeeded("Covered Car Parking");
        priyaWants.setWillingToSwapFurniture(true);
        priya.setSwapPreferences(priyaWants);

        priya = userRepository.save(priya);

        // 3. CANDIDATE 2: Rohan & Ananya Kulkarni (Viman Nagar Pune -> Bangalore)
        User rohan = new User();
        rohan.setExternalId("candidate-pune-02");
        rohan.setName("Rohan & Ananya Kulkarni");
        rohan.setEmail("rohan.kulkarni@atlassian.com");
        rohan.setPhone("+91 97660 33445");
        rohan.setPassword(commonPassword);
        rohan.setAvatar("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");
        rohan.setRoleTitle("Engineering Manager");
        rohan.setCompany("Atlassian");
        rohan.setRole(Role.ROLE_VERIFIED_SWAPPER);
        rohan.setIsVerified(true);
        rohan.setRating(4.88);
        rohan.setRelocationReason("Relocating to Bangalore Koramangala HQ for executive tenure.");

        Property rohanProp = new Property();
        rohanProp.setPropertyCode("pne-vm-102");
        rohanProp.setTitle("Lakeside 2BHK with Terrace Lounge in Viman Nagar");
        rohanProp.setCity("Pune");
        rohanProp.setLocality("Viman Nagar");
        rohanProp.setSubLocality("Near Symbiosis Campus");
        rohanProp.setAddress("Silver Crest Residences, Viman Nagar, Pune");
        rohanProp.setRent(34500.0);
        rohanProp.setDeposit(85000.0);
        rohanProp.setBhk("2 BHK");
        rohanProp.setSqft(1180);
        rohanProp.setFloor("5th of 8 Floors");
        rohanProp.setFurnishing("Fully Furnished");
        rohanProp.setAvailableFrom("2026-11-05");
        rohanProp.setSocietyName("Silver Crest Grand Heights");
        rohanProp.setPhotos(Collections.singletonList("https://images.nobroker.in/images/8aa99c3ca09fb14501a0a03b325c5493/8aa99c3ca09fb14501a0a03b325c5493_42638_250190_medium.jpg"));
        rohanProp.setVibe(new PropertyVibe(true, "All Welcome", "Allowed", "Peaceful Society", "Tech mentor in London", "Covered Car Parking"));
        rohanProp.setAmenities(Arrays.asList("Swimming Pool & Gym", "24/7 Generator Backup"));
        rohan.setProperty(rohanProp);

        SwapPreferences rohanWants = new SwapPreferences();
        rohanWants.setTargetCity("Bangalore");
        rohanWants.setPreferredLocalities(Arrays.asList("Koramangala", "BTM Layout", "HSR Layout"));
        rohanWants.setBhk("2 BHK");
        rohanWants.setMinRent(33000.0);
        rohanWants.setMaxRent(38000.0);
        rohanWants.setPetFriendly(true);
        rohanWants.setWillingToSwapFurniture(true);
        rohan.setSwapPreferences(rohanWants);

        userRepository.save(rohan);

        // 4. CANDIDATE 3: Tanvi Mehta (Kalyani Nagar Pune -> Bangalore)
        User tanvi = new User();
        tanvi.setExternalId("candidate-pune-03");
        tanvi.setName("Tanvi Mehta");
        tanvi.setEmail("tanvi.mehta@studioindigo.design");
        tanvi.setPhone("+91 98450 77889");
        tanvi.setPassword(commonPassword);
        tanvi.setAvatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80");
        tanvi.setRoleTitle("Design Lead");
        tanvi.setCompany("Studio Indigo");
        tanvi.setRole(Role.ROLE_VERIFIED_SWAPPER);
        tanvi.setIsVerified(true);
        tanvi.setRating(4.92);
        tanvi.setRelocationReason("Setting up design practice in Bangalore.");

        Property tanviProp = new Property();
        tanviProp.setPropertyCode("pne-kn-103");
        tanviProp.setTitle("Artisan 2BHK with Wraparound Balcony in Kalyani Nagar");
        tanviProp.setCity("Pune");
        tanviProp.setLocality("Kalyani Nagar");
        tanviProp.setAddress("Fortaleza Court, Kalyani Nagar, Pune");
        tanviProp.setRent(39000.0);
        tanviProp.setDeposit(95000.0);
        tanviProp.setBhk("2 BHK");
        tanviProp.setSqft(1320);
        tanviProp.setFloor("3rd Floor");
        tanviProp.setFurnishing("Fully Furnished");
        tanviProp.setAvailableFrom("2026-11-01");
        tanviProp.setSocietyName("Fortaleza Premium Co-op Society");
        tanviProp.setPhotos(Collections.singletonList("https://images.nobroker.in/images/8a9f97838bb7024e018bb7d93e017d56/8a9f97838bb7024e018bb7d93e017d56_6320_47811_medium.jpg"));
        tanviProp.setVibe(new PropertyVibe(true, "All Welcome", "Allowed", "Artistic & Quiet", "Remote Owner", "Covered Car Parking"));
        tanvi.setProperty(tanviProp);

        SwapPreferences tanviWants = new SwapPreferences();
        tanviWants.setTargetCity("Bangalore");
        tanviWants.setPreferredLocalities(Arrays.asList("Koramangala", "Indiranagar", "Domlur"));
        tanviWants.setBhk("2 BHK");
        tanviWants.setMinRent(35000.0);
        tanviWants.setMaxRent(40000.0);
        tanviWants.setPetFriendly(true);
        tanviWants.setFoodPreference("Non-Veg Friendly");
        tanviWants.setWillingToSwapFurniture(true);
        tanvi.setSwapPreferences(tanviWants);

        userRepository.save(tanvi);

        // 5. CANDIDATE 4: Vikram Malhotra (Baner Pune -> Bangalore)
        User vikram = new User();
        vikram.setExternalId("candidate-pune-04");
        vikram.setName("Vikram Malhotra");
        vikram.setEmail("vikram.malhotra@aws.in");
        vikram.setPhone("+91 99887 66554");
        vikram.setPassword(commonPassword);
        vikram.setAvatar("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80");
        vikram.setRoleTitle("Solutions Architect");
        vikram.setCompany("AWS India");
        vikram.setRole(Role.ROLE_VERIFIED_SWAPPER);
        vikram.setIsVerified(true);
        vikram.setRating(4.75);

        Property vikramProp = new Property();
        vikramProp.setPropertyCode("pne-baner-104");
        vikramProp.setTitle("Spacious 2.5 BHK High-Rise in Baner");
        vikramProp.setCity("Pune");
        vikramProp.setLocality("Baner");
        vikramProp.setAddress("Aura Grande, Baner, Pune");
        vikramProp.setRent(36000.0);
        vikramProp.setDeposit(80000.0);
        vikramProp.setBhk("2.5 BHK");
        vikramProp.setSqft(1380);
        vikramProp.setFloor("9th of 14 Floors");
        vikramProp.setFurnishing("Semi Furnished");
        vikramProp.setAvailableFrom("2026-11-10");
        vikramProp.setSocietyName("Aura Grande Society");
        vikramProp.setVibe(new PropertyVibe(false, "Pure Veg Preferred", "Moderate", "Quiet", "Traditional owner", "Covered Car Parking"));
        vikram.setProperty(vikramProp);

        SwapPreferences vikramWants = new SwapPreferences();
        vikramWants.setTargetCity("Bangalore");
        vikramWants.setPreferredLocalities(Arrays.asList("Whitefield", "Sarjapur", "Koramangala"));
        vikramWants.setBhk("2 BHK");
        vikramWants.setMinRent(33000.0);
        vikramWants.setMaxRent(39000.0);
        vikramWants.setPetFriendly(false);
        vikramWants.setFoodPreference("Pure Veg");
        vikram.setSwapPreferences(vikramWants);

        userRepository.save(vikram);

        // 6. CANDIDATE 5: Kabir Mathur (Bandra West Mumbai -> Bangalore)
        User kabir = new User();
        kabir.setExternalId("candidate-mum-05");
        kabir.setName("Kabir Mathur");
        kabir.setEmail("kabir.mathur@netflix.com");
        kabir.setPhone("+91 98111 22334");
        kabir.setPassword(commonPassword);
        kabir.setAvatar("https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80");
        kabir.setRoleTitle("Creative Producer");
        kabir.setCompany("Netflix India");
        kabir.setRole(Role.ROLE_VERIFIED_SWAPPER);
        kabir.setIsVerified(true);
        kabir.setRating(4.85);

        Property kabirProp = new Property();
        kabirProp.setPropertyCode("mum-bd-105");
        kabirProp.setTitle("Chic Sea-Breeze 2BHK in Bandra West");
        kabirProp.setCity("Mumbai");
        kabirProp.setLocality("Bandra West");
        kabirProp.setAddress("Ocean Breeze Apartments, Bandra West, Mumbai");
        kabirProp.setRent(58000.0);
        kabirProp.setDeposit(150000.0);
        kabirProp.setBhk("2 BHK");
        kabirProp.setSqft(980);
        kabirProp.setFloor("4th Floor");
        kabirProp.setFurnishing("Fully Furnished");
        kabirProp.setAvailableFrom("2026-11-01");
        kabirProp.setSocietyName("Ocean Breeze CHS");
        kabirProp.setVibe(new PropertyVibe(true, "All Welcome", "Allowed", "Lively", "Celebrity architect", "Open Parking"));
        kabir.setProperty(kabirProp);

        SwapPreferences kabirWants = new SwapPreferences();
        kabirWants.setTargetCity("Bangalore");
        kabirWants.setPreferredLocalities(Arrays.asList("Koramangala", "Indiranagar"));
        kabirWants.setBhk("2 BHK");
        kabirWants.setMinRent(35000.0);
        kabirWants.setMaxRent(45000.0);
        kabirWants.setPetFriendly(true);
        kabir.setSwapPreferences(kabirWants);

        userRepository.save(kabir);

        // 7. ACTIVE MUTUAL MATCH: Aditya Sharma ⇄ Priya Deshmukh
        BilateralMatchRecord match = new BilateralMatchRecord();
        match.setUserA(aditya);
        match.setUserB(priya);
        match.setPropertyA(aditya.getProperty());
        match.setPropertyB(priya.getProperty());
        match.setBilateralScore(97);
        match.setForwardScore(98.0);
        match.setReverseScore(96.0);
        match.setLocationFitScore(35);
        match.setRentParityScore(25);
        match.setVibeRulesScore(20);
        match.setTimingFurnitureScore(15);
        match.setStatus(MatchStatus.MUTUAL_MATCH);
        match.setMatchedAt(LocalDateTime.now().minusHours(3));
        match.setWhyMatchSummary("Highest ranked mutual match: Aditya's Koramangala 4th Block flat perfectly fits Priya's Bangalore relocation, while Priya's Koregaon Park Lane 5 flat fulfills Aditya's Pune criteria.");

        match = matchRepository.save(match);

        TenancyTransition transition = new TenancyTransition();
        transition.setMatchRecord(match);
        transition.setCurrentStage(TransitionStage.STAGE_2_VIRTUAL_TOUR);
        transition.setVirtualTourCompleted(true);
        transition.setLandlordNocDraftGenerated(true);
        transition.setLandlordNocSignedByOwnerA(true);
        transition.setAgreementStampingRef("NBSWAP-NOC-BLR-PNE-2026-9921");
        transition = transitionRepository.save(transition);
        match.setTenancyTransition(transition);

        // Seed initial chat messages
        chatMessageRepository.save(new ChatMessage(match, null, "SYSTEM", 
                "🎉 It's a Mutual Swap Match! Aditya's Koramangala Flat ⇄ Priya's Koregaon Park Flat. Both have verified tenancy agreements & landlord approval.", "SYSTEM_ALERT"));
        chatMessageRepository.save(new ChatMessage(match, priya, "CANDIDATE", 
                "Hi Aditya! Super excited to match with your Koramangala 4th Block flat. I love that it has a DG power backup and space for WFH calls.", "TEXT"));
        chatMessageRepository.save(new ChatMessage(match, aditya, "USER", 
                "Hey Priya! Your Koregaon Park flat looks spectacular, especially the lane 5 location and that canopy balcony view. Are you moving early November?", "TEXT"));
        chatMessageRepository.save(new ChatMessage(match, priya, "CANDIDATE", 
                "Yes, exactly on November 1st! Also, would you be interested in swapping living room furniture? My Bosch front-load washer and teak sofa fit your apartment plan perfectly.", "TEXT"));
    }
}
