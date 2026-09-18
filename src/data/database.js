// NoBroker Swap Master Database (UserHas & UserWants Bilateral Model)

export const initialDatabase = {
  currentUser: {
    id: "user-current-001",
    name: "Aditya Sharma",
    phone: "+91 98765 43210",
    email: "aditya.sharma@techcorp.in",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    role: "Staff Software Engineer",
    verifiedStatus: {
      isVerified: true,
      badge: "NoBroker Swap Verified",
      tenancyDocVerified: true,
      irisScanStatus: "Matched 99.4%",
      landlordConsentReceived: true,
      verifiedDate: "18 Sep 2026"
    },
    // WHAT THE USER HAS (Their current house offered for swap)
    userHas: {
      propertyId: "blr-kora-402",
      title: "Sunlit 2BHK with Lush Balcony & Work Pod",
      city: "Bangalore",
      locality: "Koramangala 4th Block",
      address: "Tranquil Heights, 4th Cross, Koramangala 4th Block, Bengaluru",
      rent: 36500,
      deposit: 100000,
      bhk: "2 BHK",
      sqft: 1200,
      floor: "3rd of 4 Floors (Lift available)",
      furnishing: "Fully Furnished",
      availableFrom: "2026-11-01",
      societyName: "Tranquil Residency Koramangala",
      photos: [
        "https://images.nobroker.in/images/ff808181681cb78101681ce5bb8925be/ff808181681cb78101681ce5bb8925be_75956_503526_medium.jpg",
        "https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg",
        "https://images.nobroker.in/images/ff80818166c599b50166c8733ae94c4e/ff80818166c599b50166c8733ae94c4e_762880_874396_medium.jpg"
      ],
      vibe: {
        petFriendly: true,
        foodPreference: "All Welcome (Non-Veg OK)",
        alcoholPolicy: "Permitted responsibly",
        noiseLevel: "Very Peaceful / WFH Haven",
        landlordVibe: "Super Chill NRI Owner (Singapore, zero intrusion, UPI payments)",
        parking: "1 Covered Car + 1 Bike"
      },
      furnitureToSwap: [
        "L-Shaped 5 Seater Linen Sofa",
        "Sheesham Wood 4-Seater Dining Table",
        "LG 260L Inverter Refrigerator",
        "King Size Teak Bed with Ortho Mattress",
        "Dual Monitor Standing Desk with Chair"
      ],
      amenities: [
        "100% DG Power Backup",
        "Gated 24/7 Security & CCTV",
        "High-Speed ACT Fiber 300 Mbps",
        "Piped Gas Connection",
        "Balcony Planters"
      ]
    },
    // WHAT THE USER WANTS (Captured via Natural Language LLM Query & Editable in Swap DNA)
    userWants: {
      targetCity: "Pune",
      preferredLocalities: ["Koregaon Park", "Kalyani Nagar", "Viman Nagar"],
      bhk: "2 BHK",
      minRent: 30000,
      maxRent: 40000,
      rentParityTolerance: 3500, // +/- ₹3,500 acceptable
      furnishing: "Fully Furnished",
      moveInDate: "2026-11-01",
      petFriendly: true,
      foodPreference: "Non-Veg Friendly",
      alcoholPolicy: "Allowed",
      noiseLevel: "Peaceful / WFH Friendly",
      parkingNeeded: "Covered Car Parking",
      willingToSwapFurniture: true,
      customCriteria: [
        "Good balcony with natural sunlight",
        "Quiet neighborhood for remote calls",
        "Reliable society power backup"
      ],
      llmSummaryPrompt: "Moving to Pune near Koregaon Park in Nov. Need furnished 2BHK under ₹40k, pet-friendly, non-veg ok, with parking and reliable power backup."
    }
  },

  // CANDIDATES IN OTHER CITIES LOOKING TO SWAP INTO BANGALORE
  swapCandidates: [
    {
      id: "candidate-pune-01",
      tenant: {
        name: "Priya Deshmukh",
        role: "Principal Product Manager",
        company: "PayEdge India",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        rating: 4.95,
        swapsCompleted: 1,
        relocationReason: "Promoted to lead Bangalore Fintech Core org at Koramangala. Relocating permanently!"
      },
      // WHAT PRIYA HAS IN PUNE (Card shown to Aditya)
      userHas: {
        propertyId: "pne-kp-101",
        title: "Designer Sunlit 2BHK in Koregaon Park Lane 5",
        city: "Pune",
        locality: "Koregaon Park",
        subLocality: "Lane 5 (Near German Bakery)",
        address: "Gulmohar Enclave, Lane 5, Koregaon Park, Pune",
        rent: 38000,
        deposit: 90000,
        bhk: "2 BHK",
        sqft: 1260,
        floor: "2nd Floor with Garden View",
        furnishing: "Fully Furnished",
        availableFrom: "2026-11-01",
        societyName: "Gulmohar Woods Gated Society",
        photos: [
          "https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg",
          "https://images.nobroker.in/images/8aa999cc9f5f8bc1019f5f993c700751/8aa999cc9f5f8bc1019f5f993c700751_83296_188027_medium.jpg",
          "https://images.nobroker.in/images/8a9f80ed702fec3b0170329ec5dc4e4e/8a9f80ed702fec3b0170329ec5dc4e4e_9722_150221_medium.jpg",
          "https://images.nobroker.in/images/8a9f9d82773292a40177333489713b57/8a9f9d82773292a40177333489713b57_35360_684197_medium.jpg"
        ],
        vibe: {
          petFriendly: true,
          foodPreference: "All Welcome (Non-Veg OK)",
          alcoholPolicy: "Allowed",
          noiseLevel: "Peaceful / WFH Friendly",
          landlordVibe: "Chill Senior Advocate (Visits only for annual agreement renewal, zero hassle)",
          parking: "Covered Car Parking"
        },
        furnitureAvailable: [
          "Teakwood 5-Seater Sofa",
          "Custom Solid Wood 4-Seater Dining Set",
          "Bosch 7kg Front-Load Washing Machine",
          "Queen Size Bed with Orthopedic Mattress",
          "Solid Oak Work Desk + Ergonomic Chair"
        ],
        amenities: [
          "Clubhouse & Gym",
          "24/7 Full Power Backup",
          "Covered Basement Car Park",
          "Jio Fiber 300 Mbps Ready",
          "Spacious Balcony with Tree Canopy View",
          "EV Two-Wheeler Charging Point"
        ],
        verification: {
          verified: true,
          badge: "NoBroker Swap Verified",
          docConfidence: "99.2%",
          irisStatus: "VERIFIED",
          tenancyClean: true
        }
      },
      // WHAT PRIYA WANTS IN BANGALORE (Evaluated against Aditya's house)
      userWants: {
        targetCity: "Bangalore",
        preferredLocalities: ["Koramangala", "HSR Layout", "Indiranagar"],
        bhk: "2 BHK",
        minRent: 34000,
        maxRent: 39000,
        furnishing: "Fully Furnished",
        moveInDate: "2026-11-01",
        petFriendly: true,
        foodPreference: "Non-Veg Friendly",
        willingToSwapFurniture: true
      }
    },

    {
      id: "candidate-pune-02",
      tenant: {
        name: "Rohan & Ananya Kulkarni",
        role: "Engineering Manager & UX Researcher",
        company: "Atlassian / Razorpay",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        rating: 4.88,
        swapsCompleted: 0,
        relocationReason: "Relocating to Bangalore Koramangala HQ for executive tenure."
      },
      userHas: {
        propertyId: "pne-vm-102",
        title: "Lakeside 2BHK with Terrace Lounge in Viman Nagar",
        city: "Pune",
        locality: "Viman Nagar",
        subLocality: "Near Symbiosis Campus & Datta Mandir Chowk",
        address: "Silver Crest Residences, Viman Nagar, Pune",
        rent: 34500,
        deposit: 85000,
        bhk: "2 BHK",
        sqft: 1180,
        floor: "5th of 8 Floors (Double Lifts)",
        furnishing: "Fully Furnished",
        availableFrom: "2026-11-05",
        societyName: "Silver Crest Grand Heights",
        photos: [
          "https://images.nobroker.in/images/8aa99c3ca09fb14501a0a03b325c5493/8aa99c3ca09fb14501a0a03b325c5493_42638_250190_medium.jpg",
          "https://images.nobroker.in/images/8aa9bfa5a0a0561c01a0a0dd70c1303c/8aa9bfa5a0a0561c01a0a0dd70c1303c_167293_269702_medium.jpg",
          "https://images.nobroker.in/images/8a9f82e2a02d89e401a02d8f0b260067/8a9f82e2a02d89e401a02d8f0b260067_33722_606338_medium.jpg"
        ],
        vibe: {
          petFriendly: true,
          foodPreference: "All Welcome (Non-Veg OK)",
          alcoholPolicy: "Allowed",
          noiseLevel: "Peaceful Society",
          landlordVibe: "Very cooperative tech mentor (living in London)",
          parking: "Covered Car Parking"
        },
        furnitureAvailable: [
          "Sony 55-inch 4K Smart TV",
          "Sectional Velvet Sofa",
          "Queen Size Storage Bed",
          "Microwave & Convection Oven",
          "Study Corner & Bookcase"
        ],
        amenities: [
          "Swimming Pool & Badminton Court",
          "24/7 Security with MyGate App",
          "100% Generator Backup",
          "Open Sky Balcony",
          "Children Playground"
        ],
        verification: {
          verified: true,
          badge: "NoBroker Swap Verified",
          docConfidence: "98.9%",
          irisStatus: "VERIFIED",
          tenancyClean: true
        }
      },
      userWants: {
        targetCity: "Bangalore",
        preferredLocalities: ["Koramangala", "BTM Layout", "HSR Layout"],
        bhk: "2 BHK",
        minRent: 33000,
        maxRent: 38000,
        furnishing: "Fully Furnished",
        moveInDate: "2026-11-05",
        petFriendly: true,
        foodPreference: "All Welcome",
        willingToSwapFurniture: true
      }
    },

    {
      id: "candidate-pune-03",
      tenant: {
        name: "Tanvi Mehta",
        role: "Design Lead",
        company: "Studio Indigo",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        rating: 4.92,
        swapsCompleted: 2,
        relocationReason: "Setting up design practice in Bangalore (Indiranagar / Koramangala)."
      },
      userHas: {
        propertyId: "pne-kn-103",
        title: "Artisan 2BHK with Wraparound Balcony in Kalyani Nagar",
        city: "Pune",
        locality: "Kalyani Nagar",
        subLocality: "Near Joggers Park & Fortaleza",
        address: "Fortaleza Court, Central Avenue, Kalyani Nagar, Pune",
        rent: 39000,
        deposit: 95000,
        bhk: "2 BHK",
        sqft: 1320,
        floor: "3rd Floor",
        furnishing: "Fully Furnished",
        availableFrom: "2026-11-01",
        societyName: "Fortaleza Premium Co-op Society",
        photos: [
          "https://images.nobroker.in/images/8a9f97838bb7024e018bb7d93e017d56/8a9f97838bb7024e018bb7d93e017d56_6320_47811_medium.jpg",
          "https://images.nobroker.in/images/8a9f923673805ace017380e5da693dd3/8a9f923673805ace017380e5da693dd3_59580_280028_medium.jpg",
          "https://images.nobroker.in/images/ff8081814e92b691014e9a77706d29c6/ff8081814e92b691014e9a77706d29c6_13820_538161_medium.jpg"
        ],
        vibe: {
          petFriendly: true,
          foodPreference: "All Welcome",
          alcoholPolicy: "Allowed",
          noiseLevel: "Artistic & Quiet",
          landlordVibe: "Remote Owner, zero interference",
          parking: "Covered Car Parking"
        },
        furnitureAvailable: [
          "Custom Cane & Oak Wood Living Suite",
          "Solid Sheesham Dining Bench Set",
          "Double Door Frost-Free Refrigerator",
          "Queen Size Canopy Bed",
          "Ergonomic Drafting Table"
        ],
        amenities: [
          "Joggers Park View Balcony",
          "24/7 Water & Power Backup",
          "Clubhouse & Squash Court",
          "Covered Stilt Parking"
        ],
        verification: {
          verified: true,
          badge: "NoBroker Swap Verified",
          docConfidence: "99.0%",
          irisStatus: "VERIFIED",
          tenancyClean: true
        }
      },
      userWants: {
        targetCity: "Bangalore",
        preferredLocalities: ["Koramangala", "Indiranagar", "Domlur"],
        bhk: "2 BHK",
        minRent: 35000,
        maxRent: 40000,
        furnishing: "Fully Furnished",
        moveInDate: "2026-11-01",
        petFriendly: true,
        foodPreference: "Non-Veg Friendly",
        willingToSwapFurniture: true
      }
    },

    {
      id: "candidate-pune-04",
      tenant: {
        name: "Vikram & Sanya Malhotra",
        role: "Solutions Architect",
        company: "AWS India",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        rating: 4.75,
        swapsCompleted: 0,
        relocationReason: "Moving to Bangalore East for tech park assignment."
      },
      userHas: {
        propertyId: "pne-baner-104",
        title: "Spacious 2.5 BHK High-Rise with Sunset Deck in Baner",
        city: "Pune",
        locality: "Baner",
        subLocality: "Pan Card Club Road",
        address: "Aura Grande, Baner, Pune",
        rent: 36000,
        deposit: 80000,
        bhk: "2.5 BHK",
        sqft: 1380,
        floor: "9th of 14 Floors",
        furnishing: "Semi Furnished",
        availableFrom: "2026-11-10",
        societyName: "Aura Grande Society",
        photos: [
          "https://images.nobroker.in/images/8a9f8e8395c31a500195c32bc12105d1/8a9f8e8395c31a500195c32bc12105d1_75534_914984_medium.jpg",
          "https://images.nobroker.in/images/ff80818160792cc001608818bbed6777/ff80818160792cc001608818bbed6777_2596_76475_medium.jpg"
        ],
        vibe: {
          petFriendly: false, // Difference: Not pet friendly
          foodPreference: "Pure Veg Preferred", // Difference: Veg preferred
          alcoholPolicy: "Moderate",
          noiseLevel: "Quiet",
          landlordVibe: "Traditional family owner living nearby",
          parking: "Covered Car Parking"
        },
        furnitureAvailable: [
          "Modular Kitchen & Chimney",
          "Wardrobes in all bedrooms",
          "Geysers & Light fixtures"
        ],
        amenities: [
          "Sky Gymnasium",
          "Power Backup",
          "CCTV Security"
        ],
        verification: {
          verified: true,
          badge: "NoBroker Swap Verified",
          docConfidence: "97.5%",
          irisStatus: "VERIFIED",
          tenancyClean: true
        }
      },
      userWants: {
        targetCity: "Bangalore",
        preferredLocalities: ["Whitefield", "Sarjapur", "Koramangala"],
        bhk: "2 BHK",
        minRent: 33000,
        maxRent: 39000,
        furnishing: "Semi Furnished",
        moveInDate: "2026-11-10",
        petFriendly: false,
        foodPreference: "Pure Veg"
      }
    },

    {
      id: "candidate-mum-05",
      tenant: {
        name: "Kabir Mathur",
        role: "Creative Producer",
        company: "Netflix India",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
        rating: 4.85,
        swapsCompleted: 1,
        relocationReason: "Relocating to Bangalore Indiranagar / Koramangala for media tech startup."
      },
      userHas: {
        propertyId: "mum-bd-105",
        title: "Chic Sea-Breeze 2BHK in Bandra West (Perry Cross)",
        city: "Mumbai",
        locality: "Bandra West",
        subLocality: "Perry Cross Road",
        address: "Ocean Breeze Apartments, Bandra West, Mumbai",
        rent: 58000,
        deposit: 150000,
        bhk: "2 BHK",
        sqft: 980,
        floor: "4th Floor",
        furnishing: "Fully Furnished",
        availableFrom: "2026-11-01",
        societyName: "Ocean Breeze CHS",
        photos: [
          "https://images.nobroker.in/images/ff8081815ed194d2015ee049312734b1/ff8081815ed194d2015ee049312734b1_87549_462776_medium.jpg",
          "https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg"
        ],
        vibe: {
          petFriendly: true,
          foodPreference: "All Welcome",
          alcoholPolicy: "Allowed",
          noiseLevel: "Lively yet sound-insulated",
          landlordVibe: "Celebrity architect owner, totally hands-off",
          parking: "Open Society Parking"
        },
        furnitureAvailable: [
          "Scandinavian Style Sofa",
          "Bose Surround System",
          "Italian Marble Dining Table",
          "Plush King Bed"
        ],
        amenities: ["Sea Breeze Balcony", "Lift", "Security", "Piped Gas"],
        verification: {
          verified: true,
          badge: "NoBroker Swap Verified",
          docConfidence: "99.5%",
          irisStatus: "VERIFIED",
          tenancyClean: true
        }
      },
      userWants: {
        targetCity: "Bangalore",
        preferredLocalities: ["Koramangala", "Indiranagar"],
        bhk: "2 BHK",
        minRent: 35000,
        maxRent: 45000,
        furnishing: "Fully Furnished",
        moveInDate: "2026-11-01",
        petFriendly: true
      }
    }
  ],

  // ACTIVE MATCHES & CHATS
  activeMatches: [
    {
      candidateId: "candidate-pune-01",
      matchDate: "Today at 2:15 PM",
      bilateralScore: 97,
      status: "Active Discussion",
      step: 2, // 1: Matched, 2: Video Walkthrough, 3: Landlord NOC, 4: Furniture Exchange, 5: Keys Handover
      messages: [
        {
          id: "m-1",
          sender: "system",
          text: "🎉 It's a Mutual Swap Match! Aditya's Koramangala Flat ⇄ Priya's Koregaon Park Flat. Both have verified tenancy agreements & landlord approval.",
          time: "2:15 PM"
        },
        {
          id: "m-2",
          sender: "priya",
          text: "Hi Aditya! Super excited to match with your Koramangala 4th Block flat. I love that it has a DG power backup and space for WFH calls.",
          time: "2:18 PM"
        },
        {
          id: "m-3",
          sender: "user",
          text: "Hey Priya! Your Koregaon Park flat looks spectacular, especially the lane 5 location and that canopy balcony view. Are you moving early November?",
          time: "2:20 PM"
        },
        {
          id: "m-4",
          sender: "priya",
          text: "Yes, exactly on November 1st! Also, would you be interested in swapping living room furniture? My Bosch front-load washer and teak sofa fit your apartment plan perfectly.",
          time: "2:22 PM"
        }
      ]
    }
  ]
};
