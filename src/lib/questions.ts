export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type QuestionSet = {
  id: string;
  name: string;
  questions: Question[];
};

export const questionSets: QuestionSet[] = [
  {
    id: "set-1",
    name: "General Knowledge - Set 1",
    questions: [
      {
        id: 1,
        question: "The famous Meenakshi Temple is located in which city of Tamil Nadu?",
        options: ["Chennai", "Madurai", "Coimbatore", "Tiruchirappalli"],
        correctAnswer: "Madurai",
      },
      {
        id: 2,
        question: 'Who is known as the "Father of the Dravidian Movement"?',
        options: ["C. N. Annadurai", "M. Karunanidhi", "E. V. Ramasamy (Periyar)", "K. Kamaraj"],
        correctAnswer: "E. V. Ramasamy (Periyar)",
      },
      {
        id: 3,
        question: "Which of the following is the state bird of Tamil Nadu?",
        options: ["Indian Peacock", "Emerald Dove", "Indian Roller", "House Sparrow"],
        correctAnswer: "Emerald Dove",
      },
      {
        id: 4,
        question: "The Brihadeeswarar Temple at Thanjavur was built by which Chola king?",
        options: ["Rajaraja Chola I", "Rajendra Chola I", "Karikala Chola", "Kulothunga Chola I"],
        correctAnswer: "Rajaraja Chola I",
      },
      {
        id: 5,
        question: "Which is the longest river in Tamil Nadu?",
        options: ["Vaigai", "Palar", "Kaveri", "Thamirabarani"],
        correctAnswer: "Kaveri",
      },
      {
        id: 6,
        question: "Marina Beach, one of the longest urban beaches in the world, is in which city?",
        options: ["Kanyakumari", "Rameswaram", "Chennai", "Puducherry"],
        correctAnswer: "Chennai",
      },
      {
        id: 7,
        question: "The classical dance form 'Bharatanatyam' originated from which state?",
        options: ["Kerala", "Andhra Pradesh", "Karnataka", "Tamil Nadu"],
        correctAnswer: "Tamil Nadu",
      },
      {
        id: 8,
        question: "What is the capital city of Tamil Nadu?",
        options: ["Coimbatore", "Madurai", "Salem", "Chennai"],
        correctAnswer: "Chennai",
      },
      {
        id: 9,
        question: "Which of these is a major festival celebrated in Tamil Nadu, dedicated to the sun god?",
        options: ["Diwali", "Holi", "Pongal", "Onam"],
        correctAnswer: "Pongal",
      },
      {
        id: 10,
        question: "The Nilgiri Mountain Railway, a UNESCO World Heritage Site, connects Mettupalayam with which hill station?",
        options: ["Kodaikanal", "Yercaud", "Ooty", "Coonoor"],
        correctAnswer: "Ooty",
      },
    ],
  },
  {
    id: "set-2",
    name: "General Knowledge - Set 2",
    questions: [
      {
        id: 11,
        question: "Who wrote the famous Tamil epic 'Silappathikaram'?",
        options: ["Thiruvalluvar", "Kambar", "Ilango Adigal", "Avvaiyar"],
        correctAnswer: "Ilango Adigal",
      },
      {
        id: 12,
        question: "The historic 'Sathyamangalam Tiger Reserve' is located in which district of Tamil Nadu?",
        options: ["Erode", "Nilgiris", "Coimbatore", "Tiruppur"],
        correctAnswer: "Erode",
      },
      {
        id: 13,
        question: "Which Tamil Nadu city is famous for its textile industry and is often called the 'Manchester of South India'?",
        options: ["Salem", "Tiruppur", "Coimbatore", "Erode"],
        correctAnswer: "Coimbatore",
      },
      {
        id: 14,
        question: "In which year was the state of Madras renamed to Tamil Nadu?",
        options: ["1956", "1969", "1971", "1947"],
        correctAnswer: "1969",
      },
      {
        id: 15,
        question: "The Pamban Bridge connects the town of Rameswaram on Pamban Island to where?",
        options: ["Mainland India", "Sri Lanka", "Dhanushkodi", "Kanyakumari"],
        correctAnswer: "Mainland India",
      },
      {
        id: 16,
        question: "Who was the first Chief Minister of Tamil Nadu after its renaming from Madras State?",
        options: ["K. Kamaraj", "M. G. Ramachandran", "C. N. Annadurai", "M. Karunanidhi"],
        correctAnswer: "C. N. Annadurai",
      },
      {
        id: 17,
        question: "The traditional martial art of Tamil Nadu is known as?",
        options: ["Kalaripayattu", "Silambam", "Varma Kalai", "Gatka"],
        correctAnswer: "Silambam",
      },
      {
        id: 18,
        question: "Which place in Tamil Nadu is famous for the Jallikattu festival?",
        options: ["Thanjavur", "Tirunelveli", "Alanganallur", "Erode"],
        correctAnswer: "Alanganallur",
      },
      {
        id: 19,
        question: "The southern-most tip of mainland India is located at which town in Tamil Nadu?",
        options: ["Rameswaram", "Kanyakumari", "Tuticorin", "Nagapattinam"],
        correctAnswer: "Kanyakumari",
      },
      {
        id: 20,
        question: "Which of these literary works is a collection of couplets on ethics, politics, and love, written by Thiruvalluvar?",
        options: ["Tolkāppiyam", "Ettuthokai", "Thirukkural", "Pattupattu"],
        correctAnswer: "Thirukkural",
      },
    ],
  },
  {
    id: "set-3",
    name: "Indian Polity - Set 1",
    questions: [
      {
        id: 21,
        question: "The Indian Constitution was adopted by the Constituent Assembly on which date?",
        options: ["15 August 1947", "26 January 1950", "26 November 1949", "9 December 1946"],
        correctAnswer: "26 November 1949",
      },
      {
        id: 22,
        question: "Who is the constitutional head of the Indian Union?",
        options: ["Prime Minister", "President", "Chief Justice of India", "Speaker of Lok Sabha"],
        correctAnswer: "President",
      },
      {
        id: 23,
        question: "Which part of the Indian Constitution deals with Fundamental Rights?",
        options: ["Part I", "Part II", "Part III", "Part IV"],
        correctAnswer: "Part III",
      },
      {
        id: 24,
        question: "The idea of Directive Principles of State Policy was borrowed from the constitution of which country?",
        options: ["USA", "UK", "Ireland", "Canada"],
        correctAnswer: "Ireland",
      },
      {
        id: 25,
        question: "What is the minimum age to be appointed as the Governor of a state in India?",
        options: ["25 years", "30 years", "35 years", "40 years"],
        correctAnswer: "35 years",
      },
      {
        id: 26,
        question: "Which amendment of the Constitution is also known as the 'Mini-Constitution'?",
        options: ["42nd Amendment", "44th Amendment", "73rd Amendment", "1st Amendment"],
        correctAnswer: "42nd Amendment",
      },
      {
        id: 27,
        question: "Who administers the oath of office to the President of India?",
        options: ["Prime Minister", "Vice President", "Chief Justice of India", "Speaker of Lok Sabha"],
        correctAnswer: "Chief Justice of India",
      },
      {
        id: 28,
        question: "The power of judicial review in India is enjoyed by?",
        options: ["Supreme Court only", "High Courts only", "Supreme Court and High Courts", "President"],
        correctAnswer: "Supreme Court and High Courts",
      },
      {
        id: 29,
        question: "What does the 73rd Constitutional Amendment Act relate to?",
        options: ["Municipalities", "Panchayati Raj", "Official Languages", "Fundamental Duties"],
        correctAnswer: "Panchayati Raj",
      },
      {
        id: 30,
        question: "The Rajya Sabha or the Council of States is a?",
        options: ["Temporary body", "Permanent body", "Body elected every 5 years", "Body elected every 6 years"],
        correctAnswer: "Permanent body",
      },
    ],
  },
  {
    id: "set-4",
    name: "Indian History - Set 1",
    questions: [
        {
            id: 31,
            question: "The Indus Valley Civilization is also known as?",
            options: ["Mesopotamian Civilization", "Harappan Civilization", "Egyptian Civilization", "Vedic Civilization"],
            correctAnswer: "Harappan Civilization",
        },
        {
            id: 32,
            question: "Who was the founder of the Mauryan Empire?",
            options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Samudragupta"],
            correctAnswer: "Chandragupta Maurya",
        },
        {
            id: 33,
            question: "The Battle of Plassey was fought in which year?",
            options: ["1757", "1764", "1857", "1772"],
            correctAnswer: "1757",
        },
        {
            id: 34,
            question: "Who is known as the 'Father of the Indian Nation'?",
            options: ["Jawaharlal Nehru", "Sardar Patel", "Mahatma Gandhi", "Subhas Chandra Bose"],
            correctAnswer: "Mahatma Gandhi",
        },
        {
            id: 35,
            question: "The first session of the Indian National Congress was held in which city?",
            options: ["Calcutta", "Madras", "Delhi", "Bombay"],
            correctAnswer: "Bombay",
        },
        {
            id: 36,
            question: "The slogan 'Inquilab Zindabad' was first raised by?",
            options: ["Bhagat Singh", "Chandra Shekhar Azad", "Subhas Chandra Bose", "Maulana Hasrat Mohani"],
            correctAnswer: "Maulana Hasrat Mohani",
        },
        {
            id: 37,
            question: "Who was the last Viceroy of British India?",
            options: ["Lord Mountbatten", "Lord Wavell", "Lord Linlithgow", "C. Rajagopalachari"],
            correctAnswer: "Lord Mountbatten",
        },
        {
            id: 38,
            question: "The 'Quit India Movement' was launched in which year?",
            options: ["1930", "1942", "1920", "1945"],
            correctAnswer: "1942",
        },
        {
            id: 39,
            question: "The Gupta emperor who was a great musician and was also known as 'Kaviraja' was?",
            options: ["Chandragupta I", "Samudragupta", "Chandragupta II", "Kumaragupta I"],
            correctAnswer: "Samudragupta",
        },
        {
            id: 40,
            question: "Who founded the Mughal Empire in India?",
            options: ["Akbar", "Humayun", "Babur", "Shah Jahan"],
            correctAnswer: "Babur",
        },
    ],
  },
  {
    id: "set-5",
    name: "Geography - Set 1",
    questions: [
        {
            id: 41,
            question: "Which is the highest peak in India?",
            options: ["Mount Everest", "K2 (Godwin Austen)", "Kangchenjunga", "Nanda Devi"],
            correctAnswer: "Kangchenjunga",
        },
        {
            id: 42,
            question: "The River Ganga originates from which glacier?",
            options: ["Siachen Glacier", "Yamunotri Glacier", "Gangotri Glacier", "Pindari Glacier"],
            correctAnswer: "Gangotri Glacier",
        },
        {
            id: 43,
            question: "Which Indian state has the longest coastline?",
            options: ["Andhra Pradesh", "Gujarat", "Tamil Nadu", "Maharashtra"],
            correctAnswer: "Gujarat",
        },
        {
            id: 44,
            question: "The Lakshadweep Islands are located in which water body?",
            options: ["Bay of Bengal", "Arabian Sea", "Indian Ocean", "Andaman Sea"],
            correctAnswer: "Arabian Sea",
        },
        {
            id: 45,
            question: "Which of the following is a major river of the Peninsular Plateau that flows into the Arabian Sea?",
            options: ["Godavari", "Krishna", "Mahanadi", "Narmada"],
            correctAnswer: "Narmada",
        },
        {
            id: 46,
            question: "The 'Sundarbans' mangrove forest is located in which Indian state?",
            options: ["Odisha", "West Bengal", "Andhra Pradesh", "Gujarat"],
            correctAnswer: "West Bengal",
        },
        {
            id: 47,
            question: "What is the capital of the union territory of Andaman and Nicobar Islands?",
            options: ["Kavaratti", "Port Blair", "Silvassa", "Daman"],
            correctAnswer: "Port Blair",
        },
        {
            id: 48,
            question: "Which latitude passes through the middle of India, dividing it into two halves?",
            options: ["Equator", "Tropic of Capricorn", "Tropic of Cancer", "Arctic Circle"],
            correctAnswer: "Tropic of Cancer",
        },
        {
            id: 49,
            question: "The 'Deccan Plateau' covers the major portion of which part of India?",
            options: ["Northern India", "Eastern India", "Western India", "Southern India"],
            correctAnswer: "Southern India",
        },
        {
            id: 50,
            question: "Which state is known as the 'Spice Garden of India'?",
            options: ["Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh"],
            correctAnswer: "Kerala",
        },
    ],
  },
  {
    id: "set-6",
    name: "General Knowledge - Set 3",
    questions: [
        {
            id: 51,
            question: "Which of the following art forms is native to Thanjavur?",
            options: ["Kathakali", "Kuchipudi", "Thanjavur Painting", "Madhubani Painting"],
            correctAnswer: "Thanjavur Painting",
        },
        {
            id: 52,
            question: "Who among the following is a recipient of the Bharat Ratna from Tamil Nadu?",
            options: ["M. S. Subbulakshmi", "Rajinikanth", "Kamal Haasan", "Ilaiyaraaja"],
            correctAnswer: "M. S. Subbulakshmi",
        },
        {
            id: 53,
            question: "The Vaigai Dam is located in which district of Tamil Nadu?",
            options: ["Madurai", "Theni", "Dindigul", "Sivaganga"],
            correctAnswer: "Theni",
        },
        {
            id: 54,
            question: "Which city in Tamil Nadu is known as the 'Leather City' of South India?",
            options: ["Ambur", "Vellore", "Dindigul", "Ranipet"],
            correctAnswer: "Ambur",
        },
        {
            id: 55,
            question: "The annual music festival, 'Margazhi Isai Vizha', is held in which city?",
            options: ["Madurai", "Coimbatore", "Chennai", "Thanjavur"],
            correctAnswer: "Chennai",
        },
        {
            id: 56,
            question: "Which sanctuary in Tamil Nadu is famous for its grizzly giant squirrels?",
            options: ["Mudumalai National Park", "Srivilliputhur Megamalai Tiger Reserve", "Anamalai Tiger Reserve", "Kalakkad Mundanthurai Tiger Reserve"],
            correctAnswer: "Srivilliputhur Megamalai Tiger Reserve",
        },
        {
            id: 57,
            question: "The Government Museum in Egmore is one of the oldest museums in India. In which city is it located?",
            options: ["Tiruchirappalli", "Chennai", "Madurai", "Coimbatore"],
            correctAnswer: "Chennai",
        },
        {
            id: 58,
            question: "What is 'Kanchipuram' famous for?",
            options: ["Pottery", "Silk Sarees", "Bronze Icons", "Spices"],
            correctAnswer: "Silk Sarees",
        },
        {
            id: 59,
            question: "Which freedom fighter from Tamil Nadu was known as 'V.O.C.' and ran a shipping company to challenge the British?",
            options: ["Subramania Bharati", "V. O. Chidambaram Pillai", "Tiruppur Kumaran", "Chidambaram Subramaniam"],
            correctAnswer: "V. O. Chidambaram Pillai",
        },
        {
            id: 60,
            question: "The hill station of Yercaud is located in which district?",
            options: ["Namakkal", "Salem", "Dharmapuri", "Krishnagiri"],
            correctAnswer: "Salem",
        },
    ],
  },
  {
    id: "set-7",
    name: "Indian Polity - Set 2",
    questions: [
        {
            id: 61,
            question: "Under which article of the Constitution can the President declare a Financial Emergency?",
            options: ["Article 352", "Article 356", "Article 360", "Article 368"],
            correctAnswer: "Article 360",
        },
        {
            id: 62,
            question: "Who is the chairman of the NITI Aayog?",
            options: ["President", "Prime Minister", "Finance Minister", "CEO of NITI Aayog"],
            correctAnswer: "Prime Minister",
        },
        {
            id: 63,
            question: "The concept of 'Public Interest Litigation' (PIL) originated in which country?",
            options: ["UK", "India", "USA", "Australia"],
            correctAnswer: "USA",
        },
        {
            id: 64,
            question: "How many members are nominated by the President to the Rajya Sabha?",
            options: ["2", "10", "12", "15"],
            correctAnswer: "12",
        },
        {
            id: 65,
            question: "A money bill can be introduced only in the...?",
            options: ["Rajya Sabha", "Lok Sabha", "Joint sitting of both houses", "NITI Aayog"],
            correctAnswer: "Lok Sabha",
        },
        {
            id: 66,
            question: "The term of a member of the Rajya Sabha is?",
            options: ["4 years", "5 years", "6 years", "It is a permanent house"],
            correctAnswer: "6 years",
        },
        {
            id: 67,
            question: "The Right to Property was removed from the list of Fundamental Rights by which amendment?",
            options: ["42nd Amendment", "44th Amendment", "38th Amendment", "1st Amendment"],
            correctAnswer: "44th Amendment",
        },
        {
            id: 68,
            question: "Who presides over the joint sitting of the two Houses of Parliament?",
            options: ["President", "Vice President", "Speaker of the Lok Sabha", "Prime Minister"],
            correctAnswer: "Speaker of the Lok Sabha",
        },
        {
            id: 69,
            question: "The power to create a new state or alter the boundaries of existing states rests with the?",
            options: ["President", "Parliament", "Supreme Court", "State Legislature"],
            correctAnswer: "Parliament",
        },
        {
            id: 70,
            question: "The members of the UPSC (Union Public Service Commission) are appointed by the?",
            options: ["Prime Minister", "Parliament", "President", "Chief Justice of India"],
            correctAnswer: "President",
        },
    ],
  },
  {
    id: "set-8",
    name: "Indian History - Set 2",
    questions: [
        {
            id: 71,
            question: "Who was the first Governor-General of independent India?",
            options: ["C. Rajagopalachari", "Lord Mountbatten", "Jawaharlal Nehru", "Dr. Rajendra Prasad"],
            correctAnswer: "Lord Mountbatten",
        },
        {
            id: 72,
            question: "The Jallianwala Bagh massacre took place in which city?",
            options: ["Lahore", "Amritsar", "Delhi", "Meerut"],
            correctAnswer: "Amritsar",
        },
        {
            id: 73,
            question: "The concept of 'Satyagraha' was introduced in India by?",
            options: ["Vinoba Bhave", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"],
            correctAnswer: "Mahatma Gandhi",
        },
        {
            id: 74,
            question: "Who was the author of the book 'The Discovery of India'?",
            options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B. R. Ambedkar", "Sarvepalli Radhakrishnan"],
            correctAnswer: "Jawaharlal Nehru",
        },
        {
            id: 75,
            question: "The capital of the Vijayanagara Empire was?",
            options: ["Mysore", "Hampi", "Belur", "Talakad"],
            correctAnswer: "Hampi",
        },
        {
            id: 76,
            question: "Who was the founder of the 'Forward Bloc' political party?",
            options: ["Bhagat Singh", "Subhas Chandra Bose", "Jawaharlal Nehru", "M.N. Roy"],
            correctAnswer: "Subhas Chandra Bose",
        },
        {
            id: 77,
            question: "The Third Battle of Panipat was fought between the Marathas and whom?",
            options: ["Mughals", "British", "Ahmad Shah Durrani", "Nadir Shah"],
            correctAnswer: "Ahmad Shah Durrani",
        },
        {
            id: 78,
            question: "The 'Doctrine of Lapse' was a policy of annexation followed by?",
            options: ["Lord Dalhousie", "Lord Curzon", "Lord Wellesley", "Lord Cornwallis"],
            correctAnswer: "Lord Dalhousie",
        },
        {
            id: 79,
            question: "Ashoka the Great belonged to which dynasty?",
            options: ["Gupta Dynasty", "Maurya Dynasty", "Kushan Dynasty", "Chola Dynasty"],
            correctAnswer: "Maurya Dynasty",
        },
        {
            id: 80,
            question: "Who gave the slogan 'Jai Hind'?",
            options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose", "Bhagat Singh"],
            correctAnswer: "Subhas Chandra Bose",
        },
    ],
  },
  {
    id: "set-9",
    name: "Science & Technology",
    questions: [
        {
            id: 81,
            question: "What is the chemical symbol for Gold?",
            options: ["Ag", "Au", "Gd", "Go"],
            correctAnswer: "Au",
        },
        {
            id: 82,
            question: "Which gas is most abundant in the Earth's atmosphere?",
            options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
            correctAnswer: "Nitrogen",
        },
        {
            id: 83,
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Ribosome", "Mitochondrion", "Cell Wall"],
            correctAnswer: "Mitochondrion",
        },
        {
            id: 84,
            question: "Which planet is known as the 'Red Planet'?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correctAnswer: "Mars",
        },
        {
            id: 85,
            question: "What is the unit of electrical resistance?",
            options: ["Volt", "Ampere", "Watt", "Ohm"],
            correctAnswer: "Ohm",
        },
        {
            id: 86,
            question: "The deficiency of which vitamin causes scurvy?",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            correctAnswer: "Vitamin C",
        },
        {
            id: 87,
            question: "Who is known as the father of the Indian space program?",
            options: ["C.V. Raman", "Homi J. Bhabha", "Vikram Sarabhai", "A.P.J. Abdul Kalam"],
            correctAnswer: "Vikram Sarabhai",
        },
        {
            id: 88,
            question: "What is the hardest natural substance found on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correctAnswer: "Diamond",
        },
        {
            id: 89,
            question: "Which of the following is responsible for blood clotting?",
            options: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"],
            correctAnswer: "Platelets",
        },
        {
            id: 90,
            question: "Light year is a unit of?",
            options: ["Time", "Distance", "Speed", "Intensity of light"],
            correctAnswer: "Distance",
        },
    ],
  },
  {
    id: "set-10",
    name: "Current Affairs",
    questions: [
        {
            id: 91,
            question: "Who is the current Governor of the Reserve Bank of India (RBI)?",
            options: ["Shaktikanta Das", "Urjit Patel", "Raghuram Rajan", "Nirmala Sitharaman"],
            correctAnswer: "Shaktikanta Das",
        },
        {
            id: 92,
            question: "The G20 Summit in 2023 was hosted by which country?",
            options: ["Brazil", "South Africa", "India", "Indonesia"],
            correctAnswer: "India",
        },
        {
            id: 93,
            question: "Who won the men's singles title at the Wimbledon Championships in 2023?",
            options: ["Novak Djokovic", "Carlos Alcaraz", "Daniil Medvedev", "Jannik Sinner"],
            correctAnswer: "Carlos Alcaraz",
        },
        {
            id: 94,
            question: "What is the name of India's third lunar mission, which successfully landed on the moon's south pole?",
            options: ["Mangalyaan-2", "Gaganyaan", "Chandrayaan-3", "Aditya-L1"],
            correctAnswer: "Chandrayaan-3",
        },
        {
            id: 95,
            question: "Which country won the FIFA Women's World Cup in 2023?",
            options: ["England", "Australia", "Spain", "Sweden"],
            correctAnswer: "Spain",
        },
        {
            id: 96,
            question: "Who is the current Chief Minister of Tamil Nadu?",
            options: ["Edappadi K. Palaniswami", "O. Panneerselvam", "M. K. Stalin", "Annamalai Kuppusamy"],
            correctAnswer: "M. K. Stalin",
        },
        {
            id: 97,
            question: "India's first solar mission is named?",
            options: ["Surya-1", "Aditya-L1", "Bhaskar-1", "Ravi-1"],
            correctAnswer: "Aditya-L1",
        },
        {
            id: 98,
            question: "The new Parliament building of India was inaugurated in which year?",
            options: ["2021", "2022", "2023", "2024"],
            correctAnswer: "2023",
        },
        {
            id: 99,
            question: "Which film won the Best Picture award at the 96th Academy Awards (Oscars 2024)?",
            options: ["Poor Things", "Barbie", "Oppenheimer", "Killers of the Flower Moon"],
            correctAnswer: "Oppenheimer",
        },
        {
            id: 100,
            question: "The 'Vande Bharat Express' is a type of?",
            options: ["Semi-High-Speed Train", "Submarine", "Fighter Jet", "Cargo Ship"],
            correctAnswer: "Semi-High-Speed Train",
        },
    ],
  }
];
