# Home-Swap-Home — Enterprise Java Spring Boot Microservice Backend

A production-grade Java Microservice backend for the **Home-Swap-Home** platform. Built using **Spring Boot 3**, **Hibernate / Spring Data JPA**, **Spring Security 6 (JWT)**, and **Dual Database Support** (in-memory H2 for zero-configuration local development + PostgreSQL for production).

Built for a NoBroker contest. This project is not affiliated with or endorsed by NoBroker.

---

## 🏗️ Architecture & Layered Structure

The project strictly follows clean enterprise layered architecture:

```
backend/
├── pom.xml                               # Maven Build Descriptor (Spring Boot 3.2.5, Java 17/21)
└── src/
    └── main/
        ├── java/com/homeswaphome/swap/
        │   ├── HomeSwapHomeApplication.java  # Main Application Entry Point
        │   │
        │   ├── config/                       # Application & Security Config
        │   │   ├── SecurityConfig.java       # Stateless JWT Filter Chain & CORS
        │   │   ├── OpenApiConfig.java        # Swagger OpenAPI 3 UI Definition
        │   │   └── DataSeeder.java           # Auto-seeds Aditya, Priya & Candidates
        │   │
        │   ├── security/                     # Security & Token Components
        │   │   ├── JwtTokenProvider.java     # Secure HMAC-SHA256 Token Engine
        │   │   ├── JwtAuthenticationFilter.java # Once-Per-Request Bearer Validator
        │   │   ├── UserPrincipal.java        # Spring Security UserDetails adapter
        │   │   └── CustomUserDetailsService.java
        │   │
        │   ├── entity/                       # Hibernate JPA Relational Entities
        │   │   ├── User.java                 # Tenant Profile & Iris/Doc Verification
        │   │   ├── Property.java             # UserHas (Listed Flat, Vibe, Amenities)
        │   │   ├── PropertyVibe.java         # Embeddable Vibe (Pets, Food, Parking)
        │   │   ├── SwapPreferences.java      # UserWants (Target City, Budget, NLP)
        │   │   ├── BilateralMatchRecord.java # Bilateral AI Score, Breakdown, Status
        │   │   ├── TenancyTransition.java    # 5-Stage Transition Pipeline & NOC
        │   │   ├── ChatMessage.java          # In-App Chat Messages
        │   │   ├── Role.java                 # ROLE_TENANT, ROLE_VERIFIED_SWAPPER
        │   │   ├── MatchStatus.java          # SUGGESTED, LIKED, MUTUAL_MATCH
        │   │   └── TransitionStage.java      # Stages 1 to 5
        │   │
        │   ├── repository/                   # Spring Data JPA / Hibernate Repositories
        │   │   ├── UserRepository.java
        │   │   ├── PropertyRepository.java
        │   │   ├── SwapPreferencesRepository.java
        │   │   ├── BilateralMatchRepository.java
        │   │   ├── TenancyTransitionRepository.java
        │   │   └── ChatMessageRepository.java
        │   │
        │   ├── dto/                          # Request & Response Data Transfer Objects
        │   │   ├── request/                  # Validated Inbound DTOs (@Valid)
        │   │   │   ├── LoginRequest.java
        │   │   │   ├── RegisterRequest.java
        │   │   │   ├── PropertyRequestDto.java
        │   │   │   ├── SwapPreferencesRequestDto.java
        │   │   │   ├── NlpCriteriaRequestDto.java
        │   │   │   ├── SwipeRequestDto.java
        │   │   │   └── SendMessageRequest.java
        │   │   └── response/                 # Clean Outbound DTOs
        │   │       ├── ApiResponse.java      # Standard JSON envelope
        │   │       ├── AuthResponse.java     # JWT Token + User profile
        │   │       ├── UserProfileResponseDto.java
        │   │       ├── PropertyResponseDto.java
        │   │       ├── SwapPreferencesResponseDto.java
        │   │       ├── CandidateMatchDto.java
        │   │       ├── ScoreBreakdownDto.java
        │   │       ├── WhyMatchDto.java
        │   │       ├── TenancyTransitionResponseDto.java
        │   │       └── LandlordNocResponseDto.java
        │   │
        │   ├── service/                      # Business Logic & Algorithms
        │   │   ├── AuthService.java          # Authentication & Registration
        │   │   ├── UserService.java          # Profile & Mappings
        │   │   ├── PropertyService.java      # UserHas & Visibility Boosting
        │   │   ├── SwapPreferencesService.java # UserWants & NLP Criteria
        │   │   ├── BilateralMatchEngineService.java # Bilateral AI Geometric Mean Scoring
        │   │   ├── TenancyTransitionService.java    # 5-Stage Transition & NOC
        │   │   ├── ChatService.java          # Real-Time Chat Feed
        │   │   └── EcosystemService.java     # Packers & Movers / Prime Pass
        │   │
        │   ├── controller/                   # REST API Controllers
        │   │   ├── AuthController.java       # POST /api/v1/auth/login, register
        │   │   ├── UserController.java       # GET /api/v1/users/me
        │   │   ├── PropertyController.java   # GET/PUT /api/v1/properties/my, boost
        │   │   ├── PreferencesController.java# GET/PUT /api/v1/preferences/my, nlp
        │   │   ├── BilateralMatchController.java # GET /api/v1/matches/candidates, swipe
        │   │   ├── TenancyTransitionController.java # GET/POST /api/v1/transitions
        │   │   ├── ChatController.java       # GET/POST /api/v1/chats
        │   │   └── EcosystemController.java  # GET /api/v1/ecosystem/coupons, prime-pass
        │   │
        │   └── exception/                    # Global Exception Handling
        │       ├── GlobalExceptionHandler.java # @RestControllerAdvice
        │       ├── ResourceNotFoundException.java
        │       ├── BadRequestException.java
        │       ├── UnauthorizedException.java
        │       └── ErrorResponse.java        # RFC 7807 problem details
        │
        └── resources/
            ├── application.yml               # Dev Profile (H2 DB, Port 8080)
            └── application-prod.yml          # Prod Profile (PostgreSQL connection pool)
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Java 17+** (JDK 17 or JDK 21)
- **Apache Maven 3.8+**

### 2. Run the Application
Navigate to the `backend/` directory:

```bash
cd backend
mvn spring-boot:run
```

The server starts on **`http://localhost:8080`**.

### 3. Interactive Documentation (Swagger UI)
Open your browser to:
👉 **`http://localhost:8080/swagger-ui.html`**

All endpoints are fully documented with interactive request/response testing and Bearer Auth support.

### 4. In-Memory Database Web Console (H2)
Open **`http://localhost:8080/h2-console`**
- **JDBC URL**: `jdbc:h2:mem:home_swap_home_db`
- **Username**: `sa`
- **Password**: `password`

---

## 🔑 Pre-Seeded Default Test Accounts

The built-in `DataSeeder` automatically populates the database on first run:

| Name | Email | Password | Role | House Location | Target City |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Aditya Sharma** (Current User) | `aditya.sharma@techcorp.in` | `password123` | Staff SWE | Bangalore (Koramangala 4th Block, ₹36,500) | Pune (Koregaon Park) |
| **Priya Deshmukh** (Top Candidate) | `priya.deshmukh@payedge.in` | `password123` | Principal PM | Pune (Koregaon Park Lane 5, ₹38,000) | Bangalore (Koramangala) |
| **Rohan & Ananya Kulkarni** | `rohan.kulkarni@atlassian.com` | `password123` | Eng Manager | Pune (Viman Nagar, ₹34,500) | Bangalore |
| **Tanvi Mehta** | `tanvi.mehta@studioindigo.design` | `password123` | Design Lead | Pune (Kalyani Nagar, ₹39,000) | Bangalore |
| **Vikram Malhotra** | `vikram.malhotra@aws.in` | `password123` | Solutions Arch | Pune (Baner, ₹36,000) | Bangalore |
| **Kabir Mathur** | `kabir.mathur@netflix.com` | `password123` | Producer | Mumbai (Bandra West, ₹58,000) | Bangalore |

---

## 🧠 Bilateral AI Match Engine Algorithm in Java

The backend matching engine evaluates compatibility bidirectionally:

1. **Forward Compatibility Score ($S_{\text{forward}}$)**: How well Candidate's house satisfies Aditya's criteria:
   - **Location Fit** (35 pts): City Match (22 pts) + Locality Match (13 pts)
   - **Rent Parity** (25 pts): Within Budget (25 pts) or within ₹3,500 tolerance (18 pts)
   - **Vibe & Rules** (25 pts): BHK match (6), Pet policy (6), Food restrictions (5), Covered parking (4), Quiet/WFH level (4)
   - **Move-In Timing & Furniture** (15 pts): Furnishing status (8), Date readiness (7)
2. **Reverse Compatibility Score ($S_{\text{reverse}}$)**: How well Aditya's house satisfies Candidate's criteria.
3. **Bilateral Probability**:
   $$\text{Bilateral Score} = \text{round}\left(\sqrt{S_{\text{forward}} \times S_{\text{reverse}}}\right)$$
   Bounded between **20%** and **99%**.

---

## 📡 REST API Cheat Sheet

### 1. Authentication
```bash
# Login as Aditya Sharma
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aditya.sharma@techcorp.in", "password":"password123"}'
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "tokenType": "Bearer",
    "userId": 1,
    "name": "Aditya Sharma",
    "email": "aditya.sharma@techcorp.in",
    "role": "ROLE_VERIFIED_SWAPPER",
    "isVerified": true
  }
}
```

### 2. Candidate Deck for Swiping
```bash
curl -X GET http://localhost:8080/api/v1/matches/candidates \
  -H "Authorization: Bearer <TOKEN>"
```

### 3. Swipe Candidate Card
```bash
curl -X POST http://localhost:8080/api/v1/matches/swipe \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"candidateId": 2, "action": "LIKED"}'
```

### 4. Tenancy Transition 5-Stage Pipeline
```bash
# Get pipeline progress
curl -X GET http://localhost:8080/api/v1/transitions/1 \
  -H "Authorization: Bearer <TOKEN>"

# Advance stage (e.g. Stage 2 -> Stage 3)
curl -X POST http://localhost:8080/api/v1/transitions/1/advance \
  -H "Authorization: Bearer <TOKEN>"

# Generate Tri-Party Landlord NOC with 0% Vacancy Guarantee
curl -X GET http://localhost:8080/api/v1/transitions/1/landlord-noc \
  -H "Authorization: Bearer <TOKEN>"
```

### 5. In-App Chat
```bash
# Get messages
curl -X GET http://localhost:8080/api/v1/chats/1 \
  -H "Authorization: Bearer <TOKEN>"

# Send a message
curl -X POST http://localhost:8080/api/v1/chats/1/messages \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"text": "Hey Priya! Would you like to schedule the video walkthrough tomorrow?", "messageType": "TEXT"}'
```

### 6. Natural Language (NLP) Criteria Addition
```bash
curl -X POST http://localhost:8080/api/v1/preferences/nlp-criteria \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"text": "Must have high-speed optical fiber and reliable society backup for remote WFH"}'
```

---

## 🔗 Connecting the Frontend to the Backend

In your frontend (`src/data/` or API service layer), replace local storage / mock object references with HTTP calls to `http://localhost:8080/api/v1`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api/v1';

export async function login(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  localStorage.setItem('nb_swap_token', data.data.token);
  return data.data;
}

export async function fetchRankedCandidates() {
  const token = localStorage.getItem('nb_swap_token');
  const res = await fetch(`${API_BASE_URL}/matches/candidates`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const json = await res.json();
  return json.data;
}
```
