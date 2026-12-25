
"use strict";
/* boot timestamp for the functional splash, captured before anything else runs */
const BOOT_T0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
const LOCATIONS = [{"n": 1, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Aihole", "office_type": "BO", "office_type_full": "Branch Office", "pin": "587124", "district": "Bagalkot", "region": "North Karnataka", "district_color": "#C74141", "lat": 16.01955, "lng": 75.88058, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Badami", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಐಹೊಳೆ", "nearby": ["Durga Temple complex", "Lad Khan Temple", "Meguti Jain Temple"], "fact": "Aihole was the first capital of the Early Chalukyas and is called the 'Cradle of Indian Temple Architecture', over 125 temples here experiment with early Dravida and Nagara styles."}, {"n": 2, "bestStamp": "Nataraja stamp (1949 issue)", "stampImg": "nataraja-1949.jpg", "name": "Badami", "office_type": "SO", "office_type_full": "Sub Office", "pin": "587201", "district": "Bagalkot", "region": "North Karnataka", "district_color": "#C74141", "lat": 15.92087, "lng": 75.67971, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Badami", "ppc": {"motif": "Nataraja", "introduced": "29 September 1987"}, "verified": "approx", "approx": true, "kn_name": "ಬಾದಾಮಿ", "nearby": ["Badami Cave Temples", "Bhutanatha Temple, Agastya Lake", "Badami Fort"], "fact": "Badami's red sandstone cliff temples were carved by the Early Chalukyas in the 6th century; the Bhutanatha temples sit picturesquely on the Agastya lake."}, {"n": 3, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Pattadkal", "office_type": "BA", "office_type_full": "Branch", "pin": "587201", "district": "Bagalkot", "region": "North Karnataka", "district_color": "#C74141", "lat": 15.94963, "lng": 75.81622, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Badami", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಪಟ್ಟದಕಲ್", "nearby": ["Virupaksha Temple", "Mallikarjuna Temple", "Galaganatha Temple"], "fact": "A UNESCO World Heritage Site where Chalukya architects fused northern Nagara and southern Dravida styles. The Virupaksha Temple here was built by Queen Lokamahadevi in 745 CE."}, {"n": 4, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Bellary Fort", "office_type": "SO", "office_type_full": "Sub Office", "pin": "583102", "district": "Ballari", "region": "North Karnataka", "district_color": "#41C768", "lat": 15.14401, "lng": 76.91386, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Ballari", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬಳ್ಳಾರಿ ಕೋಟೆ", "nearby": ["Ballari Gudda", "Kumaraswamy Temple", "Durgamma Temple"], "fact": "The Ballari Fort sits atop Ballari Gudda, a massive granite monolith; Hyder Ali built the lower fort in 1769 and the French engineer later added the upper fort."}, {"n": 5, "bestStamp": "Murugan temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Sandur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "583119", "district": "Ballari", "region": "North Karnataka", "district_color": "#41C768", "lat": 15.08195, "lng": 76.5435, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Ballari", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಸಂದೂರು", "nearby": ["Kumaraswamy Temple", "Sandur Palace", "Narihalla Reservoir"], "fact": "Sandur valley is one of India's richest iron-ore belts; the Kumaraswamy Temple here hosts a famous annual car festival drawing lakhs."}, {"n": 6, "bestStamp": "Any stamp", "stampImg": null, "name": "Belagavi", "office_type": "HO", "office_type_full": "Head Office", "pin": "590001", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.85217, "lng": 74.50984, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Belagavi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಬೆಳಗಾವಿ", "nearby": ["Belagavi Fort", "Kapileshwara Temple", "Gokak Falls (60 km)"], "fact": "Belagavi (Belgaum) was the site of the 1924 Congress session, the only one presided over by Mahatma Gandhi; the city is known for its military cantonment heritage."}, {"n": 7, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Belagavi Fort", "office_type": "SO", "office_type_full": "Sub Office", "pin": "590016", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.86043, "lng": 74.52234, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Belagavi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬೆಳಗಾವಿ ಕೋಟೆ", "nearby": ["Kamal Basadi", "Kapileshwara Temple", "Shani Temple"], "fact": "Built by the Ratta dynasty in the 12th century, Belagavi Fort houses the Kamal Basadi with exquisite lotus carvings and two ancient Jain temples."}, {"n": 8, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Kittur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "591115", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.597688, "lng": 74.790813, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Belagavi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಕಿತ್ತೂರು", "nearby": ["Kittur Fort ruins", "Rani Chennamma Memorial", "Kalmeshwara Temple"], "fact": "Kittur is immortalized by Rani Chennamma, who led one of India's first armed rebellions against the British in 1824, decades before 1857."}, {"n": 9, "bestStamp": "Kittur stamp", "stampImg": null, "name": "Nandgad", "office_type": "SO", "office_type_full": "Sub Office", "pin": "591120", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.576438, "lng": 74.571328, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Belagavi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ನಂದಗಡ", "nearby": ["Sangolli Rayanna Memorial (Sangolli)", "Kittur Fort", "Malaprabha Dam"], "fact": "Nandgad is associated with Sangolli Rayanna, the valiant freedom fighter and associate of Rani Chennamma who was hanged by the British in 1831."}, {"n": 10, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Halashi", "office_type": "BO", "office_type_full": "Branch Office", "pin": "591120", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.54102, "lng": 74.58998, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Belagavi", "ppc": {"motif": "Kadamba Royal Logo", "introduced": "04 May 1993"}, "verified": "approx", "approx": true, "kn_name": "ಹಲಶಿ", "nearby": ["Bhuvaraha Temple", "Jain Basadis", "Ramalingeshwara Temple"], "fact": "Halashi (Halsi) was an early Kadamba capital; its Bhuvaraha Narasimha Temple and Jain basadis date to the 5th century Kadamba era."}, {"n": 11, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Hooli", "office_type": "BO", "office_type_full": "Branch Office", "pin": "591126", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.794263, "lng": 75.191766, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Belagavi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಹೂಲಿ", "nearby": ["Panchalingeshwara Temple", "Tarakeshwara Temple (Hangal)", "Saundatti Yallamma"], "fact": "Hooli's Panchalingeshwara Temple complex is a jewel of Western Chalukya architecture with five shrines in a row, dating to the 11th-12th century.", "communityStamp": "Shiva temple stamp", "communityStampImg": "brihadeeswarar-2010.jpg"}, {"n": 12, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Yallamma Hill", "office_type": "SO", "office_type_full": "Sub Office", "pin": "591173", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.754338, "lng": 75.151672, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Belagavi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಯಲ್ಲಮ್ಮ ಗುಡ್ಡ", "nearby": ["Renuka Yellamma Temple", "Malaprabha Dam", "Parasgad Fort"], "fact": "Yallamma Hill (Yellamma Gudda) at Saundatti is one of Karnataka's most important Shakti pilgrimage centers, drawing lakhs for the annual jatre."}, {"n": 13, "bestStamp": "Any stamp (folk culture / agriculture stamp if available)", "stampImg": "dandiya-2017.jpg", "name": "Shiroli", "office_type": "BO", "office_type_full": "Branch Office", "pin": "591302", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 15.56381, "lng": 74.43828, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Belagavi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಶಿರೊಲಿ", "nearby": ["Khanapur forests", "Malaprabha Dam", "Bhimgad Wildlife Sanctuary"], "fact": "Shiroli in Khanapur taluk is a quiet Western Ghats village near the forested border with Goa, known for its areca and paddy landscape."}, {"n": 14, "bestStamp": "Dam / river stamp", "stampImg": null, "name": "Gokak Falls", "office_type": "SO", "office_type_full": "Sub Office", "pin": "591308", "district": "Belagavi", "region": "North Karnataka", "district_color": "#8F41C7", "lat": 16.19012, "lng": 74.77684, "landscape": "riverside", "theme": {"label": "Riverside", "accent": "#3E8E8A", "soft": "#E0F2F0"}, "transit_town": "Gokak Road", "ppc": null, "verified": "near", "approx": false, "kn_name": "ಗೋಕಾಕ ಜಲಪಾತ", "nearby": ["Gokak Falls viewpoint", "Hanging Bridge", "Godchinmalki Falls"], "fact": "Gokak Falls on the Ghataprabha plunges 52 metres over a sandstone cliff; a 1907 hanging bridge spans the gorge and a century-old hydroelectric station still runs here."}, {"n": 15, "bestStamp": "Constitution of India stamp (2024 issue)", "stampImg": null, "name": "Bengaluru GPO", "office_type": "PB", "office_type_full": "Philatelic Bureau", "pin": "560001", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.98101, "lng": 77.59504, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": {"motif": "Vidhana Soudha", "introduced": "15 January 1979"}, "verified": "confirmed", "approx": false, "kn_name": "ಬೆಂಗಳೂರು ಜಿಪಿಓ", "nearby": ["Cubbon Park", "Vidhana Soudha", "Government Museum"], "fact": "Bengaluru GPO on Cubbon Road dates to 1800 as a dispatch office; the current heritage building was completed in the 1930s and remains the city's postal headquarters."}, {"n": 16, "bestStamp": "Any stamp", "stampImg": null, "name": "High Court", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560001", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.97724, "lng": 77.59152, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಹೈಕೋರ್ಟ್", "nearby": ["Cubbon Park", "Vidhana Soudha", "Venkatappa Art Gallery"], "fact": "The Karnataka High Court (Attara Kacheri) is a striking red neoclassical building completed in 1868 under Tipu's successors and the British."}, {"n": 17, "bestStamp": "Any stamp", "stampImg": null, "name": "Dr Ambedkar Veedhi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560001", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.976838, "lng": 77.588609, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಡಾ. ಅಂಬೇಡ್ಕರ್ ವೀಧಿ", "nearby": ["Vidhana Soudha", "Cubbon Park", "St. Mark's Cathedral"], "fact": "Dr Ambedkar Veedhi (formerly South Parade) is Bengaluru's ceremonial boulevard linking Vidhana Soudha to the High Court."}, {"n": 18, "bestStamp": "Any stamp", "stampImg": null, "name": "Basavanagudi", "office_type": "HO", "office_type_full": "Head Office", "pin": "560004", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.944813, "lng": 77.573937, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": {"motif": "Kempe Gowda Tower, Basavanagudi", "introduced": "09 October 2013"}, "verified": "confirmed", "approx": false, "kn_name": "ಬಸವನಗುಡಿ", "nearby": ["Bull Temple", "Dodda Ganesha Temple", "Lalbagh Botanical Garden"], "fact": "Basavanagudi, one of Bengaluru's oldest localities, is named after the Basavanna (bull) Temple; the annual Kadlekai Parishe groundnut fair has run here since 1537."}, {"n": 19, "bestStamp": "Any stamp", "stampImg": null, "name": "Rajajinagar", "office_type": "HO", "office_type_full": "Head Office", "pin": "560010", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.99341, "lng": 77.55438, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ರಾಜಾಜಿನಗರ", "nearby": ["ISKCON Temple", "Orion Mall", "Navrang Theatre"], "fact": "Rajajinagar was developed in the 1950s as one of Bengaluru's first planned suburbs, named after C. Rajagopalachari."}, {"n": 20, "bestStamp": "Any stamp", "stampImg": null, "name": "Jayanagar 3rd Block", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560011", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.930513, "lng": 77.583422, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಜಯನಗರ", "nearby": ["Jayanagar 4th Block", "Lalbagh", "Ragigudda Anjaneya Temple"], "fact": "Jayanagar, laid out in the 1960s, was once Asia's largest planned residential layout; its 4th Block shopping complex defined Bengaluru retail for decades."}, {"n": 21, "bestStamp": "Tata / IISc stamp", "stampImg": null, "name": "Science Institute", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560012", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 13.01395, "lng": 77.56637, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ವಿಜ್ಞಾನ ಸಂಸ್ಥೆ", "nearby": ["IISc Campus", "C.V. Raman Museum", "Sankey Tank"], "fact": "The Indian Institute of Science campus (est. 1909, Jamsetji Tata's vision) is one of India's premier research institutions, set in 400 acres of green."}, {"n": 22, "bestStamp": "APJ Abdul Kalam / rocket stamp", "stampImg": null, "name": "NAL", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560017", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.9596, "lng": 77.6502, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಎನ್ಎಎಲ್", "nearby": ["HAL Heritage Centre", "Cubbon Park", "Visvesvaraya Museum"], "fact": "The National Aerospace Laboratories campus in Kodihalli has been at the heart of India's indigenous aircraft programmes since 1959."}, {"n": 23, "bestStamp": "Any stamp", "stampImg": null, "name": "Museum Road", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560025", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.97268, "lng": 77.60343, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bengaluru", "ppc": null, "verified": "near", "approx": false, "kn_name": "ಮ್ಯೂಜಿಯಂ ರೋಡ್", "nearby": ["Visvesvaraya Museum", "Government Museum", "Cubbon Park"], "fact": "Museum Road is home to the Visvesvaraya Industrial & Technological Museum (est. 1962), a beloved science museum for generations of schoolchildren."}, {"n": 24, "bestStamp": "Butterfly stamp", "stampImg": "butterfly-1981.jpg", "name": "Bannerghatta", "office_type": "SO", "office_type_full": "Sub Office", "pin": "560083", "district": "Bengaluru", "region": "Bengaluru region", "district_color": "#C7B741", "lat": 12.811588, "lng": 77.580516, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Bengaluru", "ppc": {"motif": "Malabar Banded Peacock", "introduced": "23 May 2009"}, "verified": "confirmed", "approx": false, "kn_name": "ಬನ್ನೇರುಘಟ್ಟ", "nearby": ["Bannerghatta National Park", "Suvarnamukhi Temple", "Bilikal Rangaswamy Betta"], "fact": "Bannerghatta, on Bengaluru's southern edge, is gateway to the Bannerghatta Biological Park: zoo, safari and butterfly park spread over 25,000 acres of forest.", "communityStamp": "Nature India stamp", "communityStampImg": "nature-india-2017.jpg"}, {"n": 25, "bestStamp": "Nirvana stamp", "stampImg": null, "name": "Kamathana", "office_type": "SO", "office_type_full": "Sub Office", "pin": "585226", "district": "Bidar", "region": "North Karnataka", "district_color": "#41B1C7", "lat": 17.85556, "lng": 77.45303, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Bidar", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಕಾಮತಾನಾ", "nearby": ["Jain Temples", "Bidar Fort (25 km)", "Gurudwara Nanak Jhira"], "fact": "Kamthana (Kamtana) near Bidar is known for its historic Jain temples and as a center of the region's syncretic Deccan heritage."}, {"n": 26, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Basavakalyana", "office_type": "SO", "office_type_full": "Sub Office", "pin": "585327", "district": "Bidar", "region": "North Karnataka", "district_color": "#41B1C7", "lat": 17.87082, "lng": 76.94745, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Bidar", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬಸವಕಲ್ಯಾಣ", "nearby": ["Basava Samadhi", "Anubhava Mantapa", "Basavakalyana Fort"], "fact": "Ancient capital of the Kalyana Chalukyas and cradle of the 12th-century Lingayat movement, where Basavanna established the Anubhava Mantapa, often called the world's first religious parliament, here."}, {"n": 27, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Bidar", "office_type": "HO", "office_type_full": "Head Office", "pin": "585401", "district": "Bidar", "region": "North Karnataka", "district_color": "#41B1C7", "lat": 17.913012, "lng": 77.517109, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Bidar", "ppc": {"motif": "Madarsa of Mohammed Gawan", "introduced": "11 December 2005"}, "verified": "confirmed", "approx": false, "kn_name": "ಬೀದರ್", "nearby": ["Bidar Fort", "Bahmani Tombs (Ashtur)", "Chaubara"], "fact": "Capital of the Bahmani Sultanate and later the Barid Shahis; the city gave its name to Bidriware, the famous black-metal inlay craft.", "communityStamp": "Handicraft stamp", "communityStampImg": "bidriware-1967.jpg"}, {"n": 28, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Bidar Gurunanak Jhira", "office_type": "SO", "office_type_full": "Sub Office", "pin": "585402", "district": "Bidar", "region": "North Karnataka", "district_color": "#41B1C7", "lat": 17.92659, "lng": 77.50915, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Bidar", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬೀದರ್ ಗುರುನಾನಕ್ ಜೀರಾ", "nearby": ["Gurudwara Nanak Jhira", "Bidar Fort", "Bahmani Tombs"], "fact": "Guru Nanak is believed to have struck a rock with his sword here in 1512, creating a freshwater spring (jhira) that still flows; it is one of Karnataka's most important Sikh pilgrimage sites.", "communityStamp": "Guru Tegh Bahadur stamp (2025 issue)", "communityStampImg": null}, {"n": 29, "bestStamp": "Wildlife stamp (tiger / elephant)", "stampImg": "tiger-2011.jpg", "name": "Bandipur", "office_type": "BO", "office_type_full": "Branch Office", "pin": "571126", "district": "Chamarajanagar", "region": "Mysuru region", "district_color": "#C7418A", "lat": 11.66572, "lng": 76.62764, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Mysuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬಂಡೀಪುರ", "nearby": ["Bandipur National Park", "Himavad Gopalaswamy Betta", "Bandipur Tiger Reserve"], "fact": "One of India's first tiger reserves, established in 1974 under Project Tiger, and part of the Nilgiri Biosphere Reserve, the country's largest protected forest landscape."}, {"n": 30, "bestStamp": "Wildlife stamp (tiger / elephant)", "stampImg": "tiger-2011.jpg", "name": "Kyathadevaragudi", "office_type": "BO", "office_type_full": "Branch Office", "pin": "571342", "district": "Chamarajanagar", "region": "Mysuru region", "district_color": "#C7418A", "lat": 11.93192, "lng": 76.95983, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Chamarajanagar", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಕ್ಯಾತದೇವರಗುಡಿ", "nearby": ["Biligiri Rangaswamy Temple", "K Gudi Forest Camp", "Biligiri Ranganatha Hills"], "fact": "A village at the foothills of the Biligiri Ranganatha Hills; the Biligiri Rangaswamy Temple atop the hills uniquely blends Vaishnavite worship with the traditions of the Soliga tribal community."}, {"n": 31, "bestStamp": "Nature India stamp", "stampImg": null, "name": "Male Mahadeshwara Hills", "office_type": "SO", "office_type_full": "Sub Office", "pin": "571490", "district": "Chamarajanagar", "region": "Mysuru region", "district_color": "#C7418A", "lat": 12.02989, "lng": 77.59035, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Chamarajanagar", "ppc": null, "verified": "near", "approx": false, "kn_name": "ಮಲೆ ಮಹದೇಶ್ವರ ಬೆಟ್ಟ", "nearby": ["Male Mahadeshwara Temple", "Bheemeshwari", "Kaveri Wildlife Sanctuary"], "fact": "A major Shaivite pilgrimage center dedicated to Lord Mahadeshwara; the annual car festival here draws lakhs of devotees."}, {"n": 32, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Nandi Hills", "office_type": "BO", "office_type_full": "Branch Office", "pin": "562101", "district": "Chikkaballapur", "region": "Bengaluru region", "district_color": "#62C741", "lat": 13.36912, "lng": 77.68415, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Chikkaballapur", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ನಂದಿ ಬೆಟ್ಟ", "nearby": ["Bhoga Nandeeshwara Temple", "Tipu's Drop", "Muddenahalli (Visvesvaraya Memorial)"], "fact": "Tipu Sultan's summer retreat; the Bhoga Nandeeshwara Temple at its base dates to the 9th-century Nolamba dynasty and is among Karnataka's oldest temples."}, {"n": 33, "bestStamp": "Mountain railway stamp (Darjeeling / Nilgiri)", "stampImg": "darjeeling-railway-1982.jpg", "name": "Chikkamagaluru", "office_type": "HO", "office_type_full": "Head Office", "pin": "577101", "district": "Chikkamagaluru", "region": "Malnad", "district_color": "#4741C7", "lat": 13.31559, "lng": 75.77406, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Kadur", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಚಿಕ್ಕಮಗಳೂರು", "nearby": ["Mullayyanagiri", "Baba Budan Giri", "Bhadra Wildlife Sanctuary"], "fact": "Birthplace of Indian coffee. Legend says Baba Budan smuggled seven coffee beans from Yemen in 1670 and planted them on Chandragiri Hill.", "communityStamp": "Coffee stamp", "communityStampImg": "coffee-2017.jpg"}, {"n": 34, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Sringeri", "office_type": "SO", "office_type_full": "Sub Office", "pin": "577139", "district": "Chikkamagaluru", "region": "Malnad", "district_color": "#4741C7", "lat": 13.42502, "lng": 75.25499, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Shivamogga", "ppc": {"motif": "Vidyashankara Temple", "introduced": "27 January 1985"}, "verified": "approx", "approx": true, "kn_name": "ಶೃಂಗೇರಿ", "nearby": ["Sharadamba Temple", "Vidyashankara Temple", "Tunga River"], "fact": "The first of Adi Shankaracharya's four cardinal mathas, founded in the 8th century on the banks of the Tunga; the Vidyashankara Temple's zodiac pillars are aligned so sunlight falls on each in its solar month."}, {"n": 35, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Chitradurga", "office_type": "HO", "office_type_full": "Head Office", "pin": "577501", "district": "Chitradurga", "region": "North Karnataka", "district_color": "#C76E41", "lat": 14.224687, "lng": 76.395641, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Chitradurga", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಚಿತ್ರದುರ್ಗ", "nearby": ["Chitradurga Fort", "Chandravalli", "Vani Vilas Sagar Dam"], "fact": "Immortalized by Onake Obavva, who single-handedly defended the fort against Hyder Ali's soldiers with a rice pounder (onake) in 1779."}, {"n": 36, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Kateel", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574148", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 13.04507, "lng": 74.87079, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mangaluru", "ppc": {"motif": "Sri Durga Parameshwari Temple, Kateel", "introduced": "11 October 2013"}, "verified": "approx", "approx": true, "kn_name": "ಕಟೀಲು", "nearby": ["Kateel Durgaparameshwari Temple", "Surathkal Beach", "Nandini River Island"], "fact": "A temple town on an island in the Nandini River, home to the Durgaparameshwari Temple; the town is a major center of Yakshagana performance."}, {"n": 37, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Dharmasthala", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574216", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 12.95074, "lng": 75.38193, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Subrahmanya Road", "ppc": {"motif": "Sri Manjunatheswara Temple", "introduced": "02 January 1989"}, "verified": "approx", "approx": true, "kn_name": "ಧರ್ಮಸ್ಥಳ", "nearby": ["Manjunatha Temple", "Bahubali Statue", "Netravati River"], "fact": "A rare symbol of religious harmony: a Jain family, the Heggades, has administered this Shiva temple for over 800 years.", "communityStamp": "Yakshagana stamp", "communityStampImg": null}, {"n": 38, "bestStamp": "Jain temple stamp", "stampImg": "jain-temple-ranakpur-2009.jpg", "name": "Moodabidri", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574227", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 13.07035, "lng": 74.99728, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mangaluru", "ppc": {"motif": "Saavira Kambada Temple", "introduced": "16 December 2016"}, "verified": "approx", "approx": true, "kn_name": "ಮೂಡುಬಿದಿರೆ", "nearby": ["Saavira Kambada Basadi", "Guru Basadi", "Kere Basadi (Varanga)"], "fact": "Called the 'Jain Kashi of the South'; the 15th-century Saavira Kambada Basadi (Thousand Pillars Temple) is a Vijayanagara-era architectural masterpiece."}, {"n": 39, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Subrahmanya", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574238", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 12.66606, "lng": 75.61336, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Subrahmanya Road", "ppc": {"motif": "Head of Serpent Vasuki", "introduced": "14 April 2005"}, "verified": "approx", "approx": true, "kn_name": "ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ", "nearby": ["Kukke Subramanya Temple", "Kumaradhara River", "Adi Subramanya Temple"], "fact": "One of India's most important serpent-worship (Naga) centers; devotees perform the Sarpa Samskara ritual here to relieve serpent curses.", "communityStamp": "Snake stamp", "communityStampImg": "king-cobra-2003.jpg"}, {"n": 40, "bestStamp": "Gommateshwara stamp (1981 issue)", "stampImg": "gommateshwara-1981.jpg", "name": "Venur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574242", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 13.0124, "lng": 75.14488, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mangaluru", "ppc": {"motif": "Bahubali (Lord Gommateshwara Statue)", "introduced": "26 December 2016"}, "verified": "approx", "approx": true, "kn_name": "ವೇಣೂರು", "nearby": ["Bahubali Monolith", "Mahadeva Temple", "Moodbidri"], "fact": "Capital of the Ajila dynasty, which erected the 35-foot Bahubali monolith here in 1604."}, {"n": 41, "bestStamp": "Lighthouse stamp", "stampImg": "lighthouse-2012.jpg", "name": "Mangaluru", "office_type": "HO", "office_type_full": "Head Office", "pin": "575001", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 12.85851, "lng": 74.83755, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Mangaluru", "ppc": {"motif": "Light House", "introduced": "11 September 1989"}, "verified": "confirmed", "approx": false, "kn_name": "ಮಂಗಳೂರು", "nearby": ["Panambur Beach", "Kadri Manjunatha Temple", "St. Aloysius Chapel"], "fact": "A historic port city named after Goddess Mangaladevi; the 9th-century Kadri Manjunatha Temple houses some of South India's oldest bronze statues."}, {"n": 42, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Ullal", "office_type": "SO", "office_type_full": "Sub Office", "pin": "575020", "district": "Dakshina Kannada", "region": "Coastal", "district_color": "#41C795", "lat": 12.82115, "lng": 74.84169, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Mangaluru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಉಳ್ಳಾಲ", "nearby": ["Ullal Beach", "Someshwara Temple", "Rani Abbakka Fort ruins"], "fact": "Ruled by Queen Rani Abbakka Chowta in the 16th century, one of India's earliest freedom fighters who repeatedly defeated the Portuguese.", "communityStamp": "Rani Abbakka stamp", "communityStampImg": "abbakka-2023.jpg"}, {"n": 43, "bestStamp": "Any stamp", "stampImg": null, "name": "Davangere", "office_type": "HO", "office_type_full": "Head Office", "pin": "577001", "district": "Davangere", "region": "North Karnataka", "district_color": "#BC41C7", "lat": 14.46893, "lng": 75.91995, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Davangere", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ದಾವಣಗೆರೆ", "nearby": ["Harihareshwara Temple (Harihar)", "Durgambika Temple", "Kunaduvadu Lake"], "fact": "Once called the 'Manchester of Karnataka' for its cotton mills; the city is famous for its benne (butter) dosa.", "communityStamp": "UNESCO Tentative List monument stamp", "communityStampImg": null}, {"n": 44, "bestStamp": "Dara Bendre stamp", "stampImg": null, "name": "Narayanapura", "office_type": "SO", "office_type_full": "Sub Office", "pin": "580008", "district": "Dharwad", "region": "North Karnataka", "district_color": "#ABC741", "lat": 15.46159, "lng": 74.99458, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Hubballi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ನಾರಾಯಣಪುರ", "nearby": ["Nrupatunga Hill", "Karnataka College Dharwad", "Unkal Lake (Hubballi)"], "fact": "A locality in Dharwad, the cultural capital of North Karnataka, home to Karnatak University and birthplace of Hindustani legends like Bhimsen Joshi and Gangubai Hangal."}, {"n": 45, "bestStamp": "Any stamp", "stampImg": null, "name": "Hubli", "office_type": "HO", "office_type_full": "Head Office", "pin": "580020", "district": "Dharwad", "region": "North Karnataka", "district_color": "#ABC741", "lat": 15.35227, "lng": 75.14486, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Hubballi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಹುಬ್ಬಳ್ಳಿ", "nearby": ["Unkal Lake", "Chandramouleshwara Temple", "Nrupatunga Hill"], "fact": "North Karnataka's commercial capital; its historic railway workshop, established in 1880, is among India's oldest."}, {"n": 46, "bestStamp": "Any stamp (folk culture / agriculture stamp if available)", "stampImg": "dandiya-2017.jpg", "name": "Annigeri", "office_type": "SO", "office_type_full": "Sub Office", "pin": "582201", "district": "Dharwad", "region": "North Karnataka", "district_color": "#ABC741", "lat": 15.4303, "lng": 75.43504, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Hubballi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಅಣ್ಣಿಗೇರಿ", "nearby": ["Amruteshwara Temple", "Gadag", "Lakkundi"], "fact": "Birthplace of Adikavi Pampa, the 10th-century 'father of Kannada poetry'; its Amruteshvara Temple is a fine example of Western Chalukya architecture."}, {"n": 47, "bestStamp": "Kumaravyasa stamp", "stampImg": null, "name": "Gadag", "office_type": "HO", "office_type_full": "Head Office", "pin": "582101", "district": "Gadag", "region": "North Karnataka", "district_color": "#4184C7", "lat": 15.432538, "lng": 75.636328, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Gadag", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಗದಗ", "nearby": ["Trikuteshwara Temple Complex", "Veera Narayana Temple", "Saraswati Temple"], "fact": "The Trikuteshwara Temple complex houses a shrine to Saraswati, rare in India; the poet Kumaravyasa composed his Kannada Mahabharata here in the 15th century."}, {"n": 48, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Lakkundi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "582115", "district": "Gadag", "region": "North Karnataka", "district_color": "#4184C7", "lat": 15.38891, "lng": 75.71913, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Gadag", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಲಕ್ಕುಂಡಿ", "nearby": ["Brahma Jinalaya", "Kashivishveshvara Temple", "Nanneshwara Temple"], "fact": "Once boasted over 100 temples; its stepwells (pushkarnis) and the 11th-century Kashivishveshvara Temple showcase the finest Western Chalukya architecture.", "communityStamp": "Jain Basadi stamp", "communityStampImg": "jain-temple-ranakpur-2009.jpg"}, {"n": 49, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Belur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "573115", "district": "Hassan", "region": "Malnad", "district_color": "#C7415D", "lat": 13.16591, "lng": 75.86479, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hassan", "ppc": {"motif": "Darpana Sundari", "introduced": "02 January 1978"}, "verified": "approx", "approx": true, "kn_name": "ಬೇಲೂರು", "nearby": ["Chennakeshava Temple", "Yagachi Dam", "Halebidu"], "fact": "The Chennakeshava Temple, commissioned by Vishnuvardhana in 1117 CE, became a UNESCO World Heritage Site in 2023 as part of the Sacred Ensembles of the Hoysala."}, {"n": 50, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Halebeedu", "office_type": "SO", "office_type_full": "Sub Office", "pin": "573121", "district": "Hassan", "region": "Malnad", "district_color": "#C7415D", "lat": 13.21416, "lng": 75.99405, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hassan", "ppc": {"motif": "Shilabalikas", "introduced": "02 January 1978"}, "verified": "approx", "approx": true, "kn_name": "ಹಳೇಬೀಡು", "nearby": ["Hoysaleshwara Temple", "Kedareshwara Temple", "Belur"], "fact": "Former Hoysala capital (then called Dwarasamudra); the Hoysaleshwara Temple's outer walls narrate the Ramayana and Mahabharata in continuous stone friezes."}, {"n": 51, "bestStamp": "Gommateshwara stamp (1981 issue)", "stampImg": "gommateshwara-1981.jpg", "name": "Shravanabelagola", "office_type": "SO", "office_type_full": "Sub Office", "pin": "573135", "district": "Hassan", "region": "Malnad", "district_color": "#C7415D", "lat": 12.8597, "lng": 76.48276, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hassan", "ppc": {"motif": "Gommateshwara", "introduced": "02 January 1978"}, "verified": "approx", "approx": true, "kn_name": "ಶ್ರವಣಬೆಳಗೊಳ", "nearby": ["Gomateshwara Statue (Vindhyagiri)", "Chandragiri Hill", "Bhandara Basadi"], "fact": "Famous for the 57-foot monolithic Gomateshwara statue carved in 981 CE by Chamundaraya; the Mahamastakabhisheka is held every 12 years."}, {"n": 52, "bestStamp": "Black buck stamp", "stampImg": null, "name": "Ranebennur", "office_type": "MDG", "office_type_full": "Mukhy Dak Ghar", "pin": "581115", "district": "Haveri", "region": "North Karnataka", "district_color": "#41C74C", "lat": 14.621037, "lng": 75.632922, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Ranebennur", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ರಾಣೆಬೆನ್ನೂರು", "nearby": ["Ranebennur Blackbuck Sanctuary", "Shishuvinahala (Shishunala Sharif's town)", "Siddheshwara Temple, Haveri"], "fact": "Historic cotton trading center; its Blackbuck Sanctuary protects the endangered blackbuck and great Indian bustard."}, {"n": 53, "bestStamp": "Any stamp (folk culture / agriculture stamp if available)", "stampImg": "dandiya-2017.jpg", "name": "Shishuvinahal", "office_type": "BO", "office_type_full": "Branch Office", "pin": "581126", "district": "Haveri", "region": "North Karnataka", "district_color": "#41C74C", "lat": 15.09655, "lng": 75.32394, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Haveri", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಶಿಶುವಿನಹಾಳ", "nearby": ["Shishunala Sharif Dargah", "Ranebennur Blackbuck Sanctuary", "Siddheshwara Temple, Haveri"], "fact": "Birthplace of saint-poet Shishunala Sharif (1819-1889), Karnataka's Kabir; devotees of all faiths visit here."}, {"n": 54, "bestStamp": "Fort stamp", "stampImg": null, "name": "Kalaburagi", "office_type": "HO", "office_type_full": "Head Office", "pin": "585101", "district": "Kalaburagi", "region": "North Karnataka", "district_color": "#7441C7", "lat": 17.341438, "lng": 76.834609, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Kalaburagi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಕಲಬುರಗಿ", "nearby": ["Khwaja Bande Nawaz Dargah", "Kalaburagi Fort", "Sharana Basaveshwara Temple"], "fact": "Capital of the Bahmani Sultans from 1347 to 1425; the Jama Masjid built in 1367 is among India's oldest mosques."}, {"n": 55, "bestStamp": "Kodagu sword stamp", "stampImg": null, "name": "Madikeri", "office_type": "HO", "office_type_full": "Head Office", "pin": "571201", "district": "Kodagu", "region": "Malnad", "district_color": "#C79B41", "lat": 12.42244, "lng": 75.74029, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Mysuru", "ppc": {"motif": "Odikathi and Peechikathi", "introduced": "01 April 1992"}, "verified": "confirmed", "approx": false, "kn_name": "ಮಡಿಕೇರಿ", "nearby": ["Raja's Seat", "Abbey Falls", "Omkareshwara Temple"], "fact": "Capital of Kodagu; the Madikeri Fort was ruled by Kodagu kings; the name evolved from Muddurajakeri to Madikeri."}, {"n": 56, "bestStamp": "Gloriosa Lily stamp (1977 issue)", "stampImg": "gloriosa-1977.jpg", "name": "Nagarahole", "office_type": "BO", "office_type_full": "Branch Office", "pin": "571250", "district": "Kodagu", "region": "Malnad", "district_color": "#C79B41", "lat": 11.99258, "lng": 76.06725, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Mysuru", "ppc": {"motif": "Gloriosa Superba (Wild Lily)", "introduced": "06 November 1987"}, "verified": "approx", "approx": true, "kn_name": "ನಾಗರಹೊಳೆ", "nearby": ["Nagarhole National Park", "Irupu Falls", "Brahmagiri Hills"], "fact": "A major tiger reserve in the Nilgiri Biosphere; famous for elephant sightings at the Kabini backwaters."}, {"n": 57, "bestStamp": "Any stamp", "stampImg": null, "name": "Oorgaum", "office_type": "SO", "office_type_full": "Sub Office", "pin": "563120", "district": "Kolar", "region": "Bengaluru region", "district_color": "#41C7C2", "lat": 12.954913, "lng": 78.256859, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Bangarapet", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಊರಗಾಮ್", "nearby": ["KGF Gold Mine heritage sites", "Kolaramma Temple, Kolar", "Kotilingeshwara Temple"], "fact": "Historic Kolar Gold Fields town; the Champion Reef mine was among the world's deepest at about 3.2 km."}, {"n": 58, "bestStamp": "Masti Venkatesha Iyengar stamp", "stampImg": null, "name": "Masthi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "563139", "district": "Kolar", "region": "Bengaluru region", "district_color": "#41C7C2", "lat": 12.87178, "lng": 77.99655, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Malur", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಮಸ್ತಿ", "nearby": ["Masti Venkatesha Iyengar Memorial", "Kotilingeshwara Temple", "Antaragange, Kolar"], "fact": "Birthplace of Jnanpith laureate Masti Venkatesha Iyengar; his novel Chikaveera Rajendra won the Jnanpith in 1983."}, {"n": 59, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Anegundi", "office_type": "BO", "office_type_full": "Branch Office", "pin": "583227", "district": "Koppal", "region": "North Karnataka", "district_color": "#C741A5", "lat": 15.35267, "lng": 76.49259, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hosapete", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಆನೆಗುಂದಿ", "nearby": ["Hampi (across Tungabhadra)", "Pampa Sarovara", "Anjanadri Hill"], "fact": "Believed to be the Kishkindha of Ramayana; older than Hampi, with Neolithic and Vijayanagara remains.", "communityStamp": "Hanuman stamp", "communityStampImg": "hanuman-ramayana-2017.jpg"}, {"n": 60, "bestStamp": "Somanatha / Shiva temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Koppal", "office_type": "HO", "office_type_full": "Head Office", "pin": "583231", "district": "Koppal", "region": "North Karnataka", "district_color": "#C741A5", "lat": 15.349312, "lng": 76.153813, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Koppal", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಕೊಪ್ಪಳ", "nearby": ["Koppal Fort", "Mahadeva Temple, Itagi", "Huligemma Temple, Huligi"], "fact": "Koppal Fort witnessed the famous 1790-91 siege during the Third Anglo-Mysore War; it was a Jain center in Western Chalukya times."}, {"n": 61, "bestStamp": "Bird stamp", "stampImg": "woodpigeon.jpg", "name": "Kokkare Bellur", "office_type": "BO", "office_type_full": "Branch Office", "pin": "571433", "district": "Mandya", "region": "Mysuru region", "district_color": "#7EC741", "lat": 12.51049, "lng": 77.08786, "landscape": "riverside", "theme": {"label": "Riverside", "accent": "#3E8E8A", "soft": "#E0F2F0"}, "transit_town": "Maddur", "ppc": {"motif": "Flying Pelican", "introduced": "28 January 1992"}, "verified": "approx", "approx": true, "kn_name": "ಕೊಕ್ಕರೆಬೆಲ್ಲೂರು", "nearby": ["Kokkarebellur Bird Sanctuary", "Ranganathittu Bird Sanctuary", "Srirangapatna"], "fact": "One of India's oldest community-protected bird sanctuaries; villagers have protected painted storks and pelicans for generations as family.", "communityStamp": "Saras crane stamp", "communityStampImg": "sarus-crane-2000.jpg"}, {"n": 62, "bestStamp": "Tipu Sultan stamp (1974 issue)", "stampImg": "tipu-1974.jpg", "name": "Srirangapatna", "office_type": "HO", "office_type_full": "Head Office", "pin": "571438", "district": "Mandya", "region": "Mysuru region", "district_color": "#7EC741", "lat": 12.42337, "lng": 76.68309, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Srirangapatna", "ppc": {"motif": "Mausoleum of Tipu Sultan (20 Oct 1978) + Sword & Headgear of Tipu Sultan (20 Jun 1987)", "introduced": "20 October 1978 / 20 June 1987"}, "verified": "approx", "approx": true, "kn_name": "ಶ್ರೀರಂಗಪಟ್ಟಣ", "nearby": ["Ranganathaswamy Temple", "Tipu's Summer Palace (Daria Daulat)", "Ranganathittu Bird Sanctuary"], "fact": "Tipu Sultan's island fort capital; Tipu fell here in the 1799 siege; the town is named after the 9th-century Ranganathaswamy Temple.", "communityStamp": "Tiger stamp (2022 issue)", "communityStampImg": null}, {"n": 63, "bestStamp": "Elephant stamp", "stampImg": "elephant-2011.jpg", "name": "Mysuru", "office_type": "HO", "office_type_full": "Head Office", "pin": "570001", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.31385, "lng": 76.65674, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Mysuru", "ppc": {"motif": "Elephant carrying Howdah", "introduced": "11 October 2002"}, "verified": "confirmed", "approx": false, "kn_name": "ಮೈಸೂರು", "nearby": ["Mysuru Palace", "Chamundi Hill", "Brindavan Gardens"], "fact": "Former Wodeyar capital; famous for the centuries-old Dasara Jumbo Savari tradition; Mysuru Palace is among India's most-visited monuments."}, {"n": 64, "bestStamp": "Any stamp", "stampImg": null, "name": "Lakshmipuram", "office_type": "SO", "office_type_full": "Sub Office", "pin": "570004", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.29692, "lng": 76.6457, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Mysuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಲಕ್ಷ್ಮೀಪುರಂ", "nearby": ["Mysuru Palace", "Kukkarahalli Lake", "Chamundi Hill"], "fact": "One of Mysuru's oldest planned localities, developed in the early 20th century during Wodeyar rule."}, {"n": 65, "bestStamp": "Nature India stamp", "stampImg": null, "name": "Saraswathipuram", "office_type": "HO", "office_type_full": "Head Office", "pin": "570009", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.303438, "lng": 76.629688, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Mysuru", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಸರಸ್ವತೀಪುರಂ", "nearby": ["Manasagangotri (Mysore University)", "Kukkarahalli Lake", "Mysuru Palace"], "fact": "Locality named after goddess Saraswati; home to the University of Mysore's Manasagangotri campus."}, {"n": 66, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Chamundi Betta", "office_type": "BO", "office_type_full": "Branch Office", "pin": "570010", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.27462, "lng": 76.67061, "landscape": "hills", "theme": {"label": "Hills", "accent": "#4A7C59", "soft": "#E4F0E6"}, "transit_town": "Mysuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಚಾಮುಂಡಿ ಬೆಟ್ಟ", "nearby": ["Chamundeshwari Temple", "Monolithic Nandi", "Mysuru Palace"], "fact": "The Chamundeshwari Temple atop this 3,489-ft hill; the massive monolithic Nandi was carved in 1659 during Dodda Devaraja Wodeyar's reign."}, {"n": 67, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "SGS Ashram", "office_type": "SO", "office_type_full": "Sub Office", "pin": "570025", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.28355, "lng": 76.65906, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mysuru", "ppc": {"motif": "Nada Mantapa", "introduced": "31 May 2008"}, "verified": "approx", "approx": true, "kn_name": "ಎಸ್.ಜಿ.ಎಸ್. ಆಶ್ರಮ", "nearby": ["Chamundi Hill", "Shuka Vana (Parrot Park)", "Mysuru Palace"], "fact": "Sri Ganapati Sachchidananda Swamiji's ashram; known for the Shuka Vana with 500+ parrots and a world-famous bonsai collection."}, {"n": 68, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Somanathapura", "office_type": "BO", "office_type_full": "Branch Office", "pin": "571120", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.27599, "lng": 76.88202, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mysuru", "ppc": {"motif": "Lord Somanatha Temple", "introduced": "08 September 1989"}, "verified": "approx", "approx": true, "kn_name": "ಸೋಮನಾಥಪುರ", "nearby": ["Chennakeshava Temple", "Talakad Panchalinga Temples", "Mallikarjuna Temple, Mudukuthore"], "fact": "The Chennakeshava Temple built in 1268 by Hoysala general Somanatha became a UNESCO World Heritage Site in 2023."}, {"n": 69, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Talakad", "office_type": "SO", "office_type_full": "Sub Office", "pin": "571122", "district": "Mysuru", "region": "Mysuru region", "district_color": "#4157C7", "lat": 12.19269, "lng": 77.02772, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mysuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ತಲಕಾಡು", "nearby": ["Vaidyanatheshwara Temple", "Panchalinga Temples", "Kaveri River sand dunes"], "fact": "Ancient Ganga capital buried under sand dunes; famous for the legend of Alamelamma's 1610 curse on Talakad.", "communityStamp": "Shiva temple stamp", "communityStampImg": "brihadeeswarar-2010.jpg"}, {"n": 70, "bestStamp": "Any stamp (folk culture / agriculture stamp if available)", "stampImg": "dandiya-2017.jpg", "name": "Bichali", "office_type": "BO", "office_type_full": "Branch Office", "pin": "584140", "district": "Raichur", "region": "North Karnataka", "district_color": "#C75241", "lat": 15.95426, "lng": 77.31973, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Raichur", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬಿಚ್ಚಾಲಿ", "nearby": ["Raghavendra Swamy Temple, Bichali", "Raichur Fort", "Tungabhadra River bank"], "fact": "Revered in Madhva tradition as Appanacharya's town; Sri Raghavendra Swamy is believed to have appeared to Appanacharya here.", "communityStamp": "Ashram stamp", "communityStampImg": null}, {"n": 71, "bestStamp": "Flora and fauna stamp", "stampImg": null, "name": "Helagali", "office_type": "BO", "office_type_full": "Branch Office", "pin": "562117", "district": "Ramanagara", "region": "Bengaluru region", "district_color": "#41C779", "lat": 12.36737, "lng": 77.40867, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Ramanagara", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಹೆಲಗಾಳಿ", "nearby": ["Ramadevara Betta", "Janapada Loka", "Channapatna Toys"], "fact": "Village near Ramanagara's granite hills; Ramadevara Betta was a filming location for the 1975 film Sholay."}, {"n": 72, "bestStamp": "Wildlife stamp (tiger / elephant)", "stampImg": "tiger-2011.jpg", "name": "Agumbe", "office_type": "SO", "office_type_full": "Sub Office", "pin": "577411", "district": "Shivamogga", "region": "Malnad", "district_color": "#A141C7", "lat": 13.51024, "lng": 75.09677, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಆಗುಂಬೆ", "nearby": ["Agumbe Sunset Point", "Barkana Falls", "Onake Abbi Falls"], "fact": "Called the Cherrapunji of the South, among India's wettest places; famous for king cobra conservation work.", "communityStamp": "Snake stamp", "communityStampImg": "king-cobra-2003.jpg"}, {"n": 73, "bestStamp": "Wildlife stamp (tiger / elephant)", "stampImg": "tiger-2011.jpg", "name": "Kendalbailu", "office_type": "BO", "office_type_full": "Branch Office", "pin": "577411", "district": "Shivamogga", "region": "Malnad", "district_color": "#A141C7", "lat": 13.56362, "lng": 75.14932, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Shivamogga", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಕೆಂದಾಳಬೈಲು", "nearby": ["Agumbe", "Kundadri Hill", "Thirthahalli"], "fact": "A Malnad village in the Western Ghats foothills; part of the areca-growing, heavy-monsoon region.", "communityStamp": "Jain Basadi stamp", "communityStampImg": "jain-temple-ranakpur-2009.jpg"}, {"n": 74, "bestStamp": "Wildlife stamp (tiger / elephant)", "stampImg": "tiger-2011.jpg", "name": "Devangi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "577415", "district": "Shivamogga", "region": "Malnad", "district_color": "#A141C7", "lat": 13.62838, "lng": 75.28355, "landscape": "forest", "theme": {"label": "Forest", "accent": "#2E6B4F", "soft": "#E3EFE7"}, "transit_town": "Shivamogga", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ದೇವಂಗಿ", "nearby": ["Shivamogga City", "Gajanur Dam", "Sakrebailu Elephant Camp"], "fact": "A Malnad village in Shivamogga district; part of the Tunga river valley's paddy-areca farmland.", "communityStamp": "Kuvempu stamp", "communityStampImg": "kuvempu-2017.jpg"}, {"n": 75, "bestStamp": "Waterfall stamp", "stampImg": null, "name": "Jog Falls", "office_type": "SO", "office_type_full": "Sub Office", "pin": "577435", "district": "Shivamogga", "region": "Malnad", "district_color": "#A141C7", "lat": 14.2166, "lng": 74.79593, "landscape": "riverside", "theme": {"label": "Riverside", "accent": "#3E8E8A", "soft": "#E0F2F0"}, "transit_town": "Talguppa", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಜೋಗ ಜಲಪಾತ", "nearby": ["Raja/Rani/Roarer/Rocket viewpoints", "Linganamakki Dam", "Sharavati Valley"], "fact": "Formed by the Sharavati, at ~253m it's India's second-highest waterfall; in monsoon the Raja, Rani, Roarer and Rocket streams thunder together."}, {"n": 76, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Humcha", "office_type": "BO", "office_type_full": "Branch Office", "pin": "577436", "district": "Shivamogga", "region": "Malnad", "district_color": "#A141C7", "lat": 13.86369, "lng": 75.20667, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Shivamogga", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಹುಂಚ", "nearby": ["Humcha Jain Matha & Padmavati Temple", "Kuppalli (Kuvempu's birthplace)", "Jog Falls"], "fact": "Humcha was the capital of the Santara dynasty, and its Jain matha, established in the 8th century, is one of the oldest Jain monasteries in Karnataka, centred on the Padmavati shrine."}, {"n": 77, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Siddaganga Mutt", "office_type": "SO", "office_type_full": "Sub Office", "pin": "572104", "district": "Tumakuru", "region": "Bengaluru region", "district_color": "#C7C741", "lat": 13.32234, "lng": 77.14891, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Tumakuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಸಿದ್ದಗಂಗಾ ಮಠ", "nearby": ["Siddaganga Matha", "Namada Chilume", "Devarayanadurga Hills"], "fact": "The Siddaganga Mutt's free residential Gurukula, nurtured by Shivakumara Swamiji, has educated lakhs of rural children regardless of caste or means."}, {"n": 78, "bestStamp": "Jain Basadi stamp", "stampImg": "jain-temple-ranakpur-2009.jpg", "name": "Hirehalli", "office_type": "SO", "office_type_full": "Sub Office", "pin": "572168", "district": "Tumakuru", "region": "Bengaluru region", "district_color": "#C7C741", "lat": 13.28266, "lng": 77.18462, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Tumakuru", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಹಿರೇಹಳ್ಳಿ", "nearby": ["Namada Chilume", "Devarayanadurga", "Siddaganga Mutt"], "fact": "Hirehalli lies in Tumakuru's coconut country, close to the Ramayana-linked Namada Chilume spring and the Devarayanadurga hill temples."}, {"n": 79, "bestStamp": "Jain Tirthankara stamp", "stampImg": "mahavira-1974.jpg", "name": "Karkala", "office_type": "HO", "office_type_full": "Head Office", "pin": "574104", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.212787, "lng": 74.994703, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Udupi", "ppc": {"motif": "Seated Tirthankara", "introduced": "05 February 1991"}, "verified": "confirmed", "approx": false, "kn_name": "ಕಾರ್ಕಳ", "nearby": ["Bahubali (Gomateshwara) Monolith", "Chaturmukha Basadi", "St. Lawrence Basilica, Attur"], "fact": "Karkala's 42-foot Bahubali monolith, installed in 1432 CE by Veera Pandya Bhairarasa, is the second-tallest monolithic Bahubali statue in the world after Shravanabelagola."}, {"n": 80, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Katapadi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574105", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.28445, "lng": 74.75032, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಕಟಪಾಡಿ", "nearby": ["Kaup Beach & Lighthouse", "Udupi Krishna Matha", "Malpe Beach"], "fact": "Katapadi is a coastal highway town just south of Udupi, best known as the turn-off for the 1901 Kaup lighthouse beach."}, {"n": 81, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Kaup", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574106", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.23617, "lng": 74.74631, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಕಾಪು", "nearby": ["Kaup Lighthouse (1901)", "Kaup Beach", "St. Mary's Island, Malpe"], "fact": "Kaup's 27-metre lighthouse, built in 1901, still guides ships along the Karavali coast; the adjoining Mariamma temple beach is a popular sunset spot."}, {"n": 82, "bestStamp": "Jain Basadi stamp", "stampImg": "jain-temple-ranakpur-2009.jpg", "name": "Varanga", "office_type": "BO", "office_type_full": "Branch Office", "pin": "574108", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.39569, "lng": 75.00414, "landscape": "lake", "theme": {"label": "Lake", "accent": "#2F6F9F", "soft": "#E0EFF7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ವರಂಗ", "nearby": ["Kere Basadi (Lake Temple)", "Karkala Bahubali", "Someshwara Wildlife Sanctuary"], "fact": "Varanga's 12th-century Kere Basadi, a Jain temple to Parshwanatha standing in the middle of a lake, is one of Karnataka's most photographed shrines."}, {"n": 83, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Shankarapura", "office_type": "SO", "office_type_full": "Sub Office", "pin": "574115", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.25955, "lng": 74.77012, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಶಂಕರಪುರ", "nearby": ["Udupi Krishna Matha", "Malpe Beach", "St. Mary's Island"], "fact": "Shankarapura is home to the GI-tagged Udupi Mallige (Shankarapura jasmine), famed for its intense fragrance.", "communityStamp": "Jasmine stamp (2019 Indian Perfume issue)", "communityStampImg": "jasmine-2019.jpg"}, {"n": 84, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Udupi", "office_type": "HO", "office_type_full": "Head Office", "pin": "576101", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.340613, "lng": 74.748797, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Udupi", "ppc": {"motif": "Sri Krishna, Udupi Temple", "introduced": "23 January 1985"}, "verified": "confirmed", "approx": false, "kn_name": "ಉಡುಪಿ", "nearby": ["Sri Krishna Matha", "Malpe Beach", "St. Mary's Island"], "fact": "Madhvacharya founded the Krishna Matha here in the 13th century; the Kanakana Kindi is the window through which the saint Kanakadasa is believed to have seen the deity turn towards him."}, {"n": 85, "bestStamp": "Madhvacharya stamp", "stampImg": null, "name": "Manipal", "office_type": "HO", "office_type_full": "Head Office", "pin": "576104", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.348937, "lng": 74.785937, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Udupi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಮಣಿಪಾಲ್", "nearby": ["Manipal Lake", "Udupi Krishna Matha", "Malpe Beach"], "fact": "Manipal rose from a barren hillock into a global education hub after T.M.A. Pai founded Kasturba Medical College here in 1953, India's first private medical college."}, {"n": 86, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Malpe", "office_type": "SO", "office_type_full": "Sub Office", "pin": "576108", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.35295, "lng": 74.70402, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": {"motif": "St. Mary's Islands", "introduced": "13 February 2015"}, "verified": "approx", "approx": true, "kn_name": "ಮಲ್ಪೆ", "nearby": ["St. Mary's Island", "Malpe Beach", "Sea Walk, Malpe"], "fact": "Malpe is Karnataka's largest fishing harbour; nearby St. Mary's Island has 88-million-year-old columnar basalt formations, and Vasco da Gama is said to have landed there in 1498."}, {"n": 87, "bestStamp": "Muddana stamp (2017, Rs 5)", "stampImg": "muddana-2017.jpg", "name": "Nandalike", "office_type": "BO", "office_type_full": "Branch Office", "pin": "576111", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.18241, "lng": 74.90232, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Udupi", "ppc": {"motif": "Kannada poet and writer Muddana, Nandalike", "introduced": "24 February 2015"}, "verified": "approx", "approx": true, "kn_name": "ನಂದಳಿಕೆ", "nearby": ["Mahalingeshwara Temple, Nandalike", "Karkala Bahubali", "Varanga Kere Basadi"], "fact": "Nandalike is the birthplace of Mahakavi Muddana (Nandalike Lakshmi Narayanappa), the Kannada poet famed for 'Ramashvamedha'; its Mahalingeshwara temple is over 1,000 years old."}, {"n": 88, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Someshwara", "office_type": "BO", "office_type_full": "Branch Office", "pin": "576112", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.49038, "lng": 75.06775, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಸೋಮೇಶ್ವರ", "nearby": ["Someshwara Wildlife Sanctuary", "Agumbe", "Kudlu Teertha Falls"], "fact": "The Someshwara Wildlife Sanctuary protects evergreen Western Ghats forest on the Mookambika corridor, sheltering lion-tailed macaques and the great Indian hornbill."}, {"n": 89, "bestStamp": "Any stamp (folk culture / agriculture stamp if available)", "stampImg": "dandiya-2017.jpg", "name": "Attur", "office_type": "BO", "office_type_full": "Branch Office", "pin": "576117", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.20793, "lng": 74.97171, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Udupi", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಅತ್ತೂರು", "nearby": ["St. Lawrence Basilica", "Karkala Bahubali", "Chaturmukha Basadi"], "fact": "St. Lawrence Basilica at Attur-Karkala is a minor basilica and one of coastal Karnataka's biggest pilgrimage centres, drawing lakhs for the January annual feast.", "communityStamp": "Church stamp (UNESCO Churches of Goa issue)", "communityStampImg": "goa-churches-2020.jpg"}, {"n": 90, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Kundapura", "office_type": "HO", "office_type_full": "Head Office", "pin": "576201", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.631913, "lng": 74.691859, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಕುಂದಾಪುರ", "nearby": ["Kodi Beach", "Maravanthe Beach", "Kollur Mookambika Temple"], "fact": "Kundapura takes its name from the Kundeshwara Shiva temple of the Alupa era; just north, the highway at Maravanthe runs between the Souparnika river and the sea."}, {"n": 91, "bestStamp": "Jain temple stamp", "stampImg": "jain-temple-ranakpur-2009.jpg", "name": "Barkur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "576210", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.46673, "lng": 74.75135, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Udupi", "ppc": {"motif": "Kathale Basadi", "introduced": "12 February 2015"}, "verified": "approx", "approx": true, "kn_name": "ಬಾರ್ಕೂರು", "nearby": ["Alupa-era temples of Barkur", "Kotilingeshwara Temple, Koteshwara", "Malpe Beach"], "fact": "Barkur was the capital of the Alupa dynasty, among the longest-ruling dynasties of the Karnataka coast; tradition holds 365 temples once stood here."}, {"n": 92, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Kollur", "office_type": "SO", "office_type_full": "Sub Office", "pin": "576220", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.86269, "lng": 74.81087, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Mookambika Road", "ppc": {"motif": "Kollur Mookambika Temple", "introduced": "13 October 2002"}, "verified": "confirmed", "approx": false, "kn_name": "ಕೊಲ್ಲೂರು", "nearby": ["Mookambika Temple", "Kodachadri", "Arishina Gundi Falls"], "fact": "The Mookambika Temple at Kollur is one of the seven sacred Muktisthalas of Karnataka; Adi Shankaracharya is believed to have installed the deity here."}, {"n": 93, "bestStamp": "Shivaram Karanth stamp", "stampImg": null, "name": "Kota", "office_type": "SO", "office_type_full": "Sub Office", "pin": "576221", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.52753, "lng": 74.70483, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Udupi", "ppc": null, "verified": "confirmed", "approx": false, "kn_name": "ಕೋಟ", "nearby": ["Kotilingeshwara Temple, Koteshwara", "Kodi Beach", "Kundapura"], "fact": "Kota (Koteshwara) is one of the seven Mukti Sthalas of Parashurama Kshetra; its ancient Kotilingeshwara Shiva temple hosts the famous Kodi Habba car festival."}, {"n": 94, "bestStamp": "Yakshagana stamp (2024, Rs 5)", "stampImg": null, "name": "Mandarthi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "576223", "district": "Udupi", "region": "Coastal", "district_color": "#41A0C7", "lat": 13.49617, "lng": 74.81134, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Udupi", "ppc": {"motif": "Yakshagana of Mandarthi", "introduced": "14 October 2005"}, "verified": "confirmed", "approx": false, "kn_name": "ಮಂದಾರ್ತಿ", "nearby": ["Durgaparameshwari Temple", "Kundapura", "Kodi Beach"], "fact": "Mandarthi is known for the ancient Durgaparameshwari Temple, a Shakti shrine whose annual Rathotsava draws devotees from across the coast."}, {"n": 95, "bestStamp": "Temple stamp", "stampImg": "brihadeeswarar-2010.jpg", "name": "Manjuguni", "office_type": "BO", "office_type_full": "Branch Office", "pin": "581315", "district": "Uttara Kannada", "region": "Coastal", "district_color": "#C74178", "lat": 14.5678, "lng": 74.66958, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Kumta", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಮಂಜುಗುಣಿ", "nearby": ["Sirsi (Marikamba Temple)", "Sahasralinga", "Benne Hole Falls"], "fact": "Manjuguni's 1,000-year-old Venkataramana Temple is called the 'Tirupati of Karnataka'; winter fog (manju) over the Sahyadri forests gives the village its name."}, {"n": 96, "bestStamp": "Lighthouse or beach stamp", "stampImg": "lighthouse-2012.jpg", "name": "Murudeshwara", "office_type": "SO", "office_type_full": "Sub Office", "pin": "581350", "district": "Uttara Kannada", "region": "Coastal", "district_color": "#C74178", "lat": 14.09863, "lng": 74.48949, "landscape": "coastal", "theme": {"label": "Coastal", "accent": "#2A7FA8", "soft": "#E0F0F7"}, "transit_town": "Murdeshwar", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಮುರುಡೇಶ್ವರ", "nearby": ["Murudeshwara Temple & Shiva Statue", "Netrani Island", "Murudeshwara Beach"], "fact": "Murudeshwara's 123-foot Shiva statue and 20-storey gopuram were built by R.N. Shetty; the temple's origin lies in the legend of Ravana's Atma-Linga.", "communityStamp": "Shiva temple stamp", "communityStampImg": "brihadeeswarar-2010.jpg"}, {"n": 97, "bestStamp": "Heritage monument stamp (temple / fort / palace)", "stampImg": "ajanta-2014.jpg", "name": "Hampi", "office_type": "SO", "office_type_full": "Sub Office", "pin": "583239", "district": "Vijayanagara", "region": "North Karnataka", "district_color": "#51C741", "lat": 15.33408, "lng": 76.46177, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hosapete", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಹಂಪಿ", "nearby": ["Virupaksha Temple", "Vittala Temple & Stone Chariot", "Matanga Hill"], "fact": "Hampi, a UNESCO World Heritage Site, was the capital of the Vijayanagara Empire. Around 1500 CE it was among the world's largest cities."}, {"n": 98, "bestStamp": "Wildlife stamp", "stampImg": "tiger-2011.jpg", "name": "Kannada University Campus", "office_type": "SO", "office_type_full": "Sub Office", "pin": "583276", "district": "Vijayanagara", "region": "North Karnataka", "district_color": "#51C741", "lat": 15.28607, "lng": 76.49164, "landscape": "heritage", "theme": {"label": "Heritage", "accent": "#B4622A", "soft": "#F7E9DB"}, "transit_town": "Hosapete", "ppc": {"motif": "Sloth Bear", "introduced": "05 January 2011"}, "verified": "approx", "approx": true, "kn_name": "ಕನ್ನಡ ವಿಶ್ವವಿದ್ಯಾಲಯ ಆವರಣ", "nearby": ["Hampi (Virupaksha Temple)", "Tungabhadra Dam", "Anegundi"], "fact": "Kannada University at Vidyaranya (est. 1991), beside Hampi, is dedicated to Kannada language, literature and culture, and publishes the definitive Kannada encyclopedia."}, {"n": 99, "bestStamp": "Gol Gumbaz stamp (1949 issue)", "stampImg": "golgumbaz-1949.jpg", "name": "Vijayapura", "office_type": "HO", "office_type_full": "Head Office", "pin": "586101", "district": "Vijayapura", "region": "North Karnataka", "district_color": "#5841C7", "lat": 16.829913, "lng": 75.716078, "landscape": "urban", "theme": {"label": "Urban", "accent": "#5A6B7C", "soft": "#E8ECF0"}, "transit_town": "Vijayapura", "ppc": {"motif": "Gol Gumbaz", "introduced": "28 September 1987"}, "verified": "confirmed", "approx": false, "kn_name": "ವಿಜಯಪುರ", "nearby": ["Gol Gumbaz", "Ibrahim Rauza", "Bara Kaman"], "fact": "Gol Gumbaz (1656) has the world's second-largest dome, with a whispering gallery where the faintest sound echoes; Vijayapura was the Adil Shahi capital."}, {"n": 100, "bestStamp": "Saras crane stamp", "stampImg": null, "name": "Bonhal", "office_type": "BO", "office_type_full": "Branch Office", "pin": "585290", "district": "Yadgir", "region": "North Karnataka", "district_color": "#C77F41", "lat": 16.51292, "lng": 76.656, "landscape": "plains", "theme": {"label": "Plains", "accent": "#A8894A", "soft": "#F5EEDC"}, "transit_town": "Yadgir", "ppc": null, "verified": "approx", "approx": true, "kn_name": "ಬೋನಾಳ್", "nearby": ["Bonal Bird Sanctuary", "Shorapur"], "fact": "The Bonal Bird Sanctuary, about a kilometre north of this Shorapur-taluk village, is a seasonal haven for migratory waterbirds in Yadgir district."}];

/* ================= state ================= */
const LS_KEY = "stampquest_v1";
let state = { visited:{}, planned:{}, theme:"light", lang:"en", firstRun:false, milestones:[], sharePhotos:false };
try { const s = JSON.parse(localStorage.getItem(LS_KEY)); if (s && typeof s === "object") state = Object.assign(state, s); } catch(e){}
/* a damaged save must never crash the app: coerce wrong-typed fields, keeping a raw copy of the original first */
(function sanitizeState(){
  const isObj = o => o && typeof o === "object" && !Array.isArray(o);
  if (isObj(state.visited) && isObj(state.planned) && Array.isArray(state.milestones)) return;
  try { const raw = localStorage.getItem(LS_KEY); if (raw && !localStorage.getItem(LS_KEY + "_damaged_copy")) localStorage.setItem(LS_KEY + "_damaged_copy", raw); } catch(e){}
  if (!isObj(state.visited)) state.visited = {};
  if (!isObj(state.planned)) state.planned = {};
  if (!Array.isArray(state.milestones)) state.milestones = [];
})();
let saveFailedShown = false;
function save(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }
  catch(e){
    /* storage full or blocked (private mode): tell the person once, otherwise stamps vanish on reload without warning */
    if (!saveFailedShown){ saveFailedShown = true; try { toast(t("toast.save_failed")); } catch(_){} }
  }
}
/* Local calendar dates. Never use toISOString().slice(0,10) for a stamp date: it is the UTC date,
   so for India (UTC+5:30) anything stamped between 00:00 and 05:30 got yesterday's date, and the
   Monday-start week boundary came out as the Sunday before. */
function localYMD(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function parseYMD(s){ const p = String(s || "").slice(0, 10).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
const todayYMD = () => localYMD(new Date());
const byN = {}; LOCATIONS.forEach(l => byN[l.n] = l);
const statusOf = n => state.visited[n] ? "visited" : (state.planned[n] ? "planned" : "unvisited");
const visitedCount = () => LOCATIONS.filter(l => state.visited[l.n]).length;

/* ================= helpers ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Focus trap utility: traps Tab/Shift+Tab within container, restores focus on close
function trapFocus(container, onClose){
  const prevFocus = document.activeElement;
  const sel = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function handler(e){
    if (e.key === "Escape" && onClose){ onClose(); return; }
    if (e.key !== "Tab") return;
    const items = [...container.querySelectorAll(sel)].filter(el => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length-1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
  container.addEventListener("keydown", handler);
  // Focus first focusable element
  const first = container.querySelector(sel);
  if (first) first.focus();
  return function release(){
    container.removeEventListener("keydown", handler);
    if (prevFocus && prevFocus.focus) prevFocus.focus();
  };
}

/* Toast queue: an action toast (Undo, Back up, Install) must never be clobbered
   by the next toast. The backup nudge and install nudge both fire after the
   10th stamp, and the install toast used to replace the backup toast mid-read,
   losing its Back up action. Rules: plain toasts replace plain toasts (latest
   wins, so rapid marking builds no backlog); an action toast preempts a plain
   toast immediately (plain feedback is disposable) but queues behind another
   action toast; a plain toast arriving while an action toast is showing or
   queued is dropped, the action matters more. */
let toastQueue = [], toastCurrent = null;
function toastShowNext(){
  const el = $("toast");
  const item = toastQueue.shift();
  toastCurrent = item || null;
  if (!item){ el.classList.remove("show"); el.style.pointerEvents = ""; return; }
  el.innerHTML = "";
  const s = document.createElement("span"); s.textContent = item.msg; el.appendChild(s);
  if (item.label){
    const b = document.createElement("button");
    b.textContent = item.label; if (item.undo) b.className = "toast-undo";
    b.onclick = (e) => { e.stopPropagation(); clearTimeout(el._h); toastCurrent = null;
      el.classList.remove("show"); el.style.pointerEvents = "";
      try { if (item.fn) item.fn(); } finally { toastShowNext(); } };
    el.appendChild(b);
    el.style.pointerEvents = "auto"; /* #toast is pointer-events:none in CSS, so its buttons could not be tapped */
  } else el.style.pointerEvents = "";
  el.classList.add("show");
  clearTimeout(el._h);
  el._h = setTimeout(() => { toastCurrent = null; toastShowNext(); }, item.label ? 6000 : 4000);
}
function toastEnqueue(item){
  const actionPending = (toastCurrent && toastCurrent.label) || toastQueue.some(q => q.label);
  if (!item.label && actionPending) return;
  if (toastCurrent && !toastCurrent.label && !toastQueue.some(q => q.label)){
    /* plain showing, nothing queued: a newer plain replaces it, an action preempts it */
    clearTimeout($("toast")._h); toastCurrent = null;
    toastQueue.unshift(item); toastShowNext(); return;
  }
  if (toastQueue.length >= 6) return;
  toastQueue.push(item);
  if (!toastCurrent) toastShowNext();
}
function toast(msg, undoFn){ toastEnqueue({ msg, label: undoFn ? t("action.undo") : null, fn: undoFn, undo: !!undoFn }); }
function toastAction(msg, label, fn){ toastEnqueue({ msg, label, fn }); }
function gmapsDir(lat,lng){ return "https://www.google.com/maps/dir/?api=1&destination="+lat+","+lng; }
function gmapsSearch(l){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(l.name+" post office "+l.pin+", Karnataka"); }
function reportLink(l){
  const title = encodeURIComponent("Location report: #"+l.n+" "+l.name);
  const body = encodeURIComponent("Office #"+l.n+": "+l.name+" ("+l.pin+")\n\nWhat is wrong with the location:\n");
  return "https://github.com/nyx4088/karnataka-philately-passport/issues/new?title="+title+"&body="+body;
}
function gmapsPhotos(l){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(l.name+" "+l.office_type_full+" "+l.transit_town+" "+l.pin); }
function fullName(l){ return l.name + (l.office_type_full ? " " + l.office_type_full : ""); }
/* (lat1,lng1,lat2,lng2) distance. Was also named havKm, so the later havKm(a,b) below replaced it and "Nearest to me" showed NaN km. */
function havKmLL(a,b,c,d){ const R=6371, r=x=>x*Math.PI/180, dLa=r(c-a), dLo=r(d-b);
  const h=Math.sin(dLa/2)**2 + Math.cos(r(a))*Math.cos(r(c))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }

/* ================= theme ================= */
function applyTheme(){ document.documentElement.dataset.theme = state.theme;
  $("themeToggle").checked = state.theme === "dark";
  $("sharePhotosToggle").checked = !!state.sharePhotos;
  document.querySelector('meta[name="theme-color"]').content = state.theme === "dark" ? "#16120F" : "#F3EBD8"; }

/* ================= map ================= */
const map = L.map("map", { zoomControl:false, attributionControl:true, zoomSnap:0.1, zoomDelta:0.5, bounceAtZoomLimits:false }).setView([15.0, 76.6], 7);
/* Explore chrome: the header stack auto-hides while the user works the map; a tap (or the pill) brings it back */
const exploreViewEl = document.getElementById("view-explore");
function showChrome(){ if (exploreViewEl) exploreViewEl.classList.remove("chrome-hidden"); if (window.__onChromeToggle) window.__onChromeToggle(); }
function hideChrome(){ if (exploreViewEl) exploreViewEl.classList.add("chrome-hidden"); if (window.__onChromeToggle) window.__onChromeToggle(); }
let chromeGesture = false;
const mapEl = map.getContainer();
mapEl.addEventListener("pointerdown", () => { chromeGesture = true; }, { passive: true });
mapEl.addEventListener("wheel", () => { chromeGesture = true; }, { passive: true });
map.on("dragstart zoomstart", () => { if (chromeGesture) hideChrome(); });
map.on("moveend", () => { chromeGesture = false; });
/* Legend sits on the OpenStreetMap credit line: flush left, same height/baseline,
   positioned from the credit element's own bounding box. */
function positionMapLegend(){
  const legend = document.getElementById("mapLegend");
  const credit = mapEl.querySelector(".leaflet-control-attribution");
  if (!legend || !credit || !exploreViewEl) return;
  const cr = credit.getBoundingClientRect(), vr = exploreViewEl.getBoundingClientRect();
  if (!cr.height || !vr.height) return;
  legend.style.left = "0px";
  legend.style.top = (cr.top - vr.top) + "px";
  legend.style.height = cr.height + "px";
  legend.style.bottom = "auto";
}
window.positionMapLegend = positionMapLegend;
requestAnimationFrame(positionMapLegend);
window.addEventListener("resize", positionMapLegend);
window.addEventListener("orientationchange", () => setTimeout(positionMapLegend, 300));
map.on("layeradd", () => setTimeout(positionMapLegend, 0));
map.on("click", showChrome);
const chromeShowBtn = document.getElementById("chromeShow");
if (chromeShowBtn) chromeShowBtn.addEventListener("click", () => { showChrome(); buzz(8); });
// (zoom lives in the glass rail; no default Leaflet zoom control)
map.attributionControl.setPrefix(false);
/* Karnataka bbox (buffered, from karnataka.geojson): tiles never load outside this */
const KA_BOUNDS = L.latLngBounds([11.35, 73.80], [18.73, 78.85]); // 25km buffer bbox
const layers = {
  streets: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom:19, bounds:KA_BOUNDS, attribution:"© OpenStreetMap contributors" }),
  satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom:19, bounds:KA_BOUNDS, attribution:"Imagery © Esri" }),
  terrain: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom:17, bounds:KA_BOUNDS, attribution:"© OpenStreetMap contributors, SRTM | style: © OpenTopoMap" })
};
layers.streets.addTo(map);
let curLayer = "streets";

const markers = {};
const cluster = L.markerClusterGroup({
  iconCreateFunction: c => { const n = c.getChildCount(); const s = n >= 60 ? 52 : n >= 20 ? 46 : 40;
    return L.divIcon({ html:'<div class="mk-cluster" style="width:'+s+'px;height:'+s+'px;font-size:'+(s >= 52 ? 16 : s >= 46 ? 15 : 14)+'px">'+n+'</div>',
      className:"", iconSize:[s,s] }); },
  maxClusterRadius: 46
});
function pinIcon(l, sel){
  const st = statusOf(l.n);
  const cls = "mk " + st + (sel ? " sel" : "");
  const inner = st === "visited" ? '<span class="mk-check">✓</span>'
    : st === "planned" ? '<span class="mk-n">'+l.n+'</span><span class="mk-star">★</span>'
    : '<span class="mk-n">'+l.n+'</span>';
  return L.divIcon({ html:'<div class="'+cls+'">'+inner+'</div>',
    className:"", iconSize: sel?[40,40]:[32,32], iconAnchor: sel?[20,38]:[16,30] });
}
LOCATIONS.forEach(l => {
  const m = L.marker([l.lat, l.lng], { icon: pinIcon(l,false), title: fullName(l) });
  m.on("click", () => {
    if (typeof tripPicking !== "undefined" && tripPicking){
      tripPicking = false; document.getElementById("map").classList.remove("picking");
      tripStart = { lat: l.lat, lng: l.lng }; updateTripStartLabel(); switchTab("circuits"); return;
    }
    if (typeof pickingPos !== "undefined" && pickingPos){
      pickingPos = false; document.getElementById("map").classList.remove("picking");
      setMyPos(l.lat, l.lng); showNearby(); return;
    }
    openLocation(l.n, { pan:false });
  });
  m._locN = l.n; markers[l.n] = m; cluster.addLayer(m);
});
map.addLayer(cluster);

/* ================= Karnataka-only fog map (Part 4 v2) ================= */
let kaRings = null; // buffered Karnataka outer rings, [lat,lng]
function kaContains(lat, lng){
  if (!kaRings) return true;
  let inside = false;
  for (const ring of kaRings){
    let j = ring.length - 1;
    for (let i = 0; i < ring.length; i++){
      const xi = ring[i][1], yi = ring[i][0], xj = ring[j][1], yj = ring[j][0];
      if ((yi > lat) !== (yj > lat) && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
      j = i;
    }
  }
  return inside;
}
Promise.all([
  fetch("karnataka.geojson").then(r => { if (!r.ok) throw 0; return r.json(); }),
  fetch("karnataka-buf25.geojson").then(r => r.ok ? r.json() : null).catch(() => null)
]).then(([gj, bgj]) => {
  const feat = gj.type === "FeatureCollection" ? gj.features[0] : gj;
  const polys = feat.geometry.type === "MultiPolygon" ? feat.geometry.coordinates : [feat.geometry.coordinates];
  kaRings = polys.map(poly => poly[0].map(([x, y]) => [y, x]));
  /* 25km buffered rings for the fog cutout (fallback to true rings) */
  let fogRings = kaRings;
  if (bgj){
    const bf = bgj.type === "FeatureCollection" ? bgj.features[0] : bgj;
    const bp = bf.geometry.type === "MultiPolygon" ? bf.geometry.coordinates : [bf.geometry.coordinates];
    fogRings = bp.map(poly => poly[0].map(([x, y]) => [y, x]));
  }
  const bounds = L.latLngBounds(kaRings.flat());
  /* opaque inverted mask: huge outer rectangle with Karnataka+25km cut out (covers any gesture/transition) */
  const outer = [[-90,-180],[90,-180],[90,180],[-90,180]];
  const fog = L.polygon([outer, ...fogRings], { className:"fog-poly", stroke:false, fillOpacity:1 }).addTo(map);
  fog.on("click", () => { if (typeof pickingPos === "undefined" || !pickingPos) toast(t("toast.beyond")); });
  /* brand border along the edge */
  L.polygon(kaRings, { className:"ka-border", stroke:true, fill:false, interactive:false }).addTo(map);
  /* (fog label removed per #4e; tap-on-fog toast stays) */
  /* map limits + fit */
  map.options.maxBoundsViscosity = 0.35; // rubber-band: allow overshoot, snap back on release
  /* Wide enough that Leaflet's maxBounds centre-clamp never overrides the centred
     overview below (with the old tight pad the clamp forced the state to the raw
     screen centre, lopsided against the header card and button rail). */
  map.setMaxBounds(bounds.pad(0.65));
  /* Centred overview fit: the whole Karnataka border centred in the available area
     (below the header card when showing, full height when rolled up, left of the
     button rail, above the legend/credit line and nav) with even padding on every
     side, so no border touches or clips at any edge. fitKarnataka(force) moves the
     map there only when asked or when the person is already at the overview, so
     closing a sheet, rotating or opening the keyboard never throws away a
     zoomed-in view. */
  let fitDone = false, overviewZoom = null, overviewCenter = null, chromeRefitPending = false;
  function availRect(){
    const hidden = !!(exploreViewEl && exploreViewEl.classList.contains("chrome-hidden"));
    /* layout height, not getBoundingClientRect: the roll-up transform would
       otherwise report the header mid-flight when re-centring on show */
    const topbar = document.querySelector(".topbar");
    const nav = document.getElementById("nav");
    const rail = document.querySelector(".mapctl.rail");
    const sheetEl = document.getElementById("sheet");
    let bottom = nav ? nav.getBoundingClientRect().top - 28 : window.innerHeight - 92;
    if (sheetEl && sheetEl.classList.contains("open"))
      bottom = Math.min(bottom, sheetEl.getBoundingClientRect().top - 12);
    return {
      left: 0,
      top: hidden ? 8 : (topbar ? topbar.offsetHeight : 112),
      right: rail ? rail.getBoundingClientRect().left : window.innerWidth - 52,
      bottom
    };
  }
  function centredFit(){
    const a = availRect(), PAD = 24;
    const aw = Math.max(80, a.right - a.left - 2 * PAD);
    const ah = Math.max(80, a.bottom - a.top - 2 * PAD);
    const nw = map.project(bounds.getNorthWest(), 0), se = map.project(bounds.getSouthEast(), 0);
    const bw = Math.abs(se.x - nw.x), bh = Math.abs(se.y - nw.y);
    /* zoomSnap is 0.1: snap down so the border never exceeds the padded area */
    const zoom = Math.floor(Math.log2(Math.min(aw / bw, ah / bh)) * 10) / 10;
    const bc = map.project(bounds.getCenter(), zoom);
    const dx = (a.left + a.right) / 2 - window.innerWidth / 2;
    const dy = (a.top + a.bottom) / 2 - window.innerHeight / 2;
    return { zoom, center: map.unproject(L.point(bc.x - dx, bc.y - dy), zoom) };
  }
  window.fitKarnataka = function(force){
    const f = centredFit();
    const atOverview = !fitDone || (overviewZoom != null && map.getZoom() <= overviewZoom + 0.05);
    if (force === true || atOverview){
      /* Drop the zoom floor first: setMinZoom above the current zoom makes Leaflet
         animated-zoom around the old centre and swallow the setView centre, and a
         floor above f.zoom would clamp the fit zoom itself. */
      map.setMinZoom(0);
      map.setView(f.center, f.zoom, { animate: false });
      map.setMinZoom(f.zoom);
      overviewZoom = f.zoom; overviewCenter = f.center; fitDone = true;
    } else if (f.zoom <= map.getZoom()){
      /* keep the current view; only refresh how far out the person may zoom */
      map.setMinZoom(f.zoom);
    }
  };
  /* Header rolled up/down: re-centre only from the overview, never yank a
     zoomed-in or panned-away view, and never refit mid drag/pinch (the hide is
     gesture-triggered, so defer to moveend and re-check then). */
  function maybeRefitOverview(){
    if (!fitDone || overviewZoom == null || overviewCenter == null) return;
    if (map.getZoom() > overviewZoom + 0.05){ window.fitKarnataka(); return; } // zoomed in: refresh zoom-out floor only
    const p1 = map.latLngToContainerPoint(overviewCenter);
    const p2 = map.latLngToContainerPoint(map.getCenter());
    if (Math.hypot(p1.x - p2.x, p1.y - p2.y) > 48) return;
    window.fitKarnataka(true);
  }
  window.__onChromeToggle = function(){
    if (chromeGesture){ chromeRefitPending = true; return; }
    maybeRefitOverview();
  };
  map.on("moveend", () => {
    if (chromeRefitPending){ chromeRefitPending = false; setTimeout(maybeRefitOverview, 0); }
  });
  fitKarnataka(true);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rsT;
  window.addEventListener("resize", () => { clearTimeout(rsT); rsT = setTimeout(()=>window.fitKarnataka(), 150); });
  window.addEventListener("orientationchange", () => setTimeout(()=>window.fitKarnataka(), 300));
  /* rubber-band: snap back on release */
  map.on("dragend", () => {
    const c = map.getCenter();
    if (bounds.contains(c)) return;
    const atMin = map.getZoom() <= map.getMinZoom() + 0.05;
    if (atMin){
      window.fitKarnataka(true); // back to the centred overview, not the raw bounds centre
    } else {
      const target = map.getCenter();
      // clamp to bounds
      const cl = L.latLng(
        Math.max(bounds.getSouth(), Math.min(bounds.getNorth(), target.lat)),
        Math.max(bounds.getWest(), Math.min(bounds.getEast(), target.lng))
      );
      if (reducedMotion) map.setView(cl, map.getZoom(), { animate:false });
      else map.flyTo(cl, map.getZoom(), { duration:0.3 });
    }
  });
  map.on("zoomend", () => {
    if (map.getZoom() < map.getMinZoom()) map.setZoom(map.getMinZoom());
  });
  /* drifting cloud texture above fog, below markers */
  L.DomUtil.create("div", "fog-texture", map.getContainer());
}).catch(() => {});
$("btnMapReset").onclick = () => { if (window.fitKarnataka) window.fitKarnataka(true); else map.setView([15.0, 76.6], 7); };
$("btnZoomIn").onclick = () => map.zoomIn();
$("btnZoomOut").onclick = () => map.zoomOut();
function refreshMarker(n){ const l = byN[n]; if (l && markers[n]) markers[n].setIcon(pinIcon(l, n === selectedN)); }

/* layer switcher */
$("btnLayers").onclick = e => { e.stopPropagation(); const s = $("layerSheet");
  s.style.display = s.style.display === "block" ? "none" : "block"; };
document.addEventListener("click", e => { if (!e.target.closest(".layersheet") && !e.target.closest("#btnLayers")) $("layerSheet").style.display = "none"; });
$("layerSheet").querySelectorAll("button").forEach(b => b.onclick = () => {
  map.removeLayer(layers[curLayer]); curLayer = b.dataset.layer; map.addLayer(layers[curLayer]);
  $("layerSheet").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  $("layerSheet").style.display = "none";
});

/* ================= bottom sheet ================= */
let selectedN = null;
const sheet = $("sheet");
function setSnap(s){ sheet.dataset.snap = s; }
let releaseSheetTrap = null;
function openSheet(){ sheet.classList.add("open"); sheet.removeAttribute("aria-hidden"); setSnap("half"); document.body.classList.add("sheet-open"); releaseSheetTrap = trapFocus(sheet, closeSheet); }
function closeSheet(){ if (releaseSheetTrap){ releaseSheetTrap(); releaseSheetTrap = null; } sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); selectedN = null; document.body.classList.remove("sheet-open");
  if (location.hash.startsWith("#loc=")) history.replaceState(null,"",location.pathname+location.search);
  /* stay where you were zoomed: closing a location must not reset the map */
}
$("sheetClose").onclick = closeSheet;

/* drag handle: the sheet follows the finger 1:1 while dragging, then glides
   to the nearest snap point on release; tap (or Enter/Space) cycles snaps */
(()=>{ const h = $("sheetHandle"), body = $("sheetBody");
  const snaps = ["peek","half","full"];
  let y0=null, h0=0, dragged=false, peekH=0, maxH=0, vel=0, lastY=0, lastT=0, animating=false;
  const vhPx = f => Math.round(window.innerHeight*f);
  function measureFull(){
    const ps = sheet.dataset.snap, pb = body.style.display, pm = sheet.style.maxHeight, ph = sheet.style.height;
    sheet.dataset.snap = "full"; body.style.display = ""; sheet.style.maxHeight = "none"; sheet.style.height = "auto";
    const full = Math.min(sheet.offsetHeight, vhPx(.88));
    sheet.style.height = ph; sheet.style.maxHeight = pm; body.style.display = pb; sheet.dataset.snap = ps;
    return full;
  }
  function chromeH(){
    if (sheet.dataset.snap === "peek") return sheet.offsetHeight;
    return sheet.offsetHeight - body.offsetHeight;
  }
  function nearest(hh, v){
    const pts = [["peek",peekH],["half",vhPx(.52)],["full",maxH]];
    if (v < -0.4){ const i = pts.findIndex(p => hh <= p[1]+24); return pts[Math.min(2,(i<0?2:i)+1)][0]; }
    if (v >  0.4){ const i = pts.findIndex(p => hh <= p[1]+24); return pts[Math.max(0,(i<0?0:i)-1)][0]; }
    let best = pts[0][0], bd = 1e9;
    for (const [n,px] of pts){ const d = Math.abs(hh-px); if (d<bd){ bd=d; best=n; } }
    return best;
  }
  function finishDrag(target){
    const fromH = sheet.offsetHeight;
    sheet.dataset.snap = target;
    body.style.display = "";
    const toH = sheet.offsetHeight;
    if (REDUCED || Math.abs(toH-fromH) < 2){
      sheet.style.height = ""; sheet.style.transition = ""; setSnap(target); animating = false; return;
    }
    sheet.style.height = fromH+"px";
    void sheet.offsetHeight;
    animating = true;
    sheet.style.transition = "height .28s cubic-bezier(.32,.72,.35,1)";
    sheet.style.height = toH+"px";
    const done = e =>{ if(e && e.propertyName && e.propertyName!=="height") return;
      if(!animating) return; animating=false;
      sheet.style.height=""; sheet.style.transition=""; setSnap(target); };
    sheet.addEventListener("transitionend", done, { once:true });
    setTimeout(()=>done(null), 350);
  }
  h.addEventListener("pointerdown", e=>{
    if (!sheet.classList.contains("open")) return;
    y0 = e.clientY; lastY = e.clientY; lastT = performance.now();
    h0 = sheet.offsetHeight; dragged = false; vel = 0;
    animating = false; sheet.style.transition = "";
    peekH = chromeH(); maxH = measureFull();
    sheet.style.transition = "none"; sheet.style.height = h0+"px";
    try{ h.setPointerCapture(e.pointerId); }catch(err){}
  });
  h.addEventListener("pointermove", e=>{
    if (y0===null || !sheet.classList.contains("open")) return;
    const dy = e.clientY - y0;
    if (Math.abs(dy) > 6) dragged = true;
    const now = performance.now(), dt = Math.max(1, now-lastT);
    vel = 0.7*vel + 0.3*((e.clientY-lastY)/dt); lastY = e.clientY; lastT = now;
    const nh = Math.min(maxH, Math.max(peekH, h0 - dy));
    sheet.style.height = nh+"px";
    body.style.display = nh > peekH+10 ? "" : "none";
  });
  const endDrag = ()=>{
    if (y0===null) return; y0=null;
    if (!dragged){ sheet.style.height=""; sheet.style.transition=""; body.style.display=""; return; }
    finishDrag(nearest(sheet.offsetHeight, vel));
  };
  h.addEventListener("pointerup", endDrag);
  h.addEventListener("pointercancel", endDrag);
  h.addEventListener("click", ()=>{ if (dragged){ dragged=false; return; }
    const i = snaps.indexOf(sheet.dataset.snap); setSnap(snaps[(i+1)%3]); });
  h.addEventListener("keydown", e=>{ if (e.key==="Enter"||e.key===" "){ e.preventDefault();
    const i = snaps.indexOf(sheet.dataset.snap); setSnap(snaps[(i+1)%3]); } });
})();

/* stamp reference thumbnails: WebP first (32% smaller), JPG fallback for old browsers */
function stampThumb(file, alt){
  const webp = file.replace(/\.jpe?g$/i, ".webp");
  return '<picture><source srcset="assets/stamps/'+esc(webp)+'" type="image/webp">' +
    '<img class="stamp-thumb" src="assets/stamps/'+esc(file)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async" width="56"></picture>';
}
function openLocation(n, opts){
  opts = opts || {};
  const l = byN[n]; if (!l) return;
  if (selectedN && markers[selectedN]) refreshMarker(selectedN);
  selectedN = n;
  refreshMarker(n);
  $("shNo").textContent = t("sheet.no", { n: l.n });
  $("shName").textContent = fullName(l);
  $("shMeta").textContent = (l.pin + " · " + l.district).toUpperCase() + (l.kn_name ? " · " + l.kn_name : "");
  renderSheetBody(l);
  openSheet();
  if (opts.pan !== false){
    /* on phones the half-open sheet covers the lower half of the map: aim the pin at the visible part above it */
    const z = Math.max(map.getZoom(), 12);
    let target = L.latLng(l.lat, l.lng);
    if (window.innerWidth < 900){
      /* centre the pin in the strip between the header card and the top of the sheet */
      const H = window.innerHeight;
      const hc = document.querySelector(".hcard");
      const topEdge = (exploreViewEl && !exploreViewEl.classList.contains("chrome-hidden") && hc) ? hc.getBoundingClientRect().bottom : 0;
      const sheetTop = sheet.offsetTop || H * 0.5;
      const visibleCentre = (topEdge + sheetTop) / 2;
      target = map.unproject(map.project(target, z).add([0, H / 2 - visibleCentre]), z);
    }
    map.flyTo(target, z, { duration:.6 });
  }
  if (location.hash !== "#loc="+n) history.replaceState(null,"","#loc="+n);
}
function renderSheetBody(l){
  const st = statusOf(l.n);
  const badge = $("shBadge");
  badge.className = "badge " + st;
  badge.textContent = st === "visited" ? t("sheet.status_visited") : t("sheet.status_" + st);
  const old = sheet.querySelector(".stamp-pop"); if (old) old.remove();
  let ppc = "";
  if (l.ppc) ppc = '<div class="kv"><span class="k">CANCELLATION</span><span class="v">'+esc(l.ppc.motif)+'<span class="sub">Introduced '+esc(l.ppc.introduced)+'</span></span></div>';
  const bestStamp = l.bestStamp ? '<div class="kv"><span class="k">'+esc(t("sheet.best_stamp"))+'</span>'+(l.stampImg ? stampThumb(l.stampImg, l.bestStamp) : '')+'<span class="v">'+esc(l.bestStamp)+'<span class="sub">'+esc(t("sheet.best_stamp_sub"))+'</span></span></div>' : '';
  const communityStamp = l.communityStamp ? '<div class="kv community"><span class="k">'+esc(t("sheet.community_stamp"))+'</span>'+(l.communityStampImg ? stampThumb(l.communityStampImg, l.communityStamp) : '')+'<span class="v">'+esc(l.communityStamp)+'</span></div>' : '';
  const office = (l.office_type && t("officetype." + l.office_type) !== "officetype." + l.office_type)
    ? t("officetype." + l.office_type) : (l.office_type_full ? esc(l.office_type_full) : t("sheet.office_unknown"));
  const vline = l.verified === "approx"
    ? '<div class="hintline">'+t("sheet.approx")+'</div>'
    : '<div class="hintline ok">'+t("sheet.confirmed")+'</div>';
  $("sheetBody").innerHTML =
    '<div class="stampcard" id="stampCard">'+
      '<div class="kv"><span class="k">OFFICE</span><span class="v">'+office+'</span></div>'+
      '<div class="kv"><span class="k">DISTRICT</span><span class="v">'+esc(l.district)+'</span></div>'+
      '<div class="kv"><span class="k">REGION</span><span class="v">'+esc(l.region)+'</span></div>'+
      '<div class="kv"><span class="k">SETTING</span><span class="v">'+esc(t('landscape.'+l.landscape) !== 'landscape.'+l.landscape ? t('landscape.'+l.landscape) : (l.landscape||''))+'</span></div>'+
      ppc + bestStamp + communityStamp +
      (l.fact ? '<div class="factblock"><span class="factk">DID YOU KNOW</span><span class="factv">'+esc(l.fact)+'</span></div>' : '')+
      (l.nearby && l.nearby.length ? '<div class="kv"><span class="k">NEARBY</span><span class="v" style="font-weight:400">'+l.nearby.map(esc).join(' · ')+'</span></div>' : '')+
      
      vline +
      '<div class="photosec" id="photoSec"></div>'+
      '<div class="actionrow">'+
        '<a class="btn ghost" style="flex:1;text-decoration:none;text-align:center" target="_blank" rel="noopener" href="'+gmapsPhotos(l)+'">'+t("sheet.photos_btn")+'</a>'+
        '<button class="btn ghost" id="btnPlanned" style="flex:1">'+(st==="planned"?t("sheet.planned"):t("sheet.plan"))+'</button>'+
      '</div>'+
      '<div class="linkrow">'+
        '<a target="_blank" rel="noopener" href="'+gmapsDir(l.lat,l.lng)+'">'+t("sheet.directions_pin")+'</a>'+
        '<a href="'+reportLink(l)+'">'+t("sheet.report")+'</a>'+
      '</div>'+
    '</div>';
  document.querySelectorAll("#sheetBody .stamp-thumb").forEach(th => th.addEventListener("error", () => th.remove()));
  $("sheetFoot").innerHTML =
    '<a class="btn primary" style="text-decoration:none;text-align:center" target="_blank" rel="noopener" href="'+gmapsSearch(l)+'">'+t("sheet.directions")+'</a>'+
    (st === "visited"
      ? '<button class="btn ghost" id="btnVisited">'+t("sheet.unmark_visited")+'</button>'
      : '<button class="btn ghost" id="btnVisited">'+t("sheet.mark_visited")+'</button>');
  $("btnVisited").onclick = () => toggleVisited(l.n);
  $("btnPlanned").onclick = () => togglePlanned(l.n);
  renderPhotoSection(l);
}
function retryBtn(fn){
  const b = document.createElement("button"); b.type = "button"; b.className = "btn ghost"; b.style.marginTop = "10px";
  b.textContent = t("rivals.retry"); b.onclick = fn; return b;
}
function pulseRing(){
  const pc = $("progChip"); if (!pc || REDUCED) return;
  pc.classList.remove("pulse"); void pc.offsetWidth; pc.classList.add("pulse");
}
function stampPop(){
  pulseRing(); buzz(14);
  const c = $("stampCard"); if (!c) return;
  const d = document.createElement("div"); d.className = "stamp-pop"; d.textContent = "VISITED";
  c.appendChild(d); setTimeout(()=>d.remove(), 1400);
}

/* ================= Delight pass: confetti + animated counters + typewriter + smooth scroll ================= */
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let confettiFx = null;
function stampBurst(big, extra){
  if (typeof confetti === "undefined" || typeof confetti.create !== "function") return;
  try {
    /* dedicated instance without the OffscreenCanvas worker path (CSP: script-src 'self' forbids blob workers) */
    if (!confettiFx) confettiFx = confetti.create(null, { resize: true });
    confettiFx(Object.assign({ particleCount: big ? 150 : 45, spread: big ? 110 : 70, origin: { y: 0.6 },
      disableForReducedMotion: true,
      colors: ["#A91F26", "#2B6A46", "#C9A227", "#F3EBD8"] }, extra || {}));
  } catch(e){}
}
let lastRingCount = -1;
function renderRingCount(c){
  const set = n => { $("ringNum").textContent = n; $("progChipTxt").innerHTML = "<b>" + n + "</b><small>/100</small>"; $("exploredNum").textContent = n; const pc = $("progChip"); if (pc) pc.setAttribute("aria-label", t("passport.progress_aria", { n }));
    const rf = $("progRingFg"); if (rf) rf.style.strokeDashoffset = (113.1 * (1 - n/100)).toFixed(1); };
  if (REDUCED || typeof gsap === "undefined" || lastRingCount < 0){ set(c); }
  else if (lastRingCount !== c){
    const o = { v: lastRingCount };
    gsap.to(o, { v: c, duration: 0.6, ease: "power2.out", overwrite: "auto",
      onUpdate(){ set(Math.round(o.v)); } });
  }
  lastRingCount = c;
}
let heroTimer = null, heroIdx = 0;
const HERO_STRINGS = ["100 post offices. One passport.", "Collect them all, one stamp at a time.", "Your Karnataka quest starts here."];
function startHeroType(){
  const el = $("heroType");
  if (!el) return;
  stopHeroType();
  heroIdx = 0;
  el.textContent = HERO_STRINGS[0];
  el.style.transition = "opacity .45s ease";
  el.style.opacity = "1";
  if (REDUCED) return;
  heroTimer = setInterval(() => {
    el.style.opacity = "0";
    setTimeout(() => { heroIdx = (heroIdx + 1) % HERO_STRINGS.length; el.textContent = HERO_STRINGS[heroIdx]; el.style.opacity = "1"; }, 460);
  }, 3400);
}
function stopHeroType(){ if (heroTimer){ clearInterval(heroTimer); heroTimer = null; } }

/* ================= functional splash (brand moment during real init only) ================= */
let splashEl = document.getElementById("splash");
let splashDone = false, splashFinished = false;
let splashWinLoaded = false, splashMapLoaded = false, splashCapped = false;
function splashSet(p){
  const f = splashEl && splashEl.querySelector(".sp-fill");
  if (f) f.style.strokeDashoffset = String(100 - Math.max(0, Math.min(1, p)) * 100);
}
/* first-run tutorial + deep link wait until the splash is gone */
function splashFinish(){
  if (splashFinished) return; splashFinished = true;
  if (!state.firstRun){ $("firstrun").classList.add("show"); document.addEventListener("keydown", trapTabKey); const nb = $("btnTNext"); if (nb) nb.focus(); if (typeof startHeroType === "function") startHeroType(); }
  setTimeout(handleHash, 400);
}
function splashExit(){
  if (splashDone) return; splashDone = true;
  try { sessionStorage.setItem("sq_splash", "1"); } catch(e){}
  const done = () => { if (splashEl){ splashEl.remove(); splashEl = null; } splashFinish(); };
  if (!splashEl){ splashFinish(); return; }
  const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - BOOT_T0;
  if (elapsed < 400 || REDUCED || typeof gsap === "undefined"){ done(); return; }
  try {
    gsap.to(splashEl, { opacity: 0, duration: 0.38, ease: "power2.in" });
    gsap.to(splashEl.querySelector(".sp-inner"), { scale: 1.07, opacity: 0, duration: 0.45, ease: "back.in(1.3)", onComplete: done });
  } catch(e){ done(); }
}
function splashMaybeExit(){
  if (splashDone) return;
  if ((splashWinLoaded && splashMapLoaded) || splashCapped) splashExit();
}
function initSplash(){
  if (!splashEl){ splashDone = true; splashFinish(); return; }
  let seen = false;
  try { seen = !!sessionStorage.getItem("sq_splash"); } catch(e){}
  if (seen){ splashEl.remove(); splashEl = null; splashDone = true; splashFinish(); return; }
  splashSet(0.12);
  if (document.fonts && document.fonts.ready){
    document.fonts.ready.then(() => { if (!splashDone) splashSet(0.7); }).catch(()=>{});
  }
  try {
    if (map && map._loaded){ splashMapLoaded = true; splashSet(0.85); }
    else if (map){ map.on("load", () => { splashMapLoaded = true; splashSet(0.9); splashMaybeExit(); }); }
    else { splashMapLoaded = true; }
  } catch(e){ splashMapLoaded = true; }
  window.addEventListener("load", () => { splashWinLoaded = true; splashSet(1); splashMaybeExit(); });
  /* hard cap: never trap the user behind the splash */
  setTimeout(() => { splashCapped = true; splashSet(1); splashMaybeExit(); }, 1500);
}

/* ================= passport tile FLIP expand ================= */
try { if (typeof gsap === "function" && typeof Flip !== "undefined") gsap.registerPlugin(Flip); } catch(e){}
let expandedN = null;
const flipOK = () => !REDUCED && typeof gsap === "function" && typeof Flip !== "undefined";
function tileDetailHTML(l){
  const st = statusOf(l.n);
  const stTxt = st === "visited" ? t("sheet.status_visited") : t("sheet.status_" + st);
  const vd = state.visited[l.n];
  let when = "";
  if (vd){ const d = parseYMD(vd); if (d) when = d.toLocaleDateString(state.lang === "kn" ? "kn-IN" : "en-IN", { day:"numeric", month:"short", year:"numeric" }); }
  const hasPh = !!tilePhotoURLs[l.n];
  return '<div class="td-head"><span class="td-no">'+l.n+'</span>'+
    '<div class="td-titles"><b>'+esc(dispName(l))+'</b><span>'+esc(tDistrict(l.district))+' · '+esc(l.pin)+'</span>'+
      (when ? '<span class="td-when">'+esc(t("tile.stamped_on", { d: when }))+'</span>' : '')+'</div>'+
    '<span class="badge '+st+'">'+esc(stTxt)+'</span></div>'+
    '<button type="button" class="td-photo" data-ph aria-label="'+esc(t("tile.view_photo"))+'"><span class="td-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg> '+esc(t("tile.view_photo"))+'</span></button>'+
    (l.fact ? '<p class="td-fact">'+esc(l.fact)+'</p>' : '')+
    '<button type="button" class="btn ghost td-photobtn" data-act="photo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span data-pl>'+esc(t(hasPh ? "sheet.change_photo" : "sheet.add_photo"))+'</span></button>'+
    '<div class="actionrow td-actions">'+
      '<a class="btn ghost" style="flex:1;text-decoration:none;text-align:center" target="_blank" rel="noopener" href="'+gmapsSearch(l)+'">'+t("sheet.directions")+'</a>'+
      '<button class="btn primary" style="flex:1" data-act="open">'+t("tile.view_map")+'</button>'+
    '</div>';
}
function fillDetailPhoto(tile, n){
  const box = tile.querySelector("[data-ph]"); if (!box) return;
  const show = url => { box.style.backgroundImage = 'url("'+url+'")'; box.classList.add("has"); };
  /* full-size image for the detail card (the 3:4 grid thumbnail looked blurry stretched wide) */
  photoGet(n).then(rec => {
    if (!rec || !document.body.contains(tile) || !tile.classList.contains("expanded")) return;
    const blob = rec.full || rec.thumb; if (!blob) return;
    if (tileDetailURL) URL.revokeObjectURL(tileDetailURL);
    tileDetailURL = URL.createObjectURL(blob);
    tile.classList.add("hasphoto");
    show(tileDetailURL);
    const pl = tile.querySelector("[data-pl]"); if (pl) pl.textContent = t("sheet.change_photo");
  }).catch(()=>{});
}
let tileDetailURL = null;
function expandTile(tile){
  const n = +tile.dataset.n, l = byN[n];
  if (!l) return;
  if (expandedN === n){ collapseTile(); return; }
  if (expandedN !== null) collapseTile(true);
  expandedN = n;
  let det = tile.querySelector(".tdetail");
  if (!det){ det = document.createElement("div"); det.className = "tdetail"; tile.appendChild(det); }
  det.innerHTML = tileDetailHTML(l);
  const openBtn = det.querySelector('[data-act="open"]');
  if (openBtn) openBtn.onclick = e => { e.stopPropagation(); collapseTile(true); switchTab("explore"); openLocation(n); };
  const phBtn = det.querySelector('[data-act="photo"]');
  if (phBtn) phBtn.onclick = e => { e.stopPropagation(); openPhotoPicker(n); };
  const phBox = det.querySelector("[data-ph]");
  if (phBox) phBox.onclick = e => { e.stopPropagation(); if (phBox.classList.contains("has")) openPhotoViewer(n); };
  fillDetailPhoto(tile, n);
  const doExpand = () => {
    tile.classList.add("expanded");
    tile.setAttribute("aria-expanded", "true");
  };
  if (flipOK()){
    const st = Flip.getState(".tile");
    doExpand();
    Flip.from(st, { duration: 0.55, ease: "power3.inOut", absolute: true,
      onComplete(){ try { tile.scrollIntoView({ block: "nearest" }); } catch(e){} } });
  } else { doExpand(); }
}
function collapseTile(instant){
  const tile = document.querySelector(".tile.expanded");
  if (!tile){ expandedN = null; return; }
  expandedN = null;
  tile.setAttribute("aria-expanded", "false");
  const shrink = () => {
    tile.classList.remove("expanded");
    const d = tile.querySelector(".tdetail"); if (d) d.innerHTML = "";
    if (tileDetailURL){ URL.revokeObjectURL(tileDetailURL); tileDetailURL = null; }
  };
  if (instant || !flipOK()){ shrink(); return; }
  const st = Flip.getState(".tile");
  shrink();
  Flip.from(st, { duration: 0.45, ease: "power3.inOut", absolute: true });
}
function toggleTileExpand(tile){ if (tile.classList.contains("expanded")) collapseTile(); else expandTile(tile); }
/* tap-away + Escape collapse the open tile */
document.addEventListener("click", e => {
  if (expandedN === null) return;
  if (e.target.closest && e.target.closest(".tile")) return; /* tile taps handled by toggleTileExpand */
  collapseTile();
}, true);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && expandedN !== null) collapseTile();
});
function toggleVisited(n){
  const was = !!state.visited[n];
  const prevDate = state.visited[n];
  if (was) delete state.visited[n];
  else { state.visited[n] = todayYMD(); delete state.planned[n]; }
  save(); refreshMarker(n); renderSheetBody(byN[n]); renderProgress(); renderGrid();
  if (typeof rivalBoardInvalidate === "function") rivalBoardInvalidate();
  if (typeof rivalSync === "function") rivalSync();
  if (!was){
    stampPop(); stampBurst(false); checkMilestones(); toast(t("toast.stamped", { n: visitedCount() }));
    try {
      const tile = document.querySelector('.tile[data-n="'+n+'"]');
      if (tile && !REDUCED){ tile.classList.add("slam"); setTimeout(() => tile.classList.remove("slam"), 600); }
    } catch(e){}
    buzz(25);
  }
  else toast(t("toast.removed"), () => {
    /* one tap on "Mark unvisited" used to delete the stamp AND its date with no way back */
    state.visited[n] = prevDate;
    save(); refreshMarker(n); if (selectedN === n) renderSheetBody(byN[n]); renderProgress(); renderGrid();
    rivalSync();
  });
}
function togglePlanned(n){
  if (state.visited[n]){ toast(t("toast.already")); return; }
  if (state.planned[n]) delete state.planned[n]; else state.planned[n] = true;
  save(); refreshMarker(n); renderSheetBody(byN[n]); renderGrid();
  toast(state.planned[n] ? t("toast.postbox_add") : t("toast.postbox_remove"));
}
function closeMsModal(){ const m = $("msModal"); if (m) m.style.display = "none"; }
function showMilestoneTakeover(m){
  const modal = $("msModal"); if (!modal) return;
  $("msNum").textContent = m;
  $("msTitle").textContent = t("milestone.title_" + m);
  const sub = { 25: t("toast.milestone",{m:25}), 50: t("toast.milestone",{m:50}), 75: t("toast.milestone",{m:75}), 100: t("toast.milestone_100") };
  $("msSub").textContent = sub[m] || "";
  modal.style.display = "block";
  if (!REDUCED && typeof confetti !== "undefined"){
    setTimeout(() => stampBurst(true, { particleCount: 120, spread: 100, origin: { y: 0.4 } }), 300);
  }
  buzz(40);
}
$("msClose") && $("msClose").addEventListener("click", () => { $("msModal").style.display = "none"; });
$("msShare") && $("msShare").addEventListener("click", () => {
  $("msModal").style.display = "none";
  if (typeof openShareCard === "function") openShareCard();
});
function backupNudge(c){
  try {
    if (c < 5 || c % 10 !== 0 || localStorage.getItem("sq_backup_nudge") === String(c)) return;
    localStorage.setItem("sq_backup_nudge", String(c));
    setTimeout(() => toastAction(t("backup.nudge", { n: c }), t("backup.now"), () => { const b = $("btnExport"); if (b) b.click(); }), 3500);
  } catch(e){}
}
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; });
function installNudge(c){
  try {
    if (c < 3 || !deferredInstall || localStorage.getItem("sq_install_nudge")) return;
    localStorage.setItem("sq_install_nudge", "1");
    setTimeout(() => toastAction(t("install.nudge"), t("install.btn"), () => { const d = deferredInstall; deferredInstall = null; if (d){ d.prompt(); } }), 6000);
  } catch(e){}
}
function checkMilestones(){
  const c = visitedCount();
  backupNudge(c); installNudge(c);
  [25,50,75,100].forEach(m => {
    if (c >= m && !state.milestones.includes(m)){ state.milestones.push(m); save();
      showMilestoneTakeover(m);
      if (m === 100){
        stampBurst(true);
        setTimeout(() => stampBurst(true), 400);
        setTimeout(() => stampBurst(true, { particleCount: 90, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } }), 800);
        setTimeout(() => stampBurst(true, { particleCount: 90, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } }), 1200);
      } else stampBurst(true);
      toast(m === 100 ? t("toast.milestone_100") : t("toast.milestone", { m })); }
  });
}

/* ================= Stamp photos (Part 6/7) ================= */
const PHOTO_CAP = 25 * 1024 * 1024; // 25MB
let photoTargetN = null;

/* toast() / toastAction() live with the toast queue near the top of this file */

/* IndexedDB: photos live on-device only, never in JSON backup */
let photoDBp = null;
function photoDB(){
  /* one shared connection: the Passport grid fires a photo read per visible tile and the old code
     opened (and never closed) a fresh connection for every one of them */
  if (photoDBp) return photoDBp;
  photoDBp = new Promise((res, rej) => {
    let r;
    try { r = indexedDB.open("stampquest_photos", 1); } catch(e){ photoDBp = null; rej(e); return; }
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains("photos")) r.result.createObjectStore("photos", { keyPath:"n" }); };
    r.onsuccess = () => {
      const db = r.result;
      db.onversionchange = () => { try { db.close(); } catch(e){} photoDBp = null; };
      db.onclose = () => { photoDBp = null; };
      res(db);
    };
    r.onerror = () => { photoDBp = null; rej(r.error); };
    r.onblocked = () => { photoDBp = null; rej(new Error("blocked")); };
  });
  return photoDBp;
}
async function photoKeys(){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const rq = db.transaction("photos", "readonly").objectStore("photos").getAllKeys();
    rq.onsuccess = () => res(rq.result || []);
    rq.onerror = () => rej(rq.error);
  });
}
async function photoGet(n){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("photos", "readonly");
    const q = tx.objectStore("photos").get(n);
    q.onsuccess = () => res(q.result || null);
    q.onerror = () => rej(q.error);
  });
}
async function photoPut(rec){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("photos", "readwrite");
    tx.objectStore("photos").put(rec);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
async function photoDel(n){
  const db = await photoDB();
  return new Promise((res, rej) => {    const tx = db.transaction("photos", "readwrite");
    tx.objectStore("photos").delete(n);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
async function photoTotalBytes(){
  const db = await photoDB();
  return new Promise((res, rej) => {
    let total = 0;
    const tx = db.transaction("photos", "readonly");
    const cur = tx.objectStore("photos").openCursor();
    cur.onsuccess = () => {
      const c = cur.result;
      if (c){ total += (c.value.full?.size||0) + (c.value.thumb?.size||0); c.continue(); }
      else res(total);
    };
    cur.onerror = () => rej(cur.error);
  });
}
async function photoCountAll(){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("photos", "readonly");
    const rq = tx.objectStore("photos").count();
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => rej(rq.error);
  });
}
async function photoClearAll(){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("photos", "readwrite");    tx.objectStore("photos").clear();
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
async function photoHas(n){ return !!(await photoGet(n)); }
async function photoGetAll(){
  const db = await photoDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("photos", "readonly");
    const rq = tx.objectStore("photos").getAll();
    rq.onsuccess = () => res(rq.result || []);
    rq.onerror = () => rej(rq.error);
  });
}

/* Resize + JPEG + EXIF strip (canvas redraw drops EXIF) */
function resizeBlob(file, maxPx, quality){
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const s = Math.min(1, maxPx / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => b ? res(b) : rej(new Error("encode")), "image/jpeg", quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("decode")); };
    img.src = url;
  });
}

let photoSheetPushed = false;
let photoPopHandled = false; /* the next popstate belongs to the photo sheet alone */
/* removes the sheet DOM only; keeps the history entry so one sheet can replace another.
   (Closing then re-opening used to queue history.back() and then pushState(), and the late back()
   popped the NEW sheet, so "Change photo" opened and vanished at once.) */
function removePhotoSheetDom(){
  const d = document.getElementById("photoChoice");
  if (d) d.remove();
  const b = document.getElementById("photoBackdrop");
  if (b) b.remove();
  document.removeEventListener("keydown", photoEscHandler);
}
function closePhotoPicker(){
  removePhotoSheetDom();
  if (photoSheetPushed){
    photoSheetPushed = false;
    photoPopHandled = true; /* this pop is ours: the main handler must stand down */
    try { history.back(); } catch(e){}
  }
}
function pushPhotoSheet(){
  if (photoSheetPushed) return;
  photoSheetPushed = true;
  try { history.pushState({ photosheet: 1 }, "", location.pathname + location.search); } catch(e){}
}
/* tile photo long-press actions */
function openTilePhotoActions(n){
  removePhotoSheetDom();
  const b = document.createElement("div");
  b.id = "photoBackdrop";
  b.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:955";
  b.onclick = closePhotoPicker;
  document.body.appendChild(b);
  const d = document.createElement("div");
  d.id = "photoChoice"; d.className = "photosheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", t("sheet.photo_options"));
  const l = byN[n];
  d.innerHTML = '<div style="text-align:center;padding:8px 0 4px;font-weight:600;color:var(--ink)">'+(l ? l.n + '. ' + esc(l.name) : '')+'</div>'+
    '<button id="tpChange">'+t("sheet.change_photo")+'</button><button id="tpRemove" style="color:var(--error)">'+t("sheet.remove_photo")+'</button><button id="tpPin">'+((state.pinned||[]).indexOf(n) >= 0 ? t("pin.unpin") : t("pin.pin"))+'</button><button id="tpCancel" class="cancel">'+t("sheet.cancel")+'</button>';
  document.body.appendChild(d);
  requestAnimationFrame(() => d.classList.add("open"));
  $("tpChange").onclick = () => { openPhotoPicker(n); };
  $("tpRemove").onclick = () => { closePhotoPicker(); removePhoto(n); };
  $("tpPin").onclick = () => { closePhotoPicker(); togglePin(n); };
  $("tpCancel").onclick = closePhotoPicker;
  document.addEventListener("keydown", photoEscHandler);
  pushPhotoSheet();
}
function photoEscHandler(e){ if (e.key === "Escape") closePhotoPicker(); }
function openPhotoPicker(n){
  photoTargetN = n;
  removePhotoSheetDom();
  const b = document.createElement("div");
  b.id = "photoBackdrop";
  b.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:955";
  b.onclick = closePhotoPicker;
  document.body.appendChild(b);
  const d = document.createElement("div");
  d.id = "photoChoice"; d.className = "photosheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", t("sheet.add_photo"));
  d.innerHTML = '<button id="pcCam">'+t("sheet.take_photo")+'</button><button id="pcGal">'+t("sheet.choose_gallery")+'</button><button id="pcCancel" class="cancel">'+t("sheet.cancel")+'</button>';
  document.body.appendChild(d);
  requestAnimationFrame(() => d.classList.add("open"));
  $("pcCam").onclick = () => { closePhotoPicker(); $("photoCam").click(); };
  $("pcGal").onclick = () => { closePhotoPicker(); $("photoGal").click(); };
  $("pcCancel").onclick = closePhotoPicker;
  document.addEventListener("keydown", photoEscHandler);
  // close on browser back
  pushPhotoSheet();
}
window.addEventListener("popstate", (e) => {
  if (document.getElementById("photoChoice")) {
    photoSheetPushed = false; // already popped, don't go back again
    photoPopHandled = true; // main handler: this pop only closed the photo sheet
    closePhotoPicker();
  }
});
$("photoCam").addEventListener("change", e => { if (e.target.files[0]) handlePhotoFile(photoTargetN, e.target.files[0]); e.target.value = ""; });
$("photoGal").addEventListener("change", e => { if (e.target.files[0]) handlePhotoFile(photoTargetN, e.target.files[0]); e.target.value = ""; });

async function handlePhotoFile(n, file){
  if (!n || !file) return;
  /* some Android camera apps hand over a file with an empty type: trust the extension/decoder, not the type alone */
  if (file.type && !file.type.startsWith("image/")){ toast(t("toast.unreadable")); return; }
  toast(t("toast.processing"));
  try {
    const full = await resizeBlob(file, 1000, 0.8);
    const thumb = await resizeBlob(file, 300, 0.75);
    const used = await photoTotalBytes();
    const old = await photoGet(n);
    const oldSize = old ? ((old.full ? old.full.size : 0) + (old.thumb ? old.thumb.size : 0)) : 0;
    if (used - oldSize + full.size + thumb.size > PHOTO_CAP){
      toast(t("toast.full"));
      return;
    }
    const wasVisited = !!state.visited[n];
    const wasPlanned = !!state.planned[n];
    const prevDate = state.visited[n];
    await photoPut({ n, full, thumb, addedAt: Date.now() });
    // clear shared flag so a replaced photo re-uploads on next sync
    try { const sh = JSON.parse(localStorage.getItem("sq_shared_photos") || "{}"); delete sh[n]; localStorage.setItem("sq_shared_photos", JSON.stringify(sh)); } catch(e){}
    // auto-mark visited; planned -> visited. An already-visited office KEEPS its original visit date:
    // overwriting it with today moved old stamps into "This week", reset streaks and restarted the
    // 5-day clock after 100/100.
    if (!wasVisited) state.visited[n] = todayYMD();
    delete state.planned[n];
    save();
    refreshMarker(n); renderSheetBody(byN[n]); renderProgress(); renderGrid(); renderDistricts();
    if (!wasVisited){ stampPop(); checkMilestones(); }
    rivalSync(); /* progress (and the photo, only if Share is on) goes up for joined + uploaded users */
    toastAction(t("toast.marked"), t("action.undo"), async () => {
      if (old) await photoPut(old); else { await photoDel(n); if (typeof rivalRemovePhotos === "function") rivalRemovePhotos([n]); }
      if (!wasVisited) delete state.visited[n];
      else state.visited[n] = prevDate;
      if (wasPlanned) state.planned[n] = true;
      save();
      refreshMarker(n); renderSheetBody(byN[n]); renderProgress(); renderGrid(); renderDistricts();
      rivalSync();
      toast(old ? t("toast.restored") : t("toast.removed_undone"));
    });
  } catch(err){
    toast(t("toast.unreadable"));
  }
}

async function removePhoto(n){
  if (!confirm(t("confirm.remove_photo"))) return;
  await photoDel(n);
  if (typeof rivalRemovePhotos === "function") rivalRemovePhotos([n]);
  save(); renderSheetBody(byN[n]); renderGrid(); renderPhotoMeter();
  toast(t("toast.photo_removed"));
}

async function renderPhotoSection(l){
  const el = document.getElementById("photoSec");
  if (!el) return;
  const rec = await photoGet(l.n);
  /* the sheet rebuilds #photoSec on every render, so while the photo was
     loading this section may have been replaced or removed. Writing into the
     detached node and wiring buttons by global id threw "Cannot set
     properties of null (setting 'onclick')" when marking in quick succession.
     The newer render runs its own renderPhotoSection, so just bail. */
  if (!el.isConnected || document.getElementById("photoSec") !== el) return;
  if (rec){
    const url = URL.createObjectURL(rec.thumb);
    el.innerHTML = '<img class="thumb" alt="'+esc(t("rivalsheet.photo_alt"))+'" style="cursor:zoom-in">'+
      '<div class="prow"><button class="btn ghost" id="btnPhotoRm">'+t("sheet.remove_photo")+'</button></div>';
    const img = el.querySelector(".thumb");
    if (img){ img.src = url; img.onclick = () => openPhotoViewer(l.n); }
    const rm = el.querySelector("#btnPhotoRm");
    if (rm) rm.onclick = () => removePhoto(l.n);
  } else {
    el.innerHTML = '<button class="btn primary" id="btnPhotoAdd" style="width:100%">'+t("sheet.add_photo")+'</button>'+
      '<div class="note" style="margin-top:6px">'+t("sheet.photo_note")+'</div>';
    const add = el.querySelector("#btnPhotoAdd");
    if (add) add.onclick = () => openPhotoPicker(l.n);
  }
}
/* fullscreen photo viewer with swipe */
let pvList = [], pvIdx = 0, pvUrl = null;
async function openPhotoViewer(n){
  pvList = [];
  try { const have = new Set(await photoKeys()); LOCATIONS.forEach(l => { if (have.has(l.n)) pvList.push(l.n); }); }
  catch(e){ if (await photoHas(n)) pvList.push(n); }
  if (!pvList.length) return;
  pvIdx = Math.max(0, pvList.indexOf(n));
  const v = document.createElement("div");
  v.id = "photoViewer";
  v.innerHTML = '<div class="pv-top"><span id="pvCap"></span><button id="pvClose" aria-label="Close">✕</button></div>'+
    '<img id="pvImg" alt="Stamp photo"><div class="pv-nav"><button id="pvPrev" aria-label="Previous">‹</button><button id="pvNext" aria-label="Next">›</button></div>';
  document.body.appendChild(v);
  requestAnimationFrame(() => v.classList.add("open"));
  $("pvClose").onclick = closePhotoViewer;
  $("pvPrev").onclick = (e) => { e.stopPropagation(); pvShow(pvIdx - 1); };
  $("pvNext").onclick = (e) => { e.stopPropagation(); pvShow(pvIdx + 1); };
  v.onclick = (e) => { if (e.target === v) closePhotoViewer(); };
  initPinchZoom($("pvImg"));
  document.addEventListener("keydown", pvKey);
  pvReleaseTrap = trapFocus(v, closePhotoViewer);
  pvShow(pvIdx);
}
let pvReleaseTrap = null;
let pvResetZoom = null;
/* pinch-zoom + pan for the fullscreen photo viewer.
   Navigation is via the ‹ › buttons only (no swipe) so pinch gestures never flip photos. */
function initPinchZoom(img){
  let zScale = 1, zX = 0, zY = 0;
  const track = new Map();
  let pinchD0 = 0, pinchScale0 = 1, pinchCx0 = 0, pinchCy0 = 0;
  let downT = 0, downX = 0, downY = 0, lastX = 0, lastY = 0, moved = false;
  let lastTapT = 0, tapTimer = 0;
  const applyZ = () => { img.style.transform = "translate(" + zX + "px," + zY + "px) scale(" + zScale + ")"; };
  const resetZ = () => { zScale = 1; zX = 0; zY = 0; applyZ(); };
  pvResetZoom = resetZ;
  const clampPan = () => {
    const ox = Math.max(0, (img.offsetWidth * zScale - img.offsetWidth) / 2);
    const oy = Math.max(0, (img.offsetHeight * zScale - img.offsetHeight) / 2);
    zX = Math.min(ox, Math.max(-ox, zX));
    zY = Math.min(oy, Math.max(-oy, zY));
  };
  const doTap = () => {
    const now = Date.now();
    if (now - lastTapT < 300){
      if (tapTimer){ clearTimeout(tapTimer); tapTimer = 0; }
      lastTapT = 0;
      if (zScale > 1.2) resetZ();
      else { zScale = 2.5; zX = 0; zY = 0; applyZ(); }
    } else {
      lastTapT = now;
      tapTimer = setTimeout(() => { tapTimer = 0; closePhotoViewer(); }, 300);
    }
  };
  img.addEventListener("touchstart", e => {
    e.preventDefault();
    for (const t of e.changedTouches) track.set(t.identifier, { x: t.clientX, y: t.clientY });
    if (track.size === 1){
      const t = e.touches[0];
      downT = Date.now(); downX = lastX = t.clientX; downY = lastY = t.clientY; moved = false;
    } else if (track.size === 2){
      const p = [...track.values()];
      pinchD0 = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      pinchScale0 = zScale;
      pinchCx0 = (p[0].x + p[1].x) / 2; pinchCy0 = (p[0].y + p[1].y) / 2;
      moved = true;
    }
  }, { passive:false });
  img.addEventListener("touchmove", e => {
    e.preventDefault();
    for (const t of e.changedTouches) if (track.has(t.identifier)) track.set(t.identifier, { x: t.clientX, y: t.clientY });
    if (track.size === 2){
      const p = [...track.values()];
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      if (pinchD0 > 0 && d > 0){
        zScale = Math.min(4, Math.max(1, pinchScale0 * d / pinchD0));
        const cx = (p[0].x + p[1].x) / 2, cy = (p[0].y + p[1].y) / 2;
        zX += cx - pinchCx0; zY += cy - pinchCy0;
        pinchCx0 = cx; pinchCy0 = cy;
        clampPan(); applyZ();
      }
    } else if (track.size === 1 && zScale > 1){
      const t = e.touches[0];
      zX += t.clientX - lastX; zY += t.clientY - lastY;
      lastX = t.clientX; lastY = t.clientY;
      if (Math.hypot(t.clientX - downX, t.clientY - downY) > 10) moved = true;
      clampPan(); applyZ();
    }
  }, { passive:false });
  const endTouch = e => {
    for (const t of e.changedTouches) track.delete(t.identifier);
    if (track.size < 2) pinchD0 = 0;
    if (track.size === 0){
      const c = e.changedTouches[0];
      const dist = Math.hypot(c.clientX - downX, c.clientY - downY);
      if (!moved && Date.now() - downT < 400 && dist < 10) doTap();
      moved = false;
    } else if (track.size === 1){
      const p = [...track.values()][0];
      lastX = p.x; lastY = p.y;
    }
  };
  img.addEventListener("touchend", endTouch);
  img.addEventListener("touchcancel", endTouch);
}
function pvKey(e){
  if (!document.getElementById("photoViewer")) return;
  if (e.key === "Escape") closePhotoViewer();
  else if (e.key === "ArrowLeft") pvShow(pvIdx - 1);
  else if (e.key === "ArrowRight") pvShow(pvIdx + 1);
}
async function pvShow(i){
  if (!pvList.length) return;
  pvIdx = (i + pvList.length) % pvList.length;
  if (pvResetZoom) pvResetZoom();
  const n = pvList[pvIdx], l = byN[n];
  const rec = await photoGet(n);
  if (!rec) return;
  if (pvUrl) URL.revokeObjectURL(pvUrl);
  pvUrl = URL.createObjectURL(rec.full);
  $("pvImg").src = pvUrl;
  $("pvCap").innerHTML = '<b></b><small></small>';
  $("pvCap").firstChild.textContent = n + ". " + (l ? dispName(l) : "");
  $("pvCap").lastChild.textContent = (l ? tDistrict(l.district) + " · " : "") + (pvIdx+1) + " / " + pvList.length;
  $("pvPrev").style.visibility = pvList.length > 1 ? "visible" : "hidden";
  $("pvNext").style.visibility = pvList.length > 1 ? "visible" : "hidden";
}
function closePhotoViewer(){
  if (pvReleaseTrap){ pvReleaseTrap(); pvReleaseTrap = null; }
  pvResetZoom = null;
  const v = document.getElementById("photoViewer");
  if (v) v.remove();
  if (pvUrl){ URL.revokeObjectURL(pvUrl); pvUrl = null; }
  document.removeEventListener("keydown", pvKey);
  pvList = [];
}

async function renderPhotoMeter(){
  const el = document.getElementById("photoMeter");
  if (!el) return;
  try {
    const used = await photoTotalBytes();
    const pct = Math.min(100, used / PHOTO_CAP * 100);
    el.innerHTML = '<div class="meter"><i style="width:'+pct.toFixed(1)+'%"></i></div>'+
      '<div class="note">'+t("passport.photo_meter", { x: (used/1048576).toFixed(1) })+'</div>';
  } catch(e){
    el.innerHTML = '<div class="note">'+t("passport.photo_meter_error")+'</div>';
  }
}

/* ask the browser to persist storage */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});

/* ================= search ================= */
const sInput = $("searchInput"), sBox = $("searchResults"), sClear = $("searchClear");
sInput.addEventListener("input", () => {
  const q = sInput.value.trim().toLowerCase();
  sClear.style.display = q ? "block" : "none";
  if (q.length < 2){ sBox.style.display = "none"; sBox.innerHTML = ""; return; }
  const hits = LOCATIONS.filter(l =>
    l.name.toLowerCase().includes(q) || l.district.toLowerCase().includes(q) ||
    l.pin.includes(q) || String(l.n) === q).slice(0,8);
  if (!hits.length){ sBox.innerHTML = '<div style="padding:12px;font-size:13px;color:var(--ink-2)">'+t("search.no_matches")+'</div>'; }
  else sBox.innerHTML = hits.map(l =>
    '<button data-n="'+l.n+'"><span class="n">'+l.n+'</span><span><b>'+esc(fullName(l))+'</b><br><span style="color:var(--ink-2);font-size:12px">'+esc(tDistrict(l.district))+' · '+l.pin+'</span></span></button>').join("");
  sBox.style.display = "block";
  sBox.querySelectorAll("button").forEach(b => b.onclick = () => {
    sBox.style.display = "none"; sInput.value = ""; sClear.style.display = "none"; sInput.blur();
    switchTab("explore"); openLocation(+b.dataset.n);
  });
});
sClear.onclick = () => { sInput.value = ""; sClear.style.display = "none"; sBox.style.display = "none"; sInput.focus(); };
document.addEventListener("click", e => { if (!e.target.closest(".topbar")) sBox.style.display = "none"; });

/* ================= nearest to me ================= */
let myPos = null;
let pickingPos = false;
let meMarker = null;
function setMyPos(lat, lng){
  myPos = { lat, lng };
  if (meMarker) meMarker.setLatLng([lat, lng]);
  else meMarker = L.circleMarker([lat, lng], { radius:8, color:"#fff", weight:3, fillColor:"#1a73e8", fillOpacity:1 }).addTo(map);
}
function tryGeolocate(){
  if (pickingPos){
    pickingPos = false;
    document.getElementById("map").classList.remove("picking");
    toast(t("sheet.pick_cancelled"));
    return;
  }
  if (!navigator.geolocation){ nearbyManual(t("sheet.nogeo_msg")); return; }
  $("btnLocate").classList.add("on"); toast(t("toast.locating"));
  navigator.geolocation.getCurrentPosition(
    p => { $("btnLocate").classList.remove("on"); document.getElementById("toast").classList.remove("show");
      setMyPos(p.coords.latitude, p.coords.longitude);
      if (!kaContains(myPos.lat, myPos.lng)) toast(t("toast.outside"));
      showNearby(); },
    err => { $("btnLocate").classList.remove("on"); document.getElementById("toast").classList.remove("show");
      nearbyManual(t("sheet.denied_msg")); },
    { timeout:12000 });
}
$("btnLocate").onclick = tryGeolocate;
{ const np = $("nearPill"); if (np) np.onclick = tryGeolocate; }
map.on("click", e => {
  if (typeof tripPicking !== "undefined" && tripPicking){
    tripPicking = false;
    document.getElementById("map").classList.remove("picking");
    tripStart = { lat: e.latlng.lat, lng: e.latlng.lng };
    updateTripStartLabel();
    switchTab("circuits");
    return;
  }
  if (!pickingPos) return;
  pickingPos = false;
  document.getElementById("map").classList.remove("picking");
  setMyPos(e.latlng.lat, e.latlng.lng);
  showNearby();
});
function nearbyManual(msg){
  selectedN = null;
  $("shNo").textContent = t("sheet.nearby_no"); $("shName").textContent = t("sheet.nearby_title");
  $("shMeta").textContent = t("sheet.nearby_meta");
  const b = $("shBadge"); b.className = "badge unvisited"; b.textContent = t("sheet.nearby_no");
  $("sheetBody").innerHTML = '<div class="stampcard"><div class="note" style="font-size:13px;color:var(--ink)">'+esc(msg||"")+
    ' '+t("sheet.denied_note")+'</div>'+
    '<div class="actionrow"><button class="btn accent" id="pickMapBtn" style="flex:1">'+t("sheet.pick_on_map")+'</button>'+
    '<button class="btn ghost" id="tryGeoBtn" style="flex:1">'+t("sheet.try_again")+'</button></div></div>';
  $("sheetFoot").innerHTML = "";
  openSheet();
  $("pickMapBtn").onclick = () => {
    closeSheet();
    pickingPos = true;
    document.getElementById("map").classList.add("picking");
    toast(t("sheet.tap_map_hint"));
  };
  $("tryGeoBtn").onclick = () => { closeSheet(); tryGeolocate(); };
}
function showNearby(){
  if (!myPos) return;
  const sorted = LOCATIONS.filter(l => statusOf(l.n) !== "visited")
    .map(l => ({ l, d: havKmLL(myPos.lat, myPos.lng, l.lat, l.lng) }))
    .sort((a,b) => a.d - b.d).slice(0, 10);
  selectedN = null;
  $("shNo").textContent = t("sheet.nearby_no"); $("shName").textContent = t("sheet.nearby_title");
  $("shMeta").textContent = t("sheet.nearby_sorted");
  const b = $("shBadge"); b.className = "badge unvisited"; b.textContent = t("sheet.nearby_no");
  $("sheetBody").innerHTML = '<div class="stampcard">' + (sorted.length ? sorted.map(({l,d}) =>
    '<button class="nearby-row" data-n="'+l.n+'">'+
    '<span><b>'+l.n+'. '+esc(l.name)+'</b><br><span style="color:var(--ink-2);font-size:12px">'+esc(tDistrict(l.district))+' · '+(statusOf(l.n)==="visited"?t("sheet.visited_suffix"):t("sheet.status_"+statusOf(l.n)))+'</span></span>'+
    '<span class="d">'+d.toFixed(1)+' km</span></button>').join("")
    : '<div class="note" style="font-size:13px;color:var(--ink);padding:8px 2px">'+esc(t("sheet.nearby_all_visited"))+'</div>') + "</div>";
  $("sheetFoot").innerHTML = "";
  openSheet();
  $("sheetBody").querySelectorAll(".nearby-row").forEach(r => r.onclick = () => openLocation(+r.dataset.n));
}

/* ================= tabs ================= */
function switchTab(name){
  if (typeof collapseTile === "function") collapseTile(true);
  if (name === "explore" && typeof showChrome === "function") showChrome();
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-"+name));
  // close all overlays on tab change
  if (typeof closePhotoPicker === "function") closePhotoPicker();
  const sBox = document.getElementById("searchResults");
  if (sBox) sBox.style.display = "none";
  document.querySelectorAll(".toast").forEach(t => t.remove());
  if (typeof closeInfoModal === "function") closeInfoModal();
  if (typeof closeMenu === "function") closeMenu();
  if (typeof closeMsModal === "function") closeMsModal();
  if (typeof closeWrapped === "function") closeWrapped();
  if (typeof closeRivalSheet === "function"){ const rs = document.getElementById("rivalSheet"); if (rs && rs.style.display === "block") closeRivalSheet(); }
  if (name !== "explore" && sheet.classList.contains("open")){
    const n = selectedN; closeSheet(); if (n && markers[n]) refreshMarker(n);
  }
  if (name === "explore" && typeof map !== "undefined" && map){
    // Fix Leaflet blank map after tab switch: invalidate size after layout settles
    setTimeout(()=>{ try{ map.invalidateSize(); positionMapLegend(); }catch(e){} }, 60);
    setTimeout(()=>{ try{ map.invalidateSize(); positionMapLegend(); }catch(e){} }, 300);
  }
  if (name === "passport"){ renderProgress(); renderGrid(); renderDistricts(); }
  if (name === "circuits") renderCircuits();
  if (name === "rivals") renderRivals();
  if (name === "settings") renderPhotoMeter();
}
document.querySelectorAll("#nav button").forEach(b => b.onclick = () => switchTab(b.dataset.tab));
$("progChip").onclick = () => switchTab("passport");

/* ================= Monthly streak + Pinned favorites ================= */
function weekKey(d){
  const x = new Date(d); x.setHours(0,0,0,0);
  const day = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - day);
  return localYMD(x);
}
function computeStreak(){
  const now = new Date();
  const weeksWithStamps = new Set();
  LOCATIONS.forEach(l => {
    const d = state.visited[l.n];
    if (d && typeof d === "string" && d.length >= 10) weeksWithStamps.add(weekKey(parseYMD(d)));
  });
  let streak = 0;
  let cursor = new Date(now);
  let freezeUsed = false;
  try { freezeUsed = localStorage.getItem("freeze_" + now.getFullYear() + "_" + (now.getMonth()+1)) === "1"; } catch(e){}
  // If current week has no stamp yet, don't break streak (week still in progress)
  if (!weeksWithStamps.has(weekKey(cursor))){ cursor.setDate(cursor.getDate() - 7); }
  while (weeksWithStamps.has(weekKey(cursor))){
    streak++;
    cursor.setDate(cursor.getDate() - 7);
  }
  // One missing week: apply freeze (once per calendar month)
  let freezeApplied = false;
  if (streak > 0 && !weeksWithStamps.has(weekKey(cursor)) && !freezeUsed){
    try {
      localStorage.setItem("freeze_" + now.getFullYear() + "_" + (now.getMonth()+1), "1");
      freezeApplied = true;
      cursor.setDate(cursor.getDate() - 7);
      while (weeksWithStamps.has(weekKey(cursor))){ streak++; cursor.setDate(cursor.getDate() - 7); }
    } catch(e){}
  }
  return { streak, freezeApplied };
}
function renderStreak(){
  const badge = $("streakBadge"); if (!badge) return;
  const { streak, freezeApplied } = computeStreak();
  if (streak < 2){ badge.style.display = "none"; return; }
  badge.style.display = "flex";
  $("streakNum").textContent = streak;
  badge.title = streak + " " + t(streak === 1 ? "streak.week" : "streak.weeks") +
    (freezeApplied ? " • " + t("streak.freeze_used") : "");
  if (freezeApplied) toast(t("streak.freeze_used"));
}
function togglePin(n){
  if (!state.pinned) state.pinned = [];
  const i = state.pinned.indexOf(n);
  if (i >= 0) state.pinned.splice(i, 1);
  else {
    if (state.pinned.length >= 3){ toast(t("pin.max")); return; }
    state.pinned.push(n);
  }
  save(); renderGrid(); renderFavs();
}
let favRenderSeq = 0, favPhotoURLs = [];
function renderFavs(){
  const row = $("favRow"), scroll = $("favScroll");
  if (!row || !scroll) return;
  const seq = ++favRenderSeq;
  favPhotoURLs.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
  favPhotoURLs = [];
  const pinned = (state.pinned || []).map(n => byN[n]).filter(Boolean);
  if (!pinned.length){ row.style.display = "none"; return; }
  row.style.display = "block";
  scroll.innerHTML = pinned.map(l =>
    '<div class="recent-item" data-n="' + l.n + '"><div class="recent-ring" style="position:relative"><div data-fph="' + l.n + '">✉</div>' +
      '<span style="position:absolute;top:-4px;right:-4px;font-size:16px">📌</span></div>' +
      '<div class="recent-name">' + esc(dispName(l).split(" ")[0]) + '</div></div>'
  ).join("");
  scroll.querySelectorAll(".recent-item").forEach(el => {
    el.onclick = () => { openLocation(+el.dataset.n); buzz(8); };
  });
  /* real stamp photos from IndexedDB, same store Recent uses */
  pinned.forEach(l => { photoGet(l.n).then(rec => {
    const blob = rec && (rec.thumb || rec.full);
    if (!blob) return;
    const u = URL.createObjectURL(blob);
    const box = (seq === favRenderSeq) ? scroll.querySelector('[data-fph="' + l.n + '"]') : null;
    if (!box){ try { URL.revokeObjectURL(u); } catch(e){} return; }
    favPhotoURLs.push(u);
    const img = document.createElement("img");
    img.src = u; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    box.textContent = ""; box.appendChild(img);
  }).catch(() => {}); });
}

/* ================= Weekly leagues ================= */
let leagueMode = "alltime";
function weekStart(){
  const d = new Date(); d.setHours(0,0,0,0);
  const day = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - day);
  return localYMD(d);
}
function weeklyCount(visitedDates){
  if (!visitedDates) return 0;
  const ws = weekStart();
  return Object.values(visitedDates).filter(d => typeof d === "string" && d >= ws).length;
}
function renderLeagueToggle(){
  const el = $("leagueToggle"); if (!el) return;
  el.innerHTML = '<button class="chip' + (leagueMode === "alltime" ? " on" : "") + '" data-m="alltime">' + t("league.alltime") + '</button>' +
    '<button class="chip' + (leagueMode === "weekly" ? " on" : "") + '" data-m="weekly">' + t("league.weekly") + '</button>';
  el.querySelectorAll(".chip").forEach(ch => {
    ch.onclick = () => { leagueMode = ch.dataset.m; renderLeagueToggle(); renderRivals(); buzz(8); };
  });
}

/* ================= Stamp of the day + Recent stamps ================= */
function sotdPick(){
  const now = new Date();
  const seed = now.getFullYear() * 1000 + (now.getMonth() + 1) * 40 + now.getDate();
  const unvis = LOCATIONS.filter(l => !state.visited[l.n]);
  const pool = unvis.length ? unvis : LOCATIONS;
  return pool[seed % pool.length];
}
function renderSOTD(){
  const card = $("sotdCard"); if (!card) return;
  try { if (localStorage.getItem("sotd_dismissed") === todayYMD()) return; } catch(e){}
  const l = sotdPick(); if (!l) return;
  $("sotdName").textContent = dispName(l);
  $("sotdFact").textContent = l.fact || (l.district + " • " + l.pin);
  card.style.display = "block";
  $("sotdView").onclick = () => { openLocation(l.n); buzz(8); };
  $("sotdClose").onclick = () => {
    card.style.display = "none";
    try { localStorage.setItem("sotd_dismissed", todayYMD()); } catch(e){}
  };
}
let recentPhotoURLs = [], recentRenderSeq = 0;
function renderRecent(){
  const strip = $("recentStrip"), scroll = $("recentScroll");
  if (!strip || !scroll) return;
  const seq = ++recentRenderSeq;
  recentPhotoURLs.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
  recentPhotoURLs = [];
  const vis = LOCATIONS.filter(l => state.visited[l.n])
    .sort((a,b) => String(state.visited[b.n]).localeCompare(String(state.visited[a.n])))
    .slice(0, 8);
  if (!vis.length){ strip.style.display = "none"; return; }
  strip.style.display = "block";
  const fmt = (v, year) => { const d = parseYMD(v);
    return (d && !isNaN(d)) ? d.toLocaleDateString(state.lang === "kn" ? "kn-IN" : "en-IN",
      year ? { day:"numeric", month:"short", year:"numeric" } : { day:"numeric", month:"short" }) : ""; };
  scroll.innerHTML = vis.map(l =>
    '<button type="button" class="recent-item rs" data-n="' + l.n + '" style="--dc:' + (l.district_color || "#A8894A") + '"' +
      ' aria-label="' + esc(t("recent.open_aria", { name: dispName(l), date: fmt(state.visited[l.n], true) })) + '">' +
      '<span class="rs-ph" data-rph="' + l.n + '"><span class="rs-no">' + l.n + '</span></span>' +
      '<span class="rs-cap"><b>' + esc(dispName(l)) + '</b><small>' + esc(fmt(state.visited[l.n])) + '</small></span></button>'
  ).join("");
  scroll.querySelectorAll(".recent-item").forEach(el => {
    el.onclick = () => { openLocation(+el.dataset.n); buzz(8); };
  });
  /* real stamp photos (kept on this device) replace the number */
  vis.forEach(l => { photoGet(l.n).then(rec => {
    const blob = rec && (rec.thumb || rec.full);
    if (!blob) return;
    const u = URL.createObjectURL(blob);
    const box = (seq === recentRenderSeq) ? scroll.querySelector('[data-rph="' + l.n + '"]') : null;
    if (!box){ try { URL.revokeObjectURL(u); } catch(e){} return; }
    recentPhotoURLs.push(u);
    box.style.backgroundImage = 'url("' + u + '")'; box.classList.add("has");
  }).catch(()=>{}); });
}

/* ================= Quest Wrapped (monthly recap) ================= */
const MONTHS_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTHS_KN = ["ಜನವರಿ","ಫೆಬ್ರವರಿ","ಮಾರ್ಚ್","ಏಪ್ರಿಲ್","ಮೇ","ಜೂನ್","ಜುಲೈ","ಆಗಸ್ಟ್","ಸೆಪ್ಟೆಂಬರ್","ಅಕ್ಟೋಬರ್","ನವೆಂಬರ್","ಡಿಸೆಂಬರ್"];
function monthName(idx){
  const lang = (typeof state !== "undefined" && state.lang) || "en";
  return (lang === "kn" ? MONTHS_KN : MONTHS_EN)[idx];
}
function monthStamps(year, month){
  const prefix = year + "-" + String(month + 1).padStart(2, "0");
  return LOCATIONS.filter(l => state.visited[l.n] && String(state.visited[l.n]).startsWith(prefix));
}
let wrappedCards = [], wrappedIdx = 0;
function buildWrappedCards(){
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const ms = monthStamps(y, m);
  if (!ms.length) return [];
  const byDate = ms.slice().sort((a,b) => String(state.visited[a.n]).localeCompare(String(state.visited[b.n])));
  let km = 0;
  for (let i = 1; i < byDate.length; i++) km += havKm(byDate[i-1], byDate[i]);
  const dists = new Set(ms.map(l => l.district)).size;
  const mn = monthName(m);
  const K = t("wrapped.title", { month: mn });
  const names = byDate.map(dispName);
  const distNames = [...new Set(byDate.map(l => tDistrict(l.district)))];
  const first = byDate[0], last = byDate[byDate.length - 1];
  return [
    { kicker: K, num: ms.length, label: t("wrapped.stamps"), sub: "", list: names.slice(0, 8).concat(names.length > 8 ? ["+" + (names.length - 8)] : []) },
    { kicker: K, num: Math.round(km), label: t("wrapped.km"), sub: km > 0 ? "" : t("journey.story_start"), list: km > 0 && first !== last ? [dispName(first) + " → " + dispName(last)] : [] },
    { kicker: K, num: dists, label: t("wrapped.districts"), sub: "", list: distNames.slice(0, 8).concat(distNames.length > 8 ? ["+" + (distNames.length - 8)] : []) },
    { kicker: K, num: "✦", label: t("milestone.title_" + (ms.length >= 75 ? "100" : ms.length >= 50 ? "75" : ms.length >= 25 ? "50" : "25")), sub: t("wrapped.share"), list: [] }
  ];
}
function renderWrappedCard(){
  const c = wrappedCards[wrappedIdx]; if (!c) return;
  $("wrappedKicker").textContent = c.kicker;
  $("wrappedNum").textContent = c.num;
  $("wrappedLabel").textContent = c.label;
  $("wrappedSub").textContent = c.sub || "";
  const wl = $("wrappedList"); wl.textContent = ""; (c.list || []).forEach(x => { const sp = document.createElement("span"); sp.textContent = x; wl.appendChild(sp); });
  $("wrappedDots").innerHTML = wrappedCards.map((_, i) =>
    '<span style="width:8px;height:8px;border-radius:50%;background:' + (i === wrappedIdx ? "var(--brand)" : "var(--border)") + '"></span>').join("");
  $("wrappedPrev").style.opacity = wrappedIdx === 0 ? "0.3" : "1";
  $("wrappedNext").style.opacity = wrappedIdx === wrappedCards.length - 1 ? "0.3" : "1";
  $("wrappedShare").style.display = wrappedIdx === wrappedCards.length - 1 ? "" : "none";
}
function showWrapped(){
  wrappedCards = buildWrappedCards();
  if (!wrappedCards.length){ toast(t("wrapped.empty")); return; }
  wrappedIdx = 0;
  renderWrappedCard();
  $("wrappedModal").style.display = "block";
  document.body.classList.add("wrapped-open");
  buzz(15);
}
function closeWrapped(){ $("wrappedModal").style.display = "none"; document.body.classList.remove("wrapped-open"); }
$("wrappedPrev") && $("wrappedPrev").addEventListener("click", () => { if (wrappedIdx > 0){ wrappedIdx--; renderWrappedCard(); buzz(8); } });
$("wrappedNext") && $("wrappedNext").addEventListener("click", () => { if (wrappedIdx < wrappedCards.length - 1){ wrappedIdx++; renderWrappedCard(); buzz(8); } });
$("wrappedClose") && $("wrappedClose").addEventListener("click", closeWrapped);
$("wrappedShare") && $("wrappedShare").addEventListener("click", () => { closeWrapped(); if (typeof openShareCard === "function") openShareCard(); });
$("wrappedReplay") && $("wrappedReplay").addEventListener("click", showWrapped);
// Auto-show once per month (if activity)
(function wrappedAuto(){
  try {
    const now = new Date(), key = "wrapped_" + now.getFullYear() + "_" + (now.getMonth() + 1);
    if (localStorage.getItem(key)) return;
    const ms = monthStamps(now.getFullYear(), now.getMonth());
    if (!ms.length) return;
    localStorage.setItem(key, "1");
    setTimeout(showWrapped, 2500);
  } catch(e){}
})();

/* ================= device back button + modal back nav ================= */
let bootLocHash = ""; /* a #loc= deep link captured at boot, before history is normalised */
let backExitArmed = false;
function anyModalOpen(){
  return ["menuSheet","msModal","wrappedModal","infoModal","rivalSheet"].some(id => {
    const el = document.getElementById(id);
    return el && el.style.display !== "none" && el.style.display !== "";
  });
}
function closeTopModal(){
  const order = ["wrappedModal","msModal","infoModal","menuSheet","rivalSheet"];
  for (const id of order){
    const el = document.getElementById(id);
    if (el && (el.style.display === "block" || el.style.display === "flex")){
      // Use proper close function for full-page views
      if (id === "menuSheet") closeMenu();
      else if (id === "infoModal") closeInfoModal();
      else { el.style.display = "none"; }
      return true;
    }
  }
  // location sheet
  const ls = document.getElementById("sheet");
  if (ls && ls.classList.contains("open")){ closeSheet(); return true; }
  return false;
}
// Push initial state so back button is interceptable. History entries never carry a
// #loc= hash: if one did, a later back press landing on it would fire hashchange and
// reopen that post office instead of arming the exit (the Mandarthi bug).
try {
  if (/^#loc=\d+$/.test(location.hash)){ bootLocHash = location.hash; history.replaceState(null, "", location.pathname + location.search); }
  history.pushState({ app: true }, "", location.pathname + location.search);
} catch(e){}
window.addEventListener("popstate", () => {
  if (photoPopHandled){
    photoPopHandled = false;
    try { history.pushState({ app: true }, "", location.pathname + location.search); } catch(e){}
    return;
  }
  if (closeTopModal()){
    try { history.pushState({ app: true }, "", location.pathname + location.search); } catch(e){}
    return;
  }
  if (backExitArmed){
    // Let it exit (don't push state)
    backExitArmed = false;
    return;
  }
  backExitArmed = true;
  toast(t("app.press_back_exit") || "Press back again to exit");
  try { history.pushState({ app: true }, "", location.pathname + location.search); } catch(e){}
  setTimeout(() => { backExitArmed = false; }, 2000);
});
/* ================= haptic tap feedback ================= */
function buzz(ms){ try{ if (navigator.vibrate) navigator.vibrate(ms || 8); }catch(e){} }
document.addEventListener("click", e => {
  if (e.target.closest(".btn, #nav button, .rowbtn, .progchip, #menuBtn, .chead")) buzz(8);
}, { passive:true });

/* ================= day-trip planner ================= */
/* ================= circuits ================= */
const REGION_ORDER = ["Coastal","Malnad","Mysuru region","Bengaluru region","North Karnataka"];
/* circuits dropdowns (persist open/closed) */
let circuitOpen = {};
try { circuitOpen = JSON.parse(localStorage.getItem("sq_circuits") || "{}"); } catch(e){}
function saveCircuitOpen(){ try { localStorage.setItem("sq_circuits", JSON.stringify(circuitOpen)); } catch(e){} }
const CIRCUIT_ICONS = {
  "Coastal":'<path d="M12 20V9"/><path d="M12 9c-1-3-4-4-7-3 2 0 4 1 5.5 3M12 9c1-3 4-4 7-3-2 0-4 1-5.5 3M12 9c-3-.5-5 1-6 3 2-1.5 4-1.8 6-1M12 9c3-.5 5 1 6 3-2-1.5-4-1.8-6-1"/><path d="M2 21c1.7-1 3.3-1 5 0s3.3 1 5 0 3.3-1 5 0 3.3 1 5 0"/>',
  "Malnad":'<path d="M2 20 8 9l4 7 3-4 7 8z"/><circle cx="18" cy="6" r="2"/>',
  "Mysuru region":'<path d="M3 21h18M5 21v-9h14v9"/><path d="M8 12a4 4 0 0 1 8 0M12 5V3"/><path d="M8.5 21v-3a1.5 1.5 0 0 1 3 0v3M12.5 21v-3a1.5 1.5 0 0 1 3 0v3"/>',
  "Bengaluru region":'<rect x="3" y="11" width="6" height="10"/><rect x="9" y="4" width="7" height="17"/><rect x="16" y="9" width="5" height="12"/><path d="M11.5 8h2M11.5 12h2M11.5 16h2"/>',
  "North Karnataka":'<path d="M12 3v2"/><path d="M9.5 8 12 5l2.5 3z"/><path d="M8 12l1.5-4h5L16 12z"/><path d="M6 16l2-4h8l2 4z"/><path d="M4 20l2-4h12l2 4z"/>'
};
function circuitIcon(rg){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(CIRCUIT_ICONS[rg] || '<circle cx="12" cy="12" r="3"/>')+'</svg>';
}
function renderCircuits(){
  const order = REGION_ORDER;
  if (order.length && !(order[0] in circuitOpen)) circuitOpen[order[0]] = true;
  $("circuitList").innerHTML = order.map((rg, ri) => {
    const stops = LOCATIONS.filter(l => l.region === rg).sort((a,b)=>a.n-b.n);
    const done = stops.filter(l => state.visited[l.n]).length;
    const open = !!circuitOpen[rg];
    const cid = "cr-" + ri;
    return '<div class="card rise" data-region="'+esc(rg)+'" style="animation-delay:'+(ri*70)+'ms"><button class="chead" aria-expanded="'+open+'" aria-controls="'+cid+'" id="ch-'+ri+'">'+
      '<span class="ctitle"><span class="cicon" aria-hidden="true">'+circuitIcon(rg)+'</span><span class="serif" style="font-size:17px">'+esc(t('region.'+rg) !== 'region.'+rg ? t('region.'+rg) : rg)+'</span></span>'+
      '<span class="cmeta"><span class="note">'+t("circuits.collected", { done: done, total: stops.length })+'</span><span class="chev'+(open?" open":"")+'">›</span></span></button>'+
      '<div class="cbody'+(open?" open":"")+'" id="'+cid+'" role="region" aria-labelledby="ch-'+ri+'">'+
      '<div class="dbar"><i style="width:'+(stops.length?done/stops.length*100:0)+'%"></i></div>'+
      '<div style="margin-top:10px">'+stops.map(l => {
        const st = statusOf(l.n);
        const chip = st === "visited" ? '<span class="cstat visited" aria-hidden="true">✓</span>' : st === "planned" ? '<span class="cstat planned" aria-hidden="true">★</span>' : '';
        return '<button class="rowbtn" data-n="'+l.n+'">'+ chip +
        '<span class="grow"><span class="t">'+l.n+'. '+esc(l.name)+'</span><span class="s" style="display:block">'+esc(l.district)+' · '+l.pin+'</span></span>'+
        '<span style="color:var(--ink-2)">›</span></button>'; }).join("")+'</div>'+
      '<button class="btn ghost" data-fit="'+esc(rg)+'" style="width:100%;margin-top:4px">'+t("circuits.show_on_map")+'</button></div></div>';
  }).join("");
  $("circuitList").querySelectorAll(".chead").forEach(h => h.onclick = () => {
    const rg = REGION_ORDER[+h.id.split("-")[1]];
    circuitOpen[rg] = !circuitOpen[rg];
    saveCircuitOpen(); renderCircuits();
  });
  $("circuitList").querySelectorAll(".rowbtn").forEach(b => b.onclick = () => { switchTab("explore"); openLocation(+b.dataset.n); });
  $("circuitList").querySelectorAll("[data-fit]").forEach(b => b.onclick = () => {
    const stops = LOCATIONS.filter(l => l.region === b.dataset.fit);
    switchTab("explore");
    map.flyToBounds(L.latLngBounds(stops.map(l => [l.lat, l.lng])).pad(0.15), { duration:.8 });
  });
}

/* ================= passport ================= */
let gridFilter = "all";
function havKm(a, b){
  const R = 6371, dLa = (b.lat - a.lat) * Math.PI/180, dLo = (b.lng - a.lng) * Math.PI/180;
  const s = Math.sin(dLa/2)**2 + Math.cos(a.lat*Math.PI/180) * Math.cos(b.lat*Math.PI/180) * Math.sin(dLo/2)**2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
function renderJourney(){
  const card = $("journeyCard"); if (!card) return;
  const vis = LOCATIONS.filter(l => state.visited[l.n]);
  if (!vis.length){ card.style.display = "none"; return; }
  card.style.display = "block";
  const byDate = vis.slice().sort((a,b) => String(state.visited[a.n]).localeCompare(String(state.visited[b.n])));
  let km = 0;
  for (let i = 1; i < byDate.length; i++) km += havKm(byDate[i-1], byDate[i]);
  $("jKm").textContent = Math.round(km);
  $("jDist").textContent = new Set(vis.map(l => l.district)).size + "/31";
  const dates = vis.map(l => state.visited[l.n]).filter(Boolean).sort();
  $("jFirst").textContent = dates.length ? dates[0].slice(5).split("-").reverse().join("/") : "–";
  $("jCount").textContent = vis.length;
  const wr = $("wrappedReplay");
  if (wr){ wr.textContent = t("wrapped.replay", { month: monthName(new Date().getMonth()) }); wr.style.display = ""; }
  const distN = new Set(vis.map(l => l.district)).size;
  const storyEl = $("jStory");
  if (storyEl){
    let story;
    if (km > 350) story = t("journey.story_far");
    else if (distN >= 2) story = t("journey.story_mid", { n: distN });
    else story = t("journey.story_start");
    storyEl.textContent = story;
  }
}
setTimeout(renderSOTD, 1500);
function renderProgress(){
  const c = visitedCount();
  renderRingCount(c);
  renderJourney();
  renderRecent();
  renderStreak();
  renderFavs();
  $("ringFg").style.strokeDashoffset = (326.7 * (1 - c/100)).toFixed(1);
  const msgs = [[0,"passport.ring_empty"],[1,"passport.msg_start"],[25,"passport.msg_quarter"],[50,"passport.msg_half"],[75,"passport.msg_final"],[100,"passport.msg_done"]];
  let m = t(msgs[0][1]); msgs.forEach(([th,key]) => { if (c >= th) m = t(key); });
  $("ringMsg").textContent = m;
  $("notchBar").innerHTML = LOCATIONS.map(l => '<i class="'+(state.visited[l.n]?"hit":"")+'"></i>').join("");
  $("milestoneBadges").innerHTML = [25,50,75,100].map(mn =>
    '<span class="mstone'+(c>=mn?" hit":"")+'">'+mn+' stamps</span>').join("");
}
$("gridFilters").querySelectorAll(".chip").forEach(ch => ch.onclick = () => {
  $("gridFilters").querySelectorAll(".chip").forEach(x => { x.classList.toggle("on", x === ch); x.setAttribute("aria-pressed", x === ch ? "true" : "false"); });
  gridFilter = ch.dataset.f; renderGrid();
});
/* tile photo URL cache (revoked on re-render) */
let tilePhotoURLs = {};
function clearTilePhotoURLs(){
  Object.values(tilePhotoURLs).forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
  tilePhotoURLs = {};
}
const fitCv = document.createElement("canvas").getContext("2d");
function fitTileNames(g){
  g.querySelectorAll(".tile .nm").forEach(el => {
    const avail = el.clientWidth;
    if (!avail) return; /* grid hidden (another tab): a later render fits it */
    const fam = getComputedStyle(el).fontFamily;
    fitCv.font = "12px " + fam;
    const longest = Math.max.apply(null, el.textContent.split(/\s+/).map(w => fitCv.measureText(w).width));
    if (longest > avail){
      const target = Math.max(9, Math.floor(12 * avail / longest * 2) / 2);
      el.style.fontSize = target + "px";
    }
  });
}
function renderGrid(){
  expandedN = null; /* grid rebuilt, any expanded detail is gone with the old DOM */
  clearTilePhotoURLs();
  const g = $("tileGrid");
  g.innerHTML = LOCATIONS.filter(l => gridFilter === "all" || statusOf(l.n) === gridFilter).map(l => {
    const st = statusOf(l.n);
    const pm = st === "visited" ? '<span class="postmark">'+esc(l.district)+'</span>' : "";
    const ck = st === "visited" ? '<span class="check" aria-hidden="true">✓</span>' : "";
    return '<div class="tile '+st+'" data-n="'+l.n+'" role="button" tabindex="0"><span class="tno">'+l.n+'</span><span class="nm">'+esc(dispName(l))+'</span><span class="sr-only">'+esc(t("sheet.status_"+st).replace(" ✓",""))+'</span><span class="pcam" data-n="'+l.n+'" role="button" aria-label="'+t("sheet.add_photo")+'" title="'+t("sheet.add_photo")+'"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>'+ck+pm+'<span class="tphoto" aria-hidden="true"></span></div>';
  }).join("");
  fitTileNames(g);
  g.querySelectorAll(".tile").forEach(t => {
    t.setAttribute("aria-expanded", "false");
    t.onclick = () => toggleTileExpand(t);
    t.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTileExpand(t); } };
  });
  g.querySelectorAll(".pcam").forEach(b => b.onclick = e => { e.stopPropagation(); openPhotoPicker(+b.dataset.n); });
  // long-press on photo tile: quick actions (Remove / Change)
  function attachLongPress(t){
    if (t.dataset.lp) return;
    t.dataset.lp = "1";
    let lpTimer = null, lpFired = false;
    const cancel = () => { if (lpTimer){ clearTimeout(lpTimer); lpTimer = null; } };
    t.addEventListener("touchstart", e => {
      cancel(); lpFired = false;
      lpTimer = setTimeout(() => {
        lpTimer = null; lpFired = true;
        if (navigator.vibrate) navigator.vibrate(15);
        openTilePhotoActions(+t.dataset.n);
      }, 550);
    }, { passive:true });
    t.addEventListener("touchend", cancel, { passive:true });
    t.addEventListener("touchmove", cancel, { passive:true });
    t.addEventListener("contextmenu", e => { e.preventDefault(); cancel(); openTilePhotoActions(+t.dataset.n); });
    /* a tap on a photo tile expands it like every other tile; the full-screen viewer opens from the expanded photo */
  }
  // lazy-load photo thumbnails
  const io = new IntersectionObserver(entries => {
    entries.forEach(async en => {
      if (!en.isIntersecting) return;
      const tile = en.target;
      io.unobserve(tile);
      const n = +tile.dataset.n;
      const rec = await photoGet(n);
      if (!rec || !rec.thumb) return;
      if (!document.body.contains(tile)) return;
      const url = URL.createObjectURL(rec.thumb);
      tilePhotoURLs[n] = url;
      tile.classList.add("hasphoto");
      const ph = tile.querySelector(".tphoto");
      if (ph) ph.style.backgroundImage = 'url("'+url+'")';
      const pcam = tile.querySelector(".pcam");
      if (pcam){ pcam.classList.add("has"); pcam.setAttribute("aria-label", t("sheet.change_photo")); pcam.setAttribute("title", t("sheet.change_photo")); }
      attachLongPress(tile);
    });
  }, { rootMargin: "100px" });
  g.querySelectorAll(".tile").forEach(t => io.observe(t));
  const empty = $("gridEmpty");
  if (empty) empty.style.display = g.children.length ? "none" : "block";
}
function renderDistricts(){
  const el = $("districtProg"); if (!el) return; /* district progress removed */
  const seen = []; LOCATIONS.forEach(l => { if (!seen.includes(l.district)) seen.push(l.district); });
  el.innerHTML = seen.map(d => {
    const ds = LOCATIONS.filter(l => l.district === d), done = ds.filter(l => state.visited[l.n]).length;
    return '<div style="padding:6px 0"><div class="drow"><span>'+esc(tDistrict(d))+'</span><b>'+done+'/'+ds.length+'</b></div>'+
      '<div class="dbar"><i style="width:'+(done/ds.length*100)+'%"></i></div></div>';
  }).join("");
}

/* share card */
function cssVar(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function shareColors(){
  const dark = state.theme==="dark";
  return {
    paper:cssVar("--paper")||(dark?"#16120F":"#F3EBD8"),
    ink:cssVar("--ink")||(dark?"#F3EDE0":"#1F1B16"),
    ink2:cssVar("--ink-2")||(dark?"#B9AF9F":"#54493C"),
    brand:cssVar("--brand")||(dark?"#F0707A":"#A91F26"),
    subtle:cssVar("--border-subtle")||(dark?"#3A322A":"#D9CFB4"),
    collected:cssVar("--collected")||(dark?"#6FCB9A":"#2B6A46")
  };
}
function topDistricts(){
  const byD = {};
  LOCATIONS.forEach(l => {
    if (!byD[l.district]) byD[l.district] = { total:0, done:0 };
    byD[l.district].total++;
    if (state.visited[l.n]) byD[l.district].done++;
  });
  return Object.entries(byD).map(([d,v]) => ({ d, ...v }))
    .filter(x => x.done > 0).sort((a,b) => b.done - a.done || b.done/b.total - a.done/a.total).slice(0,3);
}
async function recentPhotos(limit){
  try {
    const db = await photoDB();
    return new Promise((res) => {
      const out = [];
      const tx = db.transaction("photos", "readonly");
      const cur = tx.objectStore("photos").openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (c){ out.push(c.value); c.continue(); }
        else res(out.sort((a,b) => b.addedAt - a.addedAt).slice(0, limit));
      };
      cur.onerror = () => res([]);
    });
  } catch(e){ return []; }
}
/* Printed link on every export card: canonical, identical on any host
   (never the serving origin, so previews/localhost never leak into shares). */
const EXPORT_LINK = "nyx4088.github.io/karnataka-philately-passport";
function drawPostmark(x, cx, cy, r, brand){
  x.strokeStyle = brand; x.lineWidth = r*0.055;
  x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
  x.lineWidth = r*0.02; x.beginPath(); x.arc(cx, cy, r*0.74, 0, 7); x.stroke();
}
/* polaroid helper: draws a polaroid with photo (or number/name), hanging from thread */
async function drawPolaroid(x, px, py, pw, ph, photo, num, name, C){
  const FD='Fraunces,Georgia,serif', FS='DM Sans,system-ui,sans-serif';
  // shadow
  x.save(); x.shadowColor="rgba(0,0,0,.18)"; x.shadowBlur=12; x.shadowOffsetY=4;
  x.fillStyle="#FFFFFF"; x.fillRect(px, py, pw, ph); x.restore();
  // photo area (top 72%)
  const iw=pw-24, ih=Math.floor(ph*0.62), ix=px+12, iy=py+12;
  if (photo){
    try {
      const bmp = await createImageBitmap(photo.thumb || photo);
      x.save(); x.beginPath(); x.rect(ix, iy, iw, ih); x.clip();
      const s=Math.max(iw/bmp.width, ih/bmp.height);
      x.drawImage(bmp, ix-(bmp.width*s-iw)/2, iy-(bmp.height*s-ih)/2, bmp.width*s, bmp.height*s);
      x.restore();
    } catch(e){
      x.fillStyle=C.locked; x.fillRect(ix, iy, iw, ih);
    }
  } else {
    x.fillStyle=C.locked; x.fillRect(ix, iy, iw, ih);
    x.fillStyle=C.ink2; x.font="600 44px "+FD; x.textAlign="center";
    x.fillText(num+"", px+pw/2, iy+ih/2+8);
  }
  // caption (number + name)
  x.fillStyle=C.ink; x.textAlign="center";
  x.font="600 30px "+FD;
  const label = num+". "+name;
  // truncate if too long
  let txt = label;
  while (x.measureText(txt).width > pw-24 && txt.length > 10) txt = txt.slice(0,-2);
  if (txt !== label) txt = txt.slice(0,-1)+"…";
  x.fillText(txt, px+pw/2, py+ph-22);
  // clip at top
  x.fillStyle=C.ink2; x.beginPath();
  const cxp=px+pw/2;
  x.roundRect(cxp-14, py-10, 28, 26, 6); x.fill();
}
function drawThread(x, x0, y0, x1, y1, C){
  x.strokeStyle=C.subtle; x.lineWidth=3; x.beginPath();
  x.moveTo(x0, y0);
  x.quadraticCurveTo((x0+x1)/2, Math.max(y0,y1)+40, x1, y1);
  x.stroke();
}
/* ---- Map postcard export (v82): Karnataka map at the centre, app name and count
   above it, collected photos in a framed wreath around the map and beside the
   name, canvas-postcard texture with an attested postmark. Layout engine adapted
   from the v81/v82 map-ring card: cards sit level with the compass direction of
   their office, relaxed apart, never covering the map or the header. ---- */
function pcHash(i, m){ const v = Math.sin(i * 127.1 + m * 311.7) * 43758.5453; return v - Math.floor(v); }
function drawCanvasTexture(x, W, H, C){
  /* woven canvas: faint warp/weft lines plus deterministic fibre speckle */
  x.save();
  x.globalAlpha = 0.05; x.strokeStyle = C.ink2; x.lineWidth = 1;
  x.beginPath();
  for (let gx = 0; gx <= W; gx += 5){ x.moveTo(gx + .5, 0); x.lineTo(gx + .5, H); }
  for (let gy = 0; gy <= H; gy += 5){ x.moveTo(0, gy + .5); x.lineTo(W, gy + .5); }
  x.stroke();
  x.globalAlpha = 0.07; x.fillStyle = C.ink2;
  for (let i = 0; i < 5200; i++){
    const px = pcHash(i, 11) * W, py = pcHash(i, 12) * H;
    x.fillRect(px, py, 2.2, 1.1);
  }
  x.globalAlpha = 0.05; x.fillStyle = "#FFFFFF";
  for (let i = 0; i < 2600; i++){
    const px = pcHash(i, 13) * W, py = pcHash(i, 14) * H;
    x.fillRect(px, py, 2, 1);
  }
  /* soft vignette so the edges feel like aged card */
  const g = x.createRadialGradient(W/2, H/2, H*0.32, W/2, H/2, H*0.72);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(60,40,20,0.14)");
  x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.restore();
}
function drawPostcardFrame(x, W, H, C){
  x.save();
  x.strokeStyle = C.brand; x.lineWidth = 3; x.globalAlpha = .85;
  x.strokeRect(34, 34, W - 68, H - 68);
  /* perforated stamp edge just inside the frame */
  x.globalAlpha = .55; x.lineWidth = 2.4; x.setLineDash([1, 13]); x.lineCap = "round";
  x.strokeRect(56, 56, W - 112, H - 112);
  x.setLineDash([]);
  x.restore();
}
function drawAttestedPostmark(x, cx, cy, r, C){
  const FD = 'Fraunces,Georgia,serif', FS = 'DM Sans,system-ui,sans-serif';
  const now = new Date();
  const MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const dateStr = now.getDate() + " " + MON[now.getMonth()] + " " + now.getFullYear();
  x.save(); x.translate(cx, cy); x.rotate(-0.16);
  x.globalAlpha = .82; x.strokeStyle = C.brand; x.fillStyle = C.brand;
  x.lineWidth = r * 0.045; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke();
  x.lineWidth = r * 0.02; x.beginPath(); x.arc(0, 0, r * 0.72, 0, 7); x.stroke();
  /* curved town text around the top of the ring */
  const ring = "MANGALURU · KARNATAKA · ";
  x.font = "700 " + Math.round(r * 0.17) + "px " + FS; x.textAlign = "center"; x.textBaseline = "middle";
  const rr = r * 0.86, span = Math.PI * 1.25;
  for (let i = 0; i < ring.length; i++){
    const a = -Math.PI / 2 - span / 2 + span * (i / (ring.length - 1));
    x.save(); x.translate(Math.cos(a) * rr, Math.sin(a) * rr); x.rotate(a + Math.PI / 2);
    x.fillText(ring[i], 0, 0); x.restore();
  }
  x.font = "700 " + Math.round(r * 0.2) + "px " + FS;
  x.fillText(dateStr, 0, -r * 0.14);
  x.font = "600 " + Math.round(r * 0.24) + "px " + FD;
  x.fillText("ATTESTED", 0, r * 0.2);
  x.font = "400 " + Math.round(r * 0.13) + "px " + FS;
  x.fillText("· 100 ·", 0, r * 0.46);
  x.restore();
}
async function drawMapPostcard(cardsIn, useThread){
  const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"), C = shareColors();
  const FD = 'Fraunces,Georgia,serif', FS = 'DM Sans,system-ui,sans-serif';
  const dark = state.theme === "dark";
  const frameCol = dark ? "#2A241D" : "#FFFDF4";
  const capInk = dark ? "#F3EDE0" : "#1F1B16";
  /* one card per collected stamp: the user's own photo where they pasted one,
     a framed name card where they have not. Cap at the 48 most recent. */
  const photos = cardsIn.slice(0, 48);
  const capped = Math.max(0, visitedCount() - photos.length);
  x.fillStyle = C.paper; x.fillRect(0, 0, W, H);
  drawCanvasTexture(x, W, H, C);
  drawPostcardFrame(x, W, H, C);
  const cx = W / 2, c = visitedCount(), N0 = photos.length;
  const CY = N0 <= 6 ? 950 : 1045;
  /* ---- header: app name and count above the map ---- */
  x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.fillStyle = C.brand; x.font = "700 24px " + FS;
  try { x.letterSpacing = "6px"; } catch(e){}
  x.fillText("KARNATAKA PHILATELY PASSPORT", cx, 104);
  try { x.letterSpacing = "0px"; } catch(e){}
  x.fillStyle = C.ink; x.font = "700 82px " + FD;
  x.fillText("STAMPQUEST", cx, 192);
  x.font = "600 28px " + FS; x.fillStyle = C.ink2;
  x.fillText("—  my postcard from the road  —", cx, 234);
  /* count, big and clear */
  const countStr = c + "", restStr = " / 100";
  x.font = "700 96px " + FD;
  const cw1 = x.measureText(countStr).width;
  x.font = "600 48px " + FD;
  const cw2 = x.measureText(restStr).width;
  const sx0 = cx - (cw1 + cw2) / 2;
  x.textAlign = "left"; x.fillStyle = C.brand; x.font = "700 96px " + FD;
  x.fillText(countStr, sx0, 344);
  x.fillStyle = C.ink2; x.font = "600 48px " + FD;
  x.fillText(restStr, sx0 + cw1, 344);
  x.textAlign = "center"; x.font = "400 29px " + FS; x.fillStyle = C.ink2;
  x.fillText("post offices collected", cx, 386);
  /* ---- map, the hero at the centre ---- */
  const rings = kaRings && kaRings.length ? kaRings : null;
  const pts = rings ? rings.flat() : LOCATIONS.map(l => [l.lat, l.lng]);
  let minLa = 90, maxLa = -90, minLn = 180, maxLn = -180;
  pts.forEach(([la, ln]) => { if (la < minLa) minLa = la; if (la > maxLa) maxLa = la; if (ln < minLn) minLn = ln; if (ln > maxLn) maxLn = ln; });
  const k = Math.cos(((minLa + maxLa) / 2) * Math.PI / 180);
  const mh = N0 <= 6 ? 810 : N0 <= 24 ? 850 : 800;
  const mw = 660;
  const sc = Math.min(mw / ((maxLn - minLn) * k), mh / (maxLa - minLa));
  const offX = cx - ((maxLn - minLn) * k * sc) / 2, offY = CY - ((maxLa - minLa) * sc) / 2;
  const P = (la, ln) => [offX + (ln - minLn) * k * sc, offY + (maxLa - la) * sc];
  const halfW = ((maxLn - minLn) * k * sc) / 2, halfH = ((maxLa - minLa) * sc) / 2;
  const outline = rings ? rings.map(r => r.map(([la, ln]) => P(la, ln))) : [];
  if (rings){
    x.save(); x.globalAlpha = .38; x.fillStyle = C.subtle;
    outline.forEach(r => { x.beginPath(); r.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.closePath(); x.fill(); });
    x.restore();
    x.strokeStyle = C.brand; x.lineWidth = 4; x.lineJoin = "round";
    outline.forEach(r => { x.beginPath(); r.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.closePath(); x.stroke(); });
  }
  /* honest fill for the map interior: faint 100 watermark, the road taken
     (visited pins joined in visit order), district names, a compass rose */
  x.save(); x.globalAlpha = .05; x.fillStyle = C.brand; x.textAlign = "center";
  x.font = "700 460px " + FD; x.fillText("100", cx, CY + 160); x.restore();
  const route = LOCATIONS.filter(l => state.visited[l.n])
    .sort((a, b) => String(state.visited[a.n]).localeCompare(String(state.visited[b.n])));
  if (route.length > 1){
    x.save(); x.strokeStyle = C.brand; x.globalAlpha = .45; x.lineWidth = 3;
    x.setLineDash([2, 10]); x.lineCap = "round"; x.beginPath();
    route.forEach((l, i) => { const [px, py] = P(l.lat, l.lng); i ? x.lineTo(px, py) : x.moveTo(px, py); });
    x.stroke(); x.restore();
  }
  if (N0 <= 28){
    const byDist = {};
    route.forEach(l => { (byDist[l.district] = byDist[l.district] || []).push(l); });
    x.save(); x.fillStyle = C.ink2; x.globalAlpha = .6; x.textAlign = "center";
    x.font = "700 21px " + FS;
    Object.entries(byDist).forEach(([d, ls]) => {
      const la = ls.reduce((a, l) => a + l.lat, 0) / ls.length;
      const ln = ls.reduce((a, l) => a + l.lng, 0) / ls.length;
      const [px, py] = P(la, ln);
      x.save(); x.globalAlpha = .85; x.strokeStyle = C.paper; x.lineWidth = 5;
      x.strokeText(d.toUpperCase(), px + 70, py - 18); x.restore();
      x.fillText(d.toUpperCase(), px + 70, py - 18);
    });
    x.restore();
  }
  { const [px, py] = P(17.55, 77.35);
    x.save(); x.translate(px, py); x.strokeStyle = C.brand; x.fillStyle = C.brand; x.globalAlpha = .55;
    x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(0, -30); x.lineTo(8, 6); x.lineTo(0, 0); x.lineTo(-8, 6); x.closePath(); x.fill();
    x.font = "700 22px " + FS; x.textAlign = "center"; x.fillText("N", 0, -44); x.restore(); }
  LOCATIONS.forEach(l => {
    if (state.visited[l.n]) return;
    const [px, py] = P(l.lat, l.lng);
    x.beginPath(); x.arc(px, py, 4.5, 0, 7); x.fillStyle = C.ink2; x.globalAlpha = .35; x.fill(); x.globalAlpha = 1;
  });
  LOCATIONS.forEach(l => {
    if (!state.visited[l.n]) return;
    const [px, py] = P(l.lat, l.lng);
    x.beginPath(); x.arc(px, py, 10.5, 0, 7); x.fillStyle = C.paper; x.fill();
    x.beginPath(); x.arc(px, py, 7.5, 0, 7); x.fillStyle = C.collected; x.fill();
  });
  /* ---- wreath layout: big framed cards filling a perimeter around the map
     and beside the name, as little blank canvas as possible. Slots run around
     the whole card edge (two header corners + a perimeter ring, two rings at
     high counts, hero slots when there are only a few); each stamp takes the
     slot nearest its office's compass direction, then a light relaxation
     settles overlaps without ever covering the header text. ---- */
  const AREA = { l: 44, r: W - 44, t: 64, b: 1696 };
  const keep = [];
  outline.forEach(r => { for (let i = 0; i < r.length; i++){ const a = r[i], b = r[(i + 1) % r.length]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.ceil(d / 14)); for (let j = 0; j < n; j++) keep.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } });
  if (outline.length){
    const path = new Path2D(); outline.forEach(r => { r.forEach(([px, py], i) => i ? path.lineTo(px, py) : path.moveTo(px, py)); path.closePath(); });
    for (let gx = cx - halfW; gx <= cx + halfW; gx += 26) for (let gy = CY - halfH; gy <= CY + halfH; gy += 26) if (x.isPointInPath(path, gx, gy)) keep.push([gx, gy]);
  }
  LOCATIONS.forEach(l => { if (state.visited[l.n]){ const [px, py] = P(l.lat, l.lng); keep.push([px, py]); } });
  /* header keep-out: centre column only, so cards sit beside the name/count */
  const keepRects = [{ l: N0 <= 6 ? 378 : 302, r: N0 <= 6 ? W - 378 : W - 302, t: 56, b: 404 }];
  const pushOutRects = (it) => {
    for (const R of keepRects){
      const dxl = it.x - (R.l - S / 2 - 10), dxr = (R.r + S / 2 + 10) - it.x;
      const dyt = it.y - (R.t - hh / 2 - 10), dyb = (R.b + hh / 2 + 10) - it.y;
      if (dxl > 0 && dxr > 0 && dyt > 0 && dyb > 0){
        const mn = Math.min(dxl, dxr, dyt, dyb);
        if (mn === dyb) it.y = R.b + hh / 2 + 10;
        else if (mn === dxl) it.x = R.l - S / 2 - 10;
        else if (mn === dxr) it.x = R.r + S / 2 + 10;
        else it.y = R.t - hh / 2 - 10;
      }
    }
  };
  /* enlarged cards: hero frames when few, still large at 45 */
  let S = N0 <= 3 ? 380 : N0 <= 4 ? 352 : N0 <= 5 ? 330 : N0 <= 6 ? 308
        : N0 <= 10 ? 292 : N0 <= 18 ? 274 : N0 <= 26 ? 240 : N0 <= 36 ? 202 : 182;
  const ph = Math.round(S * 0.78), cap = Math.round(S * 0.24), hh = ph + cap;
  const items = photos.map((p, i) => { const l = byN[p.n]; const [px, py] = P(l.lat, l.lng); return { p, l, px, py, i }; });
  /* slot generation */
  const perimSlots = (count, l, r, t, b) => {
    if (count <= 0) return [];
    const w = r - l, h = b - t, per = 2 * (w + h), out = [];
    for (let i = 0; i < count; i++){
      let d = per * i / count;
      if (d < w) out.push([l + d, t]);
      else if (d < w + h) out.push([r, t + (d - w)]);
      else if (d < 2 * w + h) out.push([r - (d - w - h), b]);
      else out.push([l, b - (d - 2 * w - h)]);
    }
    return out;
  };
  let slots = [];
  if (N0 <= 6){
    const hero = [[218, 592], [862, 592], [540, 1536], [218, 1448], [862, 1448], [540, 470]];
    const pick = { 1: [2], 2: [0, 1], 3: [0, 1, 2], 4: [0, 1, 3, 4], 5: [0, 1, 3, 4, 2], 6: [0, 1, 3, 4, 2, 5] }[Math.max(N0, 1)] || [0, 1, 2];
    slots = pick.slice(0, N0).map(i => hero[i]);
    if (N0 === 6) slots = [[218, 592], [862, 592], [196, 1010], [884, 1010], [218, 1468], [862, 1468]];
    if (N0 === 5) slots = [[218, 592], [862, 592], [196, 1060], [884, 1060], [540, 1536]];
  } else if (N0 <= 26){
    slots = [[168, 318], [912, 318]].concat(perimSlots(N0 - 2, 168, 912, 528, 1548));
  } else {
    const outer = Math.ceil((N0 - 2) * 0.54), inner = N0 - 2 - outer;
    slots = [[168, 318], [912, 318]]
      .concat(perimSlots(outer, 156, 924, 516, 1560))
      .concat(perimSlots(inner, 262, 818, 624, 1452));
  }
  /* assign stamps to slots by compass direction around the map centre */
  const angOf = (px, py) => Math.atan2(py - CY, px - cx);
  items.forEach(it => { it.a = angOf(it.px, it.py); });
  const slotObjs = slots.map(([sx, sy]) => ({ x: sx, y: sy, a: angOf(sx, sy) }));
  const byA = items.slice().sort((p, q) => p.a - q.a);
  const byS = slotObjs.slice().sort((p, q) => p.a - q.a);
  const angd = (u, v) => { const d = Math.abs(u - v) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
  let bestK = 0, bestC = 1e9;
  for (let kk = 0; kk < Math.max(byA.length, 1); kk++){ let cst = 0; for (let i = 0; i < byA.length; i++) cst += angd(byA[i].a, byS[(i + kk) % byS.length].a); if (cst < bestC){ bestC = cst; bestK = kk; } }
  byA.forEach((it, i) => { const sl = byS[(i + bestK) % byS.length]; it.tx = sl.x; it.ty = sl.y; });
  items.forEach((it, i) => {
    it.x = it.tx + (pcHash(i, 2) - .5) * 26;
    it.y = it.ty + (pcHash(i, 3) - .5) * 26;
    it.rot = (pcHash(i, 4) - .5) * 0.15;
  });
  const m = 2, ov = N0 <= 6 ? 0.88 : 0.70;
  for (let iter = 0; iter < 520; iter++){
    items.forEach(it => { it.x += (it.tx - it.x) * 0.02; it.y += (it.ty - it.y) * 0.02; });
    for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++){
      const A = items[a], B = items[b];
      const dx = B.x - A.x, dy = B.y - A.y, ox = ov * S - Math.abs(dx), oy = ov * hh - Math.abs(dy);
      if (ox > 0 && oy > 0){
        if (ox < oy){ const mv = ox / 2 + .1, sg = dx >= 0 ? 1 : -1; A.x -= sg * mv; B.x += sg * mv; }
        else { const mv = oy / 2 + .1, sg = dy >= 0 ? 1 : -1; A.y -= sg * mv; B.y += sg * mv; }
      }
    }
    items.forEach(it => {
      let bx = 0, by = 0, bp = 0;
      for (let q = 0; q < keep.length; q++){
        const dx = it.x - keep[q][0], dy = it.y - keep[q][1];
        const ox = S / 2 + m - Math.abs(dx), oy = hh / 2 + m - Math.abs(dy);
        if (ox > 0 && oy > 0){
          const p = Math.min(ox, oy);
          if (p > bp){ bp = p; if (ox < oy){ bx = (dx >= 0 ? 1 : -1) * ox; by = 0; } else { bx = 0; by = (dy >= 0 ? 1 : -1) * oy; } }
        }
      }
      /* hero cards may kiss the map edge; only strong intrusions push out */
      it.x += bx * (N0 <= 6 ? 0.12 : 0.8); it.y += by * (N0 <= 6 ? 0.12 : 0.8);
      pushOutRects(it);
      it.x = Math.max(46 + S / 2, Math.min(W - 46 - S / 2, it.x));
      it.y = Math.max(70 + hh / 2, Math.min(1692 - hh / 2, it.y));
    });
  }
  items.forEach(it => { pushOutRects(it);
    it.x = Math.max(46 + S / 2, Math.min(W - 46 - S / 2, it.x));
    it.y = Math.max(70 + hh / 2, Math.min(1692 - hh / 2, it.y)); });
  if (N0 <= 10){
    x.save(); x.fillStyle = C.brand; x.globalAlpha = .34; x.textAlign = "center";
    x.font = "700 25px " + FS;
    try { x.letterSpacing = "7px"; } catch(e){}
    x.save(); x.translate(82, 1010); x.rotate(-Math.PI / 2);
    x.fillText("· KARNATAKA · 100 POST OFFICES · ONE PASSPORT ·", 0, 0); x.restore();
    x.save(); x.translate(W - 82, 1010); x.rotate(Math.PI / 2);
    x.fillText("· COLLECT THE POSTMARK · KEEP THE ROAD ·", 0, 0); x.restore();
    try { x.letterSpacing = "0px"; } catch(e){}
    x.restore();
    x.save(); x.globalAlpha = .32;
    drawPostmark(x, 178, 1010, 70, C.brand);
    drawPostmark(x, W - 178, 1010, 70, C.brand);
    x.restore();
  }
  /* threads under the cards, each tied to its pin */
  if (useThread && items.length && items.length <= 24){
    x.lineCap = "round";
    items.forEach(it => {
      x.beginPath(); x.moveTo(it.x, it.y);
      x.quadraticCurveTo((it.x + it.px) / 2 + (it.y - it.py) * 0.08, (it.y + it.py) / 2 + 24, it.px, it.py);
      x.strokeStyle = C.brand; x.lineWidth = S >= 150 ? 3 : 2; x.globalAlpha = items.length > 10 ? .5 : .8; x.stroke(); x.globalAlpha = 1;
      x.beginPath(); x.arc(it.px, it.py, 15, 0, 7); x.strokeStyle = C.brand; x.lineWidth = 3; x.globalAlpha = .75; x.stroke(); x.globalAlpha = 1;
    });
  }
  /* framed photos, lower cards on top */
  const order = items.slice().sort((a, b) => a.y - b.y);
  for (const it of order){
    x.save(); x.translate(it.x, it.y); x.rotate(it.rot);
    const bx = -S / 2, by = -hh / 2, inset = Math.max(6, Math.round(S * 0.045));
    x.shadowColor = "rgba(40,25,10,.35)"; x.shadowBlur = 13; x.shadowOffsetY = 5;
    x.fillStyle = frameCol; x.fillRect(bx, by, S, hh);
    x.shadowColor = "transparent";
    x.strokeStyle = C.subtle; x.lineWidth = 1.6; x.strokeRect(bx + 3, by + 3, S - 6, hh - 6);
    const userPhoto = it.p.photo && (it.p.photo.thumb || it.p.photo.full);
    if (userPhoto){
      try {
        const bmp = await createImageBitmap(userPhoto);
        x.save(); x.beginPath(); x.rect(bx + inset, by + inset, S - inset * 2, ph - inset); x.clip();
        const q = Math.max((S - inset * 2) / bmp.width, (ph - inset) / bmp.height);
        x.drawImage(bmp, bx + inset - (bmp.width * q - (S - inset * 2)) / 2, by + inset - (bmp.height * q - (ph - inset)) / 2, bmp.width * q, bmp.height * q);
        x.restore();
      } catch(e){ x.fillStyle = C.subtle; x.fillRect(bx + inset, by + inset, S - inset * 2, ph - inset); }
    } else {
      /* no photo pasted for this stamp: a framed name card in postcard-label
         style, never a stock image pretending to be the user's click */
      const ix = bx + inset, iy = by + inset, iw = S - inset * 2, ih = ph - inset;
      x.fillStyle = (it.l.theme && it.l.theme.soft) || C.subtle; x.fillRect(ix, iy, iw, ih);
      x.save(); x.strokeStyle = C.brand; x.globalAlpha = .6; x.lineWidth = 2;
      x.setLineDash([1, 9]); x.lineCap = "round"; x.strokeRect(ix + 9, iy + 9, iw - 18, ih - 18); x.restore();
      x.textAlign = "center"; x.fillStyle = C.brand;
      x.font = "700 " + Math.round(S * 0.34) + "px " + FD;
      x.fillText(String(it.l.n), 0, iy + ih * 0.52);
      x.fillStyle = capInk; x.font = "600 " + Math.round(S * 0.105) + "px " + FD;
      let nm = it.l.name;
      while (x.measureText(nm).width > iw - 24 && nm.length > 6) nm = nm.slice(0, -2);
      if (nm !== it.l.name) nm = nm.slice(0, -1) + "…";
      x.fillText(nm, 0, iy + ih * 0.74);
      x.fillStyle = C.ink2;
      let dsz = Math.round(S * 0.082);
      x.font = "400 " + dsz + "px " + FS;
      const dline = it.l.district + " · " + it.l.pin;
      while (x.measureText(dline).width > iw - 26 && dsz > 11){ dsz -= 1; x.font = "400 " + dsz + "px " + FS; }
      x.fillText(dline, 0, iy + ih * 0.88);
      drawPostmark(x, ix + iw - S * 0.16, iy + S * 0.16, S * 0.11, C.brand);
    }
    x.strokeStyle = "rgba(0,0,0,.18)"; x.lineWidth = 1.2;
    x.strokeRect(bx + inset, by + inset, S - inset * 2, ph - inset);
    if (cap){
      x.fillStyle = capInk; x.textAlign = "center"; x.font = "600 " + Math.round(S * 0.112) + "px " + FD;
      const vd = state.visited[it.l.n];
      const MON2 = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const dateLab = vd ? (+vd.slice(8, 10)) + " " + MON2[+vd.slice(5, 7) - 1] + " " + vd.slice(0, 4) : "";
      const label = userPhoto ? it.l.n + ". " + it.l.name : dateLab; let txt = label;
      while (x.measureText(txt).width > S - 16 && txt.length > 6) txt = txt.slice(0, -2);
      if (txt !== label) txt = txt.slice(0, -1) + "…";
      x.fillText(txt, 0, by + ph + cap * 0.7);
    } else {
      const f = Math.max(13, Math.round(S * 0.17)); x.font = "700 " + f + "px " + FS;
      const tw = x.measureText(String(it.l.n)).width + 12;
      x.fillStyle = "rgba(0,0,0,.62)"; x.fillRect(bx + inset, by + ph - f - 8, tw, f + 7);
      x.fillStyle = "#fff"; x.textAlign = "left"; x.fillText(String(it.l.n), bx + inset + 6, by + ph - 6);
    }
    x.restore();
  }
  /* attested postmark overlapping the lower-right of the wreath */
  x.save(); x.globalAlpha = .38; x.fillStyle = C.paper;
  x.beginPath(); x.arc(W - 152, 1636, 98, 0, 7); x.fill(); x.restore();
  drawAttestedPostmark(x, W - 152, 1636, 94, C);
  /* ---- stats + footer ---- */
  const dists = new Set(LOCATIONS.filter(l => state.visited[l.n]).map(l => l.district)).size;
  const totalD = new Set(LOCATIONS.map(l => l.district)).size;
  const regs = new Set(LOCATIONS.filter(l => state.visited[l.n]).map(l => l.region)).size;
  /* footer block sits fully inside the perforated border (inner edge y=1864,
     outer y=1886): stats, optional capped note, brand, then the site link
     with clear margin above the border */
  x.textAlign = "center";
  [[100 - c, "to go"], [dists + "/" + totalD, "districts"], [regs + "/5", "regions"]].forEach(([v, lab], i) => {
    const sx = W / 2 + (i - 1) * 300;
    x.fillStyle = C.ink; x.font = "600 50px " + FD; x.fillText(String(v), sx, 1754);
    x.fillStyle = C.ink2; x.font = "400 22px " + FS; x.fillText(lab.toUpperCase(), sx, 1782);
  });
  if (capped > 0){
    x.fillStyle = C.ink2; x.font = "italic 400 23px " + FD;
    x.fillText("+" + capped + " more stamps in the passport", cx, 1808);
  }
  x.fillStyle = C.ink; x.font = "700 28px " + FD; x.fillText("STAMPQUEST", cx, 1830);
  x.fillStyle = C.ink2; x.font = "400 19px " + FS;
  x.fillText(EXPORT_LINK, cx, 1854);
  return cv;
}
async function drawMapStoryAuto(withPhotos, useThread){
  const mine = {};
  if (withPhotos) (await recentPhotos(200)).forEach(p => { if (byN[p.n]) mine[p.n] = p; });
  const cards = LOCATIONS.filter(l => state.visited[l.n])
    .sort((a, b) => String(state.visited[b.n]).localeCompare(String(state.visited[a.n])))
    .map(l => ({ n: l.n, photo: mine[l.n] || null }));
  return drawMapPostcard(cards, useThread);
}
async function drawShareCard(withPhotos){
  const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;
  const x=cv.getContext("2d"), C=shareColors();
  const FD='Fraunces,Georgia,serif', FS='DM Sans,system-ui,sans-serif';
  x.fillStyle=C.paper; x.fillRect(0,0,W,H);
  x.strokeStyle=C.subtle; x.lineWidth=3; x.strokeRect(40,40,W-80,H-80);
  const cx=W/2, c=visitedCount();
  /* header block (postmark + title) centred as one unit */
  x.font="700 44px "+FD;
  const titleW = x.measureText("MY PHILATELY JOURNEY").width;
  const hx = cx - (100 + 25 + titleW)/2 + 50, hy=140;
  drawPostmark(x, hx, hy, 50, C.brand);
  x.save(); x.translate(hx,hy); x.rotate(-0.12);
  x.fillStyle=C.brand; x.font="600 34px "+FD; x.textAlign="center"; x.fillText("100",0,12); x.restore();
  x.fillStyle=C.ink; x.font="700 44px "+FD; x.textAlign="left";
  x.fillText("MY PHILATELY JOURNEY", hx+75, hy+15);
  x.textAlign="center";
  const countStr = c+"";
  const restStr = " of 100 post offices collected";
  x.font="400 30px "+FS; x.fillStyle=C.ink2;
  const restW = x.measureText(restStr).width;
  x.font="700 56px "+FD;
  const countW = x.measureText(countStr).width;
  const totalW = countW + restW;
  const startX = cx - totalW/2;
  x.fillStyle=C.brand; x.fillText(countStr, startX + countW/2, 250);
  x.font="400 30px "+FS; x.fillStyle=C.ink2;
  x.textAlign="left"; x.fillText(restStr, startX + countW, 250);
  x.textAlign="center";
  const bw=W-320, barY=285, barH=14;
  x.fillStyle=C.subtle; x.fillRect((W-bw)/2, barY, bw, barH);
  x.fillStyle=C.collected; x.fillRect((W-bw)/2, barY, Math.max(barH, bw*c/100), barH);
  const photos = withPhotos ? await recentPhotos(9) : [];
  const visited = LOCATIONS.filter(l => state.visited[l.n]).sort((a,b)=>b.n-a.n);
  const items = [];
  const showCount = Math.min(9, visited.length);
  for (let i=0; i<showCount; i++){
    const l = visited[i];
    const ph = photos.find(p => p.n === l.n);
    items.push({ n:l.n, name:l.name, photo:ph });
  }
  const pw=260, ph2=205, gapX=30, gapY=48;
  const cols=3, rows=Math.ceil(items.length/cols);
  const tw=cols*pw+(cols-1)*gapX, tx0=cx-tw/2;
  const remaining0 = c - items.length;
  const gridH = rows ? rows*ph2 + (rows-1)*gapY : 0;
  const areaTop = 340, areaBottom = remaining0 > 0 ? 1060 : 1130;
  const ty0 = areaTop + Math.max(0, (areaBottom - areaTop - gridH)/2);
  for (let i=0; i<items.length; i++){
    const r=Math.floor(i/cols), col=i%cols;
    const x0=tx0+col*(pw+gapX), y0=ty0+r*(ph2+gapY);
    if (col===0){
      drawThread(x, tx0-30, y0-15, tx0+tw+30, y0-15, C);
    }
    await drawPolaroid(x, x0, y0, pw, ph2, items[i].photo, items[i].n, items[i].name, C);
  }
  const remaining = remaining0;
  let pillY = ty0 + gridH + 28;
  if (remaining > 0 && items.length > 0){
    const pillText = "+"+remaining+" collected";
    x.font="600 26px "+FS;
    const ptw = x.measureText(pillText).width + 56;
    const pth = 52, px0 = cx - ptw/2, py0 = pillY;
    x.strokeStyle=C.brand; x.lineWidth=2;
    x.beginPath();
    if (x.roundRect) x.roundRect(px0, py0, ptw, pth, pth/2);
    else x.rect(px0, py0, ptw, pth);
    x.stroke();
    x.fillStyle=C.brand; x.textAlign="center";
    x.fillText(pillText, cx, py0 + pth/2 + 9);
  }
  /* footer fixed inside the border (bottom edge H-40): link baseline
     H-112, clear of the frame at every stamp count */
  const fy = H - 150;
  x.font="700 36px "+FD; x.fillStyle=C.ink; x.textAlign="center";
  x.fillText("STAMPQUEST", cx, fy);
  x.font="400 22px "+FS; x.fillStyle=C.ink2;
  x.fillText(EXPORT_LINK, cx, fy+38);
  return cv;
}
let shareFmt = "story";
/* Preview and export must always match the selected format. Every format
   switch and every threads/photos toggle re-renders the preview; a sequence
   token drops stale async renders so rapid switching settles on the last
   selection, never on whichever render happened to finish last. */
let shareRenderSeq = 0;
async function renderSharePreview(){
  const seq = ++shareRenderSeq;
  const fmt = shareFmt;
  const withPhotos = $("sharePhotos").checked;
  const threads = !$("shareThreads") || $("shareThreads").checked;
  try { await document.fonts.ready; } catch(e){}
  const cv = fmt === "story" ? await drawMapStoryAuto(withPhotos, threads)
    : await drawShareCard(withPhotos);
  if (seq !== shareRenderSeq) return null; /* superseded by a newer switch */
  const prev = document.getElementById("sharePreview");
  if (prev){
    prev.innerHTML = "";
    const img = document.createElement("img");
    img.src = cv.toDataURL("image/png");
    img.alt = "Share card preview";
    img.dataset.format = fmt;
    img.style.cssText = "max-width:100%;border-radius:12px;border:1px solid var(--border-subtle)";
    prev.dataset.format = fmt;
    prev.appendChild(img);
    prev.style.display = "block";
  }
  return { cv, fmt };
}
/* Thread lines belong to the Story (map postcard) only: hide the row
   entirely for Post so it never looks like it applies to the journey card. */
function syncShareFmtUI(){
  const row = $("shareThreadsRow");
  if (row) row.style.display = shareFmt === "story" ? "" : "none";
}
document.querySelectorAll("#shareFmt .seg").forEach(b => b.onclick = () => {
  shareFmt = b.dataset.fmt;
  document.querySelectorAll("#shareFmt .seg").forEach(x => x.classList.toggle("on", x === b));
  syncShareFmtUI();
  renderSharePreview();
});
syncShareFmtUI();
["shareThreads", "sharePhotos"].forEach(id => {
  const el = $(id);
  if (el) el.addEventListener("change", () => renderSharePreview());
});
function openShareCard(){
  /* the Share buttons on the milestone and recap screens call this: go to Settings (Share & backup lives there) and build the card */
  switchTab("settings");
  setTimeout(() => { const b = $("btnShare"); if (b){ try { b.scrollIntoView({ block:"center" }); } catch(e){} b.click(); } }, 120);
}
$("btnShare").onclick = async () => {
  /* render fresh through the same path as the preview, so the exported file
     is exactly what the preview shows for the currently selected format */
  let rendered = null;
  while (!rendered) rendered = await renderSharePreview();
  const { cv, fmt } = rendered;
  const blob = await new Promise(r => cv.toBlob(r,"image/png"));
  const fname = fmt === "story" ? "stampquest-map-postcard.png" : "stampquest-journey.png";
  const file = new File([blob], fname, {type:"image/png"});
  const url = "https://" + EXPORT_LINK + "/";
  if (navigator.canShare && navigator.canShare({ files:[file] })){
    try{ await navigator.share({ files:[file], title:"My StampQuest journey", text:"I've collected "+visitedCount()+" of 100 Karnataka Philately Passport stamps! "+url }); return; }
    catch(e){ if (e && e.name === "AbortError") return; }
  }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=fname; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
  toast(t("toast.downloaded"));
};

/* export / import */
$("btnExport").onclick = () => {
  const blob = new Blob([JSON.stringify({ app:"stampquest", v:1, exported:new Date().toISOString(), state }, null, 1)], {type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="stampquest-backup.json"; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000); toast(t("toast.exported"));
};
$("fileImport").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  if (f.size > 2 * 1024 * 1024){ toast(t("toast.backup_too_big")); e.target.value = ""; return; }
  const r = new FileReader();
  r.onload = () => { try{
      const j = JSON.parse(r.result); const s = j.state || j;
      // validate: visited/planned must be plain objects with keys 1-100 and date-string values
      const bad = t("toast.invalid");
      if (!s || typeof s !== "object" || Array.isArray(s)){ toast(bad); return; }
      const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
      const keyOk = (k) => { const n = +k; return Number.isInteger(n) && n >= 1 && n <= 100; };
      /* visited maps office number -> "YYYY-MM-DD"; planned maps office number -> true (not a date) */
      if (!isObj(s.visited) || !Object.entries(s.visited).every(([k,v]) => keyOk(k) && typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) && !isNaN(Date.parse(v)))){ toast(bad); return; }
      if (s.planned === undefined || s.planned === null) s.planned = {};
      if (!isObj(s.planned) || !Object.keys(s.planned).every(keyOk)){ toast(bad); return; }
      if (s.milestones !== undefined && !Array.isArray(s.milestones)) s.milestones = [];
      Object.keys(s.planned).forEach(k => { s.planned[k] = true; });
      const curV = Object.keys(state.visited).length;
      const newV = Object.keys(s.visited).length;
      if (!confirm(t("confirm.import", {a:curV, b:newV}))) return;
      // keep previous state for Undo
      const prev = JSON.parse(JSON.stringify({ visited:state.visited, planned:state.planned, theme:state.theme, milestones:state.milestones, pinned:state.pinned || [], lang:state.lang }));
      state.visited = s.visited || {}; state.planned = s.planned || {};
      Object.keys(state.visited).forEach(k => delete state.planned[k]);
      if (s.theme === "light" || s.theme === "dark") state.theme = s.theme; state.milestones = s.milestones || [];
      /* favorites + language round-trip; sharePhotos is never imported, sharing stays this device's choice */
      if (Array.isArray(s.pinned)) state.pinned = s.pinned.filter(n => Number.isInteger(n) && n >= 1 && n <= 100).slice(0, 3);
      if (s.lang === "en" || s.lang === "kn") state.lang = s.lang;
      save(); applyTheme(); applyLang(); LOCATIONS.forEach(l => refreshMarker(l.n));
      renderProgress(); renderGrid(); renderDistricts(); renderPhotoMeter(); renderFavs(); renderRecent();
      rivalSync();
      toast(t("toast.imported"), () => {
        state.visited = prev.visited; state.planned = prev.planned;
        state.theme = prev.theme; state.milestones = prev.milestones;
        state.pinned = prev.pinned; state.lang = prev.lang;
        save(); applyTheme(); applyLang(); LOCATIONS.forEach(l => refreshMarker(l.n));
        renderProgress(); renderGrid(); renderDistricts(); renderFavs(); renderRecent();
      });
    }catch(err){ console.error("import:", err && err.message); toast(t("toast.unreadable_file")); } e.target.value = ""; };
  r.readAsText(f);
});

/* ================= saved ================= */
const POSTBOX = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" style="stroke:var(--brand)" stroke-width="1.8" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M4 8a8 5 0 0 1 16 0"/><rect x="10" y="3.5" width="4" height="3" rx="1"/><path d="M9 19v2M15 19v2"/></svg>';
/* ================= settings ================= */
$("themeToggle").addEventListener("change", e => { state.theme = e.target.checked ? "dark" : "light"; save(); applyTheme(); });
$("langToggle").addEventListener("change", e => {
  state.lang = e.target.checked ? "kn" : "en"; save(); applyLang();
});
$("sharePhotosToggle").addEventListener("change", e => {
  state.sharePhotos = e.target.checked; save();
  if (state.sharePhotos){ rivalSync(); toast(t("toast.share_on")); }
  else { rivalQueuePhotoDelete(); toast(t("toast.share_off")); } /* deletes shared copies; queued + retried if offline */
});
function applyLang(){
  const kn = state.lang === "kn";
  $("langToggle").checked = kn;
  document.documentElement.lang = kn ? "kn" : "en";
  // static HTML via data-i18n attributes
  // SAFETY: skip elements containing form controls (input/button/select/textarea)
  // to avoid wiping toggle switches and buttons
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el.querySelector("input,button,select,textarea")) return;
    el.innerHTML = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.getAttribute("data-i18n-ph"));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    el.title = t(el.getAttribute("data-i18n-title"));
  });
  // nav labels (keep SVG icons)
  const navKeys = ["nav.explore","nav.circuits","nav.passport","nav.rivals","nav.settings"];
  document.querySelectorAll("#nav button").forEach((b, i) => {
    const svg = b.querySelector("svg");
    b.innerHTML = "";
    if (svg) b.appendChild(svg);
    b.appendChild(document.createTextNode(t(navKeys[i])));
  });
  // re-render dynamic content
  if (typeof renderGrid === "function") renderGrid();
  if (typeof renderDistricts === "function") renderDistricts();
  if (typeof renderRivals === "function" && rivalProfile) renderRivals(true);
  if (typeof renderPhotoMeter === "function") renderPhotoMeter();
  if (typeof renderRecent === "function") renderRecent();
  if (typeof refreshTermBanner === "function") refreshTermBanner();
}
function dispName(l){ return (state.lang === "kn" && l.kn_name) ? l.kn_name : l.name; }
    $("btnReset").onclick = async () => {
  const vCount = Object.keys(state.visited).length;
  const photoCount = await photoCountAll().catch(()=>0);
  const photoMsg = photoCount > 0 ? " "+t("confirm.kept_photos", {n:photoCount}) : "";
  if (!confirm(t("confirm.reset", {n:vCount})+photoMsg)) return;
  if (!confirm(t("confirm.reset_final"))) return;
  let delPhotos = false;
  if (photoCount > 0){
    delPhotos = confirm(t("confirm.delete_photos", { n: photoCount }));
  }
  state.visited = {}; state.planned = {}; state.milestones = []; save();
  if (delPhotos){ await photoClearAll().catch(()=>{}); if (typeof rivalRemovePhotos === "function") await rivalRemovePhotos().catch(()=>{}); }
  LOCATIONS.forEach(l => refreshMarker(l.n));
  renderProgress(); renderGrid(); renderDistricts(); renderPhotoMeter();
  toast(delPhotos ? t("toast.reset_photos") : t("toast.reset_kept"));
};

/* ================= rivals (Supabase leaderboard + friend codes) ================= */
// Fill these in from your Supabase project dashboard (Settings → API)
const SB_URL = "https://cpygucvkxnvghpxyqqjr.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNweWd1Y3ZreG52Z2hweHlxcWpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIxMTU4NTQsImV4cCI6MjEwNzY5MTg1NH0.28JaSAVtjzjPwLm93E4ToOzYU75Q1DkG0rkihE3Rm44";
let sb = null, rivalUser = null, rivalProfile = null;

function sbReady(){ return !!(SB_URL && SB_KEY && window.supabase); }
/* supabase-js loads lazily so the critical path stays light (~108KB off first view) */
function loadSupabase(){
  return new Promise(res => {
    if (window.supabase){ res(true); return; }
    const sc = document.createElement("script");
    sc.src = "vendor/supabase-js.js";
    sc.onload = () => res(!!window.supabase);
    sc.onerror = () => res(false);
    document.head.appendChild(sc);
  });
}
function initSupabase(){
  if (!sbReady()) return false;
  if (!sb) sb = window.supabase.createClient(SB_URL, SB_KEY);
  return true;
}
// compress a photo blob to ~400px JPEG for leaderboard sharing
function compressForShare(blob){
  return new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 400 / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      cv.toBlob(b => res(b), "image/jpeg", 0.75);
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => res(null);
    img.src = URL.createObjectURL(blob);
  });
}
/* Rivals is FULLY opt-in: nothing (no account, no profile, no sync) happens until
   the user taps "Join". They appear on the leaderboard only after they ALSO tap
   "Upload my progress" (rivalUpload), which creates their progress row. */
function rivalsJoined(){ try { return localStorage.getItem("sq_rivals_joined") === "1"; } catch(e){ return false; } }
function rivalsUploaded(){ try { return localStorage.getItem("sq_rivals_uploaded") === "1"; } catch(e){ return false; } }
/* load the supabase-js library only (no auth, no user data) so the public
   leaderboard stays viewable without joining */
async function rivalEnsureLib(){
  if (!(await loadSupabase())) return false;
  return initSupabase();
}
/* silent restore of a previous explicit join: reads session + profile only,
   never creates anything and never syncs */
let rivalRestoring = null;
function rivalRestore(){
  if (!rivalsJoined() || rivalUser) return Promise.resolve();
  if (rivalRestoring) return rivalRestoring;
  rivalRestoring = (async () => {
    try {
      if (!(await rivalEnsureLib())) return; /* library not available right now (offline): keep the join flags */
      const { data: { session }, error: sErr } = await sb.auth.getSession();
      if (sErr) { console.warn("rivals restore:", sErr.message); return; } /* transient: keep flags, retry later */
      if (!session) throw new Error("no session");
      const { data: prof, error: pErr } = await sb.from("profiles").select("*").eq("id", session.user.id).maybeSingle();
      /* a network or server error is NOT "no profile". The old code treated every failure as "you never joined"
         and wiped sq_rivals_joined / sq_rivals_uploaded, so opening the app on a flaky connection silently
         stopped syncing until the person joined and uploaded all over again. */
      if (pErr) { console.warn("rivals restore:", pErr.message); return; }
      if (!prof) throw new Error("no profile");
      rivalUser = session.user;
      rivalProfile = prof;
      try { localStorage.setItem("sq_rivals_ever_joined", "1"); } catch(e){}
      renderRivalProfile();
    } catch(e){
      /* definitive answers only: the server says there is no session / no profile */
      console.warn("rivals restore:", e.message);
      try { localStorage.removeItem("sq_rivals_joined"); localStorage.removeItem("sq_rivals_uploaded"); localStorage.removeItem("sq_rivals_synced_sig"); } catch(_){}
      rivalUser = null; rivalProfile = null;
    } finally { rivalRestoring = null; }
  })();
  return rivalRestoring;
}
/* make sure the account is loaded in this session (the Rivals tab used to be the only place that did it,
   so after a reload nothing synced until the tab was opened) */
async function rivalEnsureUser(){
  if (rivalUser && sb) return true;
  if (!rivalsJoined()) return false;
  await rivalRestore();
  return !!(rivalUser && sb);
}
/* explicit opt-in: create (or adopt) the anonymous identity + profile.
   No progress sync here: the user is NOT on the leaderboard yet. */
async function rivalJoin(){
  const btn = $("rivalJoinBtn");
  if (btn) btn.disabled = true;
  try {
    if (!(await rivalEnsureLib())){ toast(t("rivals.join_failed")); return; }
    const { data: { session } } = await sb.auth.getSession();
    if (session) rivalUser = session.user;
    else {
      const { data, error } = await sb.auth.signInAnonymously();
      if (error) throw error;
      rivalUser = data.user;
    }
    // load or create profile (adopts a pre-existing one from the old auto behavior)
    let { data: prof } = await sb.from("profiles").select("*").eq("id", rivalUser.id).maybeSingle();
    if (!prof){
      let code = null;
      try { const r = await sb.rpc("gen_friend_code"); code = r && r.data; } catch(e){}
      if (!code || typeof code !== "string") code = Math.random().toString(36).slice(2,8).toUpperCase(); /* supabase returns {error}, it does not throw */
      const { data: np, error } = await sb.from("profiles").insert({ id: rivalUser.id, friend_code: code }).select().single();
      if (error) throw error;
      prof = np;
    }
    rivalProfile = prof;
    try { localStorage.setItem("sq_rivals_joined", "1"); localStorage.setItem("sq_rivals_ever_joined", "1"); localStorage.removeItem("sq_rivals_dropped"); } catch(e){}
    renderRivalProfile();
    renderRivalJoinState();
    // one-time cleanup: photos uploaded before sharing became opt-in
    try {
      if (!state.sharePhotos && !localStorage.getItem("sq_photo_cleanup")){
        await rivalRemovePhotos();
        localStorage.setItem("sq_photo_cleanup", "1");
      }
    } catch(e){}
    toast(t("rivals.joined_toast"));
  } catch(e){ console.warn("rivals join:", e.message); toast(t("rivals.join_failed")); }
  finally { if (btn) btn.disabled = false; }
}
/* explicit upload: push the stamp count (and any pending shared photos) so the
   user appears on the leaderboard. Background sync stays off until this runs. */
async function rivalUpload(){
  const btn = $("rivalUploadBtn");
  if (btn) btn.disabled = true;
  try {
    if (!navigator.onLine){ toast(t("rivals.upload_failed")); return; }
    if (!(await rivalEnsureUser())){ toast(t("rivals.upload_failed")); return; }
    /* must-rejoin flip: a dropped account must join again before uploading */
    if (!RIVAL_AUTO_RETURN && rivalDroppedMarker()){ toast(t("rivals.removed_note")); renderRivalJoinState(); return; }
    const ok = await doRivalSync(true);
    if (ok){
      try { localStorage.setItem("sq_rivals_uploaded", "1"); } catch(e){}
      renderRivalJoinState();
      toast(t("rivals.uploaded_toast"));
      renderRivals(true);
    } else {
      toast(t("rivals.upload_failed"));
    }
  } finally { if (btn) btn.disabled = false; }
}
/* single owner of join/upload/profile visibility in the Rivals tab */
function renderRivalJoinState(){
  /* terminated accounts show the terminated card instead of the join panel */
  const termd = rivalTerminatedDate();
  const termCard = $("rivalTerminated");
  if (termCard){
    termCard.style.display = termd ? "block" : "none";
    if (termd) $("rivalTerminatedBody").textContent = t("term.terminated_body", { date: termd });
  }
  const joined = !!(rivalUser && rivalProfile);
  const uploaded = joined && rivalsUploaded();
  /* must-rejoin flip: a dropped self is treated as not joined until they join again */
  const droppedSelf = !RIVAL_AUTO_RETURN && joined && uploaded && rivalProfile && !rivalIsActive(state.visited, rivalProfile.created_at);
  const effJoined = joined && !termd && !droppedSelf;
  const effUploaded = effJoined && uploaded;
  const restoring = rivalsJoined() && !rivalUser && !termd; /* joined earlier, account not loaded yet (slow/offline): do not offer Join again */
  $("rivalJoinPanel").style.display = (termd || effJoined || restoring) ? "none" : "block";
  $("rivalProfile").style.display = effJoined ? "block" : "none";
  $("rivalAdd").style.display = effJoined ? "block" : "none";
  $("rivalFriendsHead").style.display = effJoined ? "block" : "none";
  $("rivalFriends").style.display = effJoined ? "block" : "none";
  $("rivalUploadPanel").style.display = (effJoined && !effUploaded) ? "block" : "none";
  $("rivalLiveNote").style.display = (effJoined && effUploaded) ? "block" : "none";
}
function renderRivalProfile(){
  /* visibility is owned by renderRivalJoinState(); this only fills content */
  if (!rivalProfile) return;
  const card = $("rivalProfile");
  $("rivalAvatar").textContent = (rivalProfile.display_name || t("rivals.collector")).slice(0,1).toUpperCase();
  $("rivalName").textContent = rivalProfile.display_name || t("rivals.collector");
  $("rivalCode").textContent = t("rivals.your_code", { code: rivalProfile.friend_code });
  $("rivalNameInput").value = rivalProfile.display_name || "";
  if (typeof renderRivalEmailState === "function") renderRivalEmailState();
}
$("rivalJoinBtn").onclick = () => rivalJoin();
$("rivalUploadBtn").onclick = () => rivalUpload();
/* fully opt out: delete profile (progress + friend links cascade), shared photos,
   sign out, clear flags. Server deletes are best-effort (offline-safe): the local
   opt-out always applies. */
async function rivalLeave(){
  if (!rivalUser || !rivalProfile) return;
  if (!confirm(t("rivals.leave_confirm"))) return;
  const btn = $("rivalLeaveBtn");
  if (btn) btn.disabled = true;
  const uid = rivalUser.id;
  try {
    if (sb){
      const photosGone = await rivalRemovePhotos().catch(() => false);
      if (!photosGone){ if (btn) btn.disabled = false; toast(t("toast.del_fail")); return; } /* do not orphan shared photos by deleting the profile first */
      /* supabase-js returns {error} instead of throwing; the old code ignored it and said "You left" while the profile stayed public */
      let delErr = null;
      try { const r = await sb.from("profiles").delete().eq("id", uid); delErr = r && r.error; } catch(e){ delErr = e; }
      if (delErr){
        console.warn("leave: profile", delErr.message);
        if (btn) btn.disabled = false;
        toast(t("toast.del_fail"));
        return;
      }
      try { await sb.auth.signOut(); } catch(e){}
    }
  } catch(e){ console.warn("rivals leave:", e.message); }
  try {
    localStorage.removeItem("sq_rivals_joined");
    localStorage.removeItem("sq_rivals_uploaded");
    localStorage.removeItem("sq_rivals_synced_sig");
    localStorage.removeItem("sq_photo_cleanup");
    localStorage.removeItem("sq_shared_photos");
    localStorage.removeItem("sq_photo_delete_pending");
    localStorage.removeItem("sq_rivals_ever_joined");
    localStorage.removeItem("sq_rivals_dropped");
  } catch(_){}
  rivalUser = null; rivalProfile = null;
  renderRivalJoinState();
  renderRivals(true);
  if (btn) btn.disabled = false;
  toast(t("rivals.left_toast"));
}
{ const _rlb = $("rivalLeaveBtn"); if (_rlb) _rlb.onclick = () => rivalLeave(); }
$("rivalCopyCode").onclick = () => {
  if (!rivalProfile) return;
  navigator.clipboard.writeText(rivalProfile.friend_code).then(() => toast(t("toast.copied")));
};
$("rivalSaveName").onclick = async () => {
  const name = $("rivalNameInput").value.trim().slice(0, 24) || t("rivals.collector");
  const { error } = await sb.from("profiles").update({ display_name: name }).eq("id", rivalUser.id);
  if (!error){ rivalProfile.display_name = name; renderRivalProfile(); toast(t("toast.saved")); }
};
// link email to anonymous account (converts to permanent, keeps friend code + progress)
$("rivalLinkEmail").onclick = async () => {
  const email = $("rivalEmailInput").value.trim();
  if (!email || !email.includes("@")){ toast(t("toast.email_invalid")); return; }
  const { error } = await sb.auth.updateUser({ email }, { emailRedirectTo: location.origin + location.pathname });
  if (error){ toast("Could not send link: " + error.message); return; }
  toast(t("toast.email_sent"));
};
function renderRivalEmailState(){
  const row = $("rivalEmailRow"), note = $("rivalEmailNote");
  if (!row) return;
  const email = rivalUser && rivalUser.email;
  if (email){
    row.style.display = "none";
    note.textContent = t("rivals.signed_in", { email: email });
  } else {
    row.style.display = "flex";
  }
}
// sync visited array + new photos to Supabase (debounced)
let syncT = 0, syncRunning = false, syncAgain = false;
/* Auto-sync bookkeeping: remember the exact local progress last pushed to the
   server, so opening the app (or returning to the foreground / back online)
   can tell whether anything is unsynced and push it without a tap. Stamps
   marked offline used to sit unsynced indefinitely if the app was closed
   before the connection returned: the online event never fires on a fresh
   open, and nothing else retried until the next stamp was marked. */
function rivalProgressSig(){
  return Object.keys(state.visited).map(Number).filter(n => n >= 1 && n <= 100)
    .sort((a,b) => a - b).map(n => n + ":" + state.visited[n]).join(",");
}
function rivalSyncDirty(){
  /* only users already on the leaderboard auto-sync; join alone still does
     not put anyone on the board, the first Upload tap stays explicit */
  if (!rivalsJoined() || !rivalsUploaded()) return false;
  try { return localStorage.getItem("sq_rivals_synced_sig") !== rivalProgressSig(); }
  catch(e){ return false; }
}
function rivalSync(){
  /* background count sync runs ONLY for users who joined AND uploaded */
  if (!rivalsJoined() || !rivalsUploaded()) return;
  clearTimeout(syncT);
  syncT = setTimeout(() => { doRivalSync(); }, 1500);
}
/* progress goes up whenever the person is joined + uploaded; photos go up ONLY while Share stamp photos is on.
   Every Supabase call returns {error} instead of throwing, so each one is checked: the old code ignored the
   upsert result, which made "Upload my progress" report success (and flip sq_rivals_uploaded) when nothing saved. */
async function doRivalSync(force){
  if (syncRunning){ syncAgain = true; return false; }
  syncRunning = true;
  try {
    /* must-rejoin flip: background syncs stay blocked while a dropped marker is
       set; only an explicit re-upload (force) after rejoining may sync again */
    if (!force && !RIVAL_AUTO_RETURN && rivalDroppedMarker()) return false;
    if (!navigator.onLine) return false; /* offline-first: stamps are already saved locally; sync retries on the next change or when back online */
    if (!(await rivalEnsureUser())) return false;
    const sigAtSync = rivalProgressSig();
    const visited = Object.keys(state.visited).map(Number).filter(n => n >= 1 && n <= 100);
    /* All Time = max collected: never let an un-mark or a smaller imported backup lower the stamps already
       on the server. The count array is the union with what is stored; the dated record (This Week) is
       always exactly what is on this device. */
    try {
      const { data: cur } = await sb.from("progress").select("visited").eq("user_id", rivalUser.id).maybeSingle();
      if (cur && Array.isArray(cur.visited)) cur.visited.forEach(n => { if (n >= 1 && n <= 100 && !visited.includes(n)) visited.push(n); });
    } catch(e){}
    visited.sort((a,b) => a - b);
    const visited_dates = {};
    visited.forEach(n => { visited_dates[n] = state.visited[n]; });
    const row = { user_id: rivalUser.id, visited, visited_dates, updated_at: new Date().toISOString() };
    let { error } = await sb.from("progress").upsert(row);
    if (error && /visited_dates/i.test(error.message || "")){
      /* the weekly-leagues migration has not been applied on this project: still sync the stamp count */
      delete row.visited_dates;
      ({ error } = await sb.from("progress").upsert(row));
    }
    if (error){ console.warn("rival sync:", error.message); return false; }
    /* progress is on the server: record what was pushed so the next app open
       knows there is nothing unsynced. A failed sync leaves the old signature
       in place, so the retry happens silently on the next mark/open/online. */
    try { localStorage.setItem("sq_rivals_synced_sig", sigAtSync); } catch(e){}
    if (state.sharePhotos) await rivalSharePhotos();
    checkCompletion().catch(()=>{});
    return true;
  } catch(e){ console.warn("rival sync:", e.message); return false; }
  finally {
    syncRunning = false;
    if (syncAgain){ syncAgain = false; rivalSync(); }
  }
}
async function rivalSharePhotos(){
  /* Share OFF is absolute: no photo ever uploads while the toggle is off,
     whatever triggered the sync. While ON, every sync (mark, open,
     foreground, reconnect, toggle-on) uploads whatever is still unshared,
     and a failed upload leaves the flag unset so the next trigger retries. */
  if (!state.sharePhotos) return;
  /* upload photos not yet shared (tracked in localStorage) */
  let shared = {};
  try { shared = JSON.parse(localStorage.getItem("sq_shared_photos") || "{}"); } catch(e){}
  const photos = await photoGetAll().catch(() => []);
  for (const p of photos){
    if (shared[p.n] || !p.full) continue;
    const small = await compressForShare(p.full);
    if (!small) continue;
    const path = rivalUser.id + "/" + p.n + ".jpg";
    const { error } = await sb.storage.from("quest-photos").upload(path, small, { upsert: true, contentType: "image/jpeg" });
    if (!error) shared[p.n] = 1;
    else console.warn("photo share:", error.message);
  }
  try { localStorage.setItem("sq_shared_photos", JSON.stringify(shared)); } catch(e){}
}
window.addEventListener("online", () => { rivalSync(); rivalRetryPhotoDelete(); });
/* installed PWAs often resume without a reload, which is the same "app open"
   moment for unsynced stamps: push them when the app comes back to front.
   Share-on users also sync so a photo taken offline still goes up. */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && navigator.onLine){ rivalRetryPhotoDelete(); if (rivalSyncDirty() || (state.sharePhotos && rivalsJoined() && rivalsUploaded())) rivalSync(); }
});
// delete shared photo copies from Supabase storage; ns omitted = all
async function rivalRemovePhotos(ns){
  if (!sbReady() || !rivalUser) return false;
  try {
    let targets = ns;
    if (!targets){
      const { data: files, error } = await sb.storage.from("quest-photos").list(rivalUser.id, { limit: 200 });
      if (error) throw error;
      targets = (files || []).map(f => parseInt(f.name)).filter(n => !isNaN(n));
    }
    if (!targets.length) return true;
    const paths = targets.map(n => rivalUser.id + "/" + n + ".jpg");
    const { error } = await sb.storage.from("quest-photos").remove(paths);
    if (error) throw error;
    let shared = {};
    try { shared = JSON.parse(localStorage.getItem("sq_shared_photos") || "{}"); } catch(e){}
    targets.forEach(n => delete shared[n]);
    localStorage.setItem("sq_shared_photos", JSON.stringify(shared));
    return true;
  } catch(e){
    toast(t("toast.del_fail"));
    return false;
  }
}
/* Toggle-off deletion must not silently fail offline: remember the intent and
   retry on reconnect/foreground/open until the shared copies are gone, so the
   privacy note ("turning it off deletes the shared copies") stays true. */
async function rivalQueuePhotoDelete(){
  try { localStorage.setItem("sq_photo_delete_pending", "1"); } catch(e){}
  if (!rivalsJoined()){ try { localStorage.removeItem("sq_photo_delete_pending"); } catch(e){} return; } /* never joined: nothing was ever uploaded */
  if (!navigator.onLine) return;
  const ok = await rivalEnsureUser().catch(() => false);
  if (!ok) return; /* session not restored yet: pending flag retries on next trigger */
  if (await rivalRemovePhotos()){ try { localStorage.removeItem("sq_photo_delete_pending"); } catch(e){} }
}
function rivalRetryPhotoDelete(){
  try {
    if (!state.sharePhotos && localStorage.getItem("sq_photo_delete_pending")) rivalQueuePhotoDelete();
  } catch(e){}
}
/* ================= Rivals lifecycle rules (preview only, NOT shipped) =================
   Rule 1, weekly inactivity: a Rivals member with no stamp collected in a rolling
   7-day window drops off the leaderboard and friends lists. New joiners get 7 days
   grace from the day they joined (profiles.created_at). The drop is a soft filter
   computed at render time from visited_dates, so nothing is deleted.
   Rule 2, completion: at 100/100 the account is terminated 5 days after the 100th
   stamp, with a sci-fi warning + backup nudge until then. Server-side deletion only;
   local stamps and photos on the device are never touched. */
const RIVAL_INACTIVE_DAYS = 7;
const RIVAL_COMPLETE_GRACE_DAYS = 5;
/* Return behavior (Rule 1). true = dropped members come back automatically when they
   collect a new stamp and sync (current default, user-confirmed). Flip to false for
   must-rejoin: a dropped member stays dropped until they tap Join Rivals again, and
   background syncs stay blocked while the dropped marker is set. One-line flip. */
const RIVAL_AUTO_RETURN = true;

function rivalDayNum(d){
  const p = String(d || "").split("-");
  if (p.length !== 3) return null;
  const ms = Date.UTC(+p[0], +p[1] - 1, +p[2]);
  return isNaN(ms) ? null : Math.floor(ms / 86400000);
}
function rivalTodayNum(){
  const n = new Date();
  return Math.floor(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 86400000);
}
function rivalLastStampNum(visitedDates){
  if (!visitedDates) return null;
  let best = null;
  Object.values(visitedDates).forEach(d => {
    const n = rivalDayNum(d);
    if (n !== null && (best === null || n > best)) best = n;
  });
  return best;
}
/* Active = a stamp collected inside the rolling 7-day window, or still inside the
   7-day grace from joining. fallbackDay is a day-number used when no stamp dates
   exist at all (rows synced before visited_dates existed): the progress updated_at
   date. Pass null to skip the fallback. */
function rivalIsActive(visitedDates, joinedAt, fallbackDay){
  const today = rivalTodayNum();
  const last = rivalLastStampNum(visitedDates);
  if (last !== null && today - last < RIVAL_INACTIVE_DAYS) return true;
  if (last === null && fallbackDay !== null && fallbackDay !== undefined && today - fallbackDay < RIVAL_INACTIVE_DAYS) return true;
  if (joinedAt){
    const j = rivalDayNum(String(joinedAt).slice(0, 10));
    if (j !== null && today - j < RIVAL_INACTIVE_DAYS) return true;
  }
  return false;
}
function rivalTerminatedDate(){ try { return localStorage.getItem("sq_rivals_terminated"); } catch(e){ return null; } }
/* Set when the user joins Rivals and cleared only when the account is deleted
   (leave / termination). Unlike sq_rivals_joined, a failed session restore does
   not clear it, so the completion warning survives an expired session. */
function rivalEverJoined(){ try { return localStorage.getItem("sq_rivals_ever_joined") === "1"; } catch(e){ return false; } }
function rivalDroppedMarker(){ try { return localStorage.getItem("sq_rivals_dropped"); } catch(e){ return null; } }
function rivalSetDroppedMarker(){
  try { localStorage.setItem("sq_rivals_dropped", todayYMD()); } catch(e){}
}
function rivalClearDroppedMarker(){ try { localStorage.removeItem("sq_rivals_dropped"); } catch(e){} }

/* ---- Rule 2: completion termination ---- */
function rivalCompletionDate(visitedDates){
  if (!visitedDates) return null;
  const dates = Object.values(visitedDates).filter(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d));
  if (!dates.length) return null;
  return dates.sort()[dates.length - 1];
}
function rivalTermDeadlineMs(completionDate){
  const p = completionDate.split("-");
  const d = new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59, 999);
  d.setDate(d.getDate() + RIVAL_COMPLETE_GRACE_DAYS);
  return d.getTime();
}
function rivalTermDeadlineDate(completionDate){
  return localYMD(new Date(rivalTermDeadlineMs(completionDate)));
}
function rivalTermState(){
  if (visitedCount() < 100) return null;
  const comp = rivalCompletionDate(state.visited);
  if (!comp) return null;
  const deadline = rivalTermDeadlineMs(comp);
  return { completion: comp, deadlineDate: rivalTermDeadlineDate(comp), deadline, overdue: Date.now() > deadline };
}
let termTimer = null;
function termCountdownText(deadline){
  let ms = deadline - Date.now();
  if (ms < 0) ms = 0;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  const pad = n => String(n).padStart(2, "0");
  return (d > 0 ? t("term.days_left", { n: d }) + "  " : "") + pad(h) + ":" + pad(m) + ":" + pad(sec);
}
function stopTermTimer(){ if (termTimer){ clearInterval(termTimer); termTimer = null; } }
/* Measure the banner and shift the tab views down by its height so no content
   hides behind it; also re-fits the map, which caches its size. */
function termSizeFix(){
  const b = $("termBanner"); if (!b) return;
  if (b.style.display !== "none") document.body.style.setProperty("--termH", b.offsetHeight + "px");
  setTimeout(()=>{ try{ if (typeof map !== "undefined" && map) map.invalidateSize(); }catch(e){} }, 60);
}
window.addEventListener("resize", () => { if (document.body.classList.contains("has-term")) termSizeFix(); });
function renderTermBanner(st){
  const b = $("termBanner"); if (!b) return;
  if (!st){ b.style.display = "none"; stopTermTimer(); document.body.classList.remove("has-term"); document.body.style.removeProperty("--termH"); termSizeFix(); return; }
  b.style.display = "block";
  if (!st.overdue){ try { localStorage.setItem("sq_term_warned", "1"); } catch(e){} }
  $("termBody").textContent = t("term.body", { date: st.deadlineDate });
  const tick = () => {
    const cd = $("termCountdown"); if (!cd) return;
    cd.textContent = termCountdownText(st.deadline);
    if (Date.now() > st.deadline){ stopTermTimer(); checkCompletion().catch(()=>{}); }
  };
  tick();
  stopTermTimer();
  termTimer = setInterval(tick, 1000);
  document.body.classList.add("has-term");
  termSizeFix();
}
function refreshTermBanner(){ renderTermBanner(rivalTermState()); }
/* Runs on app open and after every successful sync. Shows the warning while the
   5-day grace is running; once it is over, deletes the server account (profile,
   progress + friend links cascade, shared photos) via the same steps as the
   manual opt-out. Local stamps and photos are never touched. */
let termChecking = false;
async function checkCompletion(){
  /* renderTermBanner() ticks once immediately and, when the deadline has passed, the tick calls checkCompletion()
     again, which renders the banner again... Without this guard an overdue account fanned out into an endless
     chain of concurrent checks (dozens of storage list calls, repeated prompts). */
  if (termChecking) return;
  termChecking = true;
  try { await checkCompletionOnce(); } finally { termChecking = false; }
}
async function checkCompletionOnce(){
  const st = rivalTermState();
  /* The warning shows whenever the user completed 100/100 and ever had a Rivals
     account. The ever-joined marker survives an expired session (a failed
     restore clears the joined flag), so the banner cannot vanish just because
     termination could not run yet: it stays up and retries on the next open. */
  if (!st || (!rivalsJoined() && !rivalEverJoined())){ renderTermBanner(null); return; }
  renderTermBanner(st);
  if (!st.overdue) return;
  if (!(await rivalEnsureLib())) return;
  if (!rivalUser){ await rivalRestore().catch(()=>{}); }
  if (!rivalUser || !rivalProfile) return;
  /* backup-export warning first: if this device never showed the 5-day warning (app not opened during the
     window), offer the export before the account is deleted */
  let warned = false; try { warned = localStorage.getItem("sq_term_warned") === "1"; } catch(e){}
  if (!warned){
    try { localStorage.setItem("sq_term_warned", "1"); } catch(e){}
    if (confirm(t("term.export_first"))){ const b = $("btnExport"); if (b) b.click(); }
  }
  await rivalTerminateAccount();
}
async function rivalTerminateAccount(){
  if (!rivalUser || !rivalProfile || !sb) return false;
  const uid = rivalUser.id;
  try {
    try { await rivalRemovePhotos(); } catch(e){ console.warn("terminate: photos", e.message); }
    /* supabase returns {error}: if the server delete failed, do NOT mark the account terminated locally,
       or the profile would stay public forever and the app would never retry */
    let delErr = null;
    try { const r = await sb.from("profiles").delete().eq("id", uid); delErr = r && r.error; } catch(e){ delErr = e; }
    if (delErr){ console.warn("terminate: profile", delErr.message); return false; }
    try { await sb.auth.signOut(); } catch(e){}
  } catch(e){ console.warn("terminate:", e.message); return false; }
  try {
    localStorage.removeItem("sq_rivals_joined");
    localStorage.removeItem("sq_rivals_uploaded");
    localStorage.removeItem("sq_rivals_synced_sig");
    localStorage.removeItem("sq_photo_cleanup");
    localStorage.removeItem("sq_shared_photos");
    localStorage.removeItem("sq_rivals_dropped");
    localStorage.removeItem("sq_rivals_ever_joined");
    localStorage.setItem("sq_rivals_terminated", todayYMD());
  } catch(_){}
  rivalUser = null; rivalProfile = null;
  renderTermBanner(null);
  renderRivalJoinState();
  renderRivals(true);
  return true;
}
{ const _teb = $("termExportBtn"); if (_teb) _teb.onclick = () => { const b = $("btnExport"); if (b) b.click(); }; }

function buildRivalRow(r, i, avatarBg){
  const me = rivalUser && r.id === rivalUser.id;
  const row = document.createElement("div");
  row.className = "card";
  row.style.cssText = "display:flex;align-items:center;gap:12px;margin-bottom:8px;cursor:pointer;" + (me ? "border:2px solid var(--brand)" : "");
  row.setAttribute("role", "button");
  row.setAttribute("tabindex", "0");
  row.setAttribute("aria-label", t("rivals.row_aria", { name: (r.display_name || t("rivals.collector")), n: r.stamps, photos: r.photos > 0 ? t("rivals.row_photos", { p: r.photos }) : "" }));
  row.onclick = () => openRivalProfile(r.id);
  row.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRivalProfile(r.id); } };
  const medal = document.createElement("div");
  medal.style.cssText = "font-size:20px;min-width:36px;text-align:center";
  medal.textContent = i < 0 ? "★" : i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1) + ".";
  const av = document.createElement("div");
  av.style.cssText = "width:40px;height:40px;border-radius:50%;background:" + avatarBg + ";color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800";
  av.textContent = String(r.display_name || "C").slice(0, 1).toUpperCase();
  const mid = document.createElement("div");
  mid.style.flex = "1";
  const nm = document.createElement("div");
  nm.style.fontWeight = "700";
  nm.textContent = r.display_name || t("rivals.collector");
  if (me){
    const you = document.createElement("span");
    you.style.cssText = "font-size:12px;color:var(--brand)";
    you.textContent = " (you)";
    nm.appendChild(you);
  }
  const sub = document.createElement("div");
  sub.style.cssText = "font-size:12px;color:var(--ink-2)";
  const photoTxt = (r.photos > 0) ? " 📷" + t("rivals.row_photos", { p: r.photos }) : "";
  /* the big count on the right already shows the number; the subtitle keeps
     only the honesty note (and photo count) instead of repeating "42 / 100" */
  sub.textContent = t("rivals.self_reported") + photoTxt;
  mid.appendChild(nm); mid.appendChild(sub);
  const count = document.createElement("div");
  count.style.cssText = "font-weight:800;font-size:18px;color:var(--brand)";
  count.textContent = r.stamps;
  row.appendChild(medal); row.appendChild(av); row.appendChild(mid); row.appendChild(count);
  return row;
}
let rivalBoardCache = { mode: null, at: 0 };
const RIVAL_BOARD_TTL_MS = 45000;
function rivalBoardInvalidate(){ rivalBoardCache.at = 0; }
async function renderRivals(force){
  /* the leaderboard is public: load the library only (no auth, no user data)
     so anyone can view it without joining */
  if (!navigator.onLine){
    /* offline state lives in the board itself, same as the backend-down state:
       the old separate card left a stale "Loading…" label above it and offered
       no way to retry */
    renderRivalJoinState();
    const el = $("rivalBoard");
    el.textContent = "";
    const note = document.createElement("div");
    note.className = "note"; note.textContent = t("rivals.offline");
    el.appendChild(note); el.appendChild(retryBtn(() => renderRivals(true)));
    return;
  }
  await rivalEnsureLib();
  renderRivalJoinState();
  if (rivalsJoined() && !rivalUser){ await rivalRestore(); renderRivalJoinState(); }
  /* Rule 1 (7-day drop) applies to This Week ONLY. All Time never drops anyone for inactivity. */
  const _dn = $("rivalDroppedNote");
  if (_dn){
    let showDropped = false;
    if (leagueMode === "weekly" && rivalsJoined() && rivalsUploaded() && rivalUser && rivalProfile && !rivalTerminatedDate()){
      if (!rivalIsActive(state.visited, rivalProfile.created_at)){
        showDropped = true;
        if (RIVAL_AUTO_RETURN) rivalClearDroppedMarker(); else rivalSetDroppedMarker();
      } else rivalClearDroppedMarker();
    }
    _dn.style.display = showDropped ? "block" : "none";
    if (showDropped) _dn.textContent = t("rivals.dropped_week_note");
  }
  if (!sbReady()){
    $("rivalBoard").innerHTML = '<div class="note">'+t("rivals.not_connected")+'</div>';
    $("rivalBoard").appendChild(retryBtn(() => renderRivals(true)));
    return;
  }
  /* rare-change cache: reopening Rivals or flipping league mode back within
     45s reuses the board already on screen instead of refetching 2-5 queries.
     Own marks and explicit actions invalidate/force, so counts never go stale
     after marking. */
  if (!force && rivalBoardCache.mode === leagueMode && Date.now() - rivalBoardCache.at < RIVAL_BOARD_TTL_MS
      && $("rivalBoard").children.length && !$("rivalBoard").querySelector(".skel-row")){
    renderLeagueToggle();
    return;
  }
  try {
    renderLeagueToggle();
    const el = $("rivalBoard");
    el.textContent = "";
    for (let i = 0; i < 5; i++){ const sk = document.createElement("div"); sk.className = "skel-row"; sk.setAttribute("aria-hidden", "true"); el.appendChild(sk); }
    if (leagueMode === "weekly"){
      /* THIS WEEK: stamps collected since Monday; the rolling 7-day drop lives here and only here */
      const [{ data: prog, error: e1 }, { data: profs, error: e2 }] = await Promise.all([
        sb.from("progress").select("user_id, visited_dates, updated_at").limit(500),
        sb.from("profiles").select("id, display_name, friend_code, created_at").limit(500)
      ]);
      if (e1 || e2) throw (e1 || e2);
      const pmap = {}; (profs || []).forEach(p => pmap[p.id] = p);
      const weekly = (prog || []).map(p => ({
        id: p.user_id,
        name: (pmap[p.user_id] || {}).display_name || t("rivals.collector"),
        count: weeklyCount(p.visited_dates),
        active: rivalIsActive(p.visited_dates, (pmap[p.user_id] || {}).created_at, p.updated_at ? rivalDayNum(String(p.updated_at).slice(0, 10)) : null),
        self: !!(rivalUser && p.user_id === rivalUser.id)
      })).filter(r => r.count > 0 && r.active);
      /* me, from this device, in case my row has not synced yet: matched by account id (it used to be matched by a
         friend code that rivalUser never had, so I appeared twice) */
      const selfWeekly = weeklyCount(state.visited);
      const selfRow = weekly.find(r => r.self);
      if (rivalsJoined() && rivalsUploaded() && rivalUser && selfWeekly > 0){
        if (selfRow) selfRow.count = Math.max(selfRow.count, selfWeekly);
        else weekly.push({ id: rivalUser.id, name: (rivalProfile && rivalProfile.display_name) || t("rivals.you"), count: selfWeekly, self: true });
      }
      weekly.sort((a,b) => b.count - a.count);
      weekly.splice(50);
      el.textContent = ""; /* clear skeleton rows */
      if (!weekly.length){
        const d = document.createElement("div");
        d.className = "note"; d.style.cssText = "text-align:center;padding:24px";
        d.textContent = t("league.week_empty");
        el.appendChild(d);
      } else {
        const medals = ["🥇","🥈","🥉"];
        weekly.forEach((r, i) => {
          const row = document.createElement("div");
          row.className = "rival-row" + (r.self ? " self" : "");
          const rank = document.createElement("span"); rank.style.width = "28px"; rank.textContent = medals[i] || String(i + 1);
          const nm = document.createElement("span"); nm.style.flex = "1"; nm.textContent = r.name + (r.self ? " (you)" : "");
          const ct = document.createElement("b"); ct.textContent = r.count;
          row.append(rank, nm, ct);
          el.appendChild(row);
        });
      }
      rivalBoardCache = { mode: leagueMode, at: Date.now() };
      return;
    }
    /* ALL TIME: everyone stays at their max collected, no inactivity filter. A name only leaves 5 days after 100 of 100. */
    const [boardRes, progRes, linksRes] = await Promise.all([
      sb.from("leaderboard").select("*").order("stamps", { ascending: false }).limit(100),
      sb.from("progress").select("user_id, visited_dates").limit(500),
      rivalUser ? sb.from("friend_links").select("friend_id").eq("user_id", rivalUser.id) : Promise.resolve({ data: null })
    ]);
    const { data: board, error: bErr } = boardRes;
    if (bErr) throw bErr;
    let shown = board || [];
    try {
      const allProg = progRes.data;
      const done = {}; /* user -> true once their 5 days after 100/100 are over (their own device deletes the account too; this hides them even if it never opens the app) */
      (allProg || []).forEach(p => {
        const dates = p.visited_dates && typeof p.visited_dates === "object" ? p.visited_dates : null;
        if (!dates || Object.keys(dates).length < 100) return;
        const comp = rivalCompletionDate(dates);
        if (comp && Date.now() > rivalTermDeadlineMs(comp)) done[p.user_id] = true;
      });
      shown = shown.filter(r => !done[r.id]);
    } catch(e){ console.warn("rivals completion filter:", e.message); }
    el.textContent = ""; /* clear skeleton rows */
    if (!shown.length){
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = '<svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--brand)" stroke-width="2" opacity="0.5"><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="10" stroke-dasharray="3 3"/><text x="24" y="29" text-anchor="middle" font-size="12" fill="var(--brand)" stroke="none">✉</text></svg>'
        + '<div class="serif" style="font-size:16px;margin:8px 0 4px">' + t("rivals.no_collectors") + '</div>'
        + '<div class="note">' + t("rivals.empty_hint") + '</div>';
      el.appendChild(empty);
    } else {
      shown.forEach((r, i) => el.appendChild(buildRivalRow(r, i, "var(--brand)")));
    }
    // friends list: all friends, at their max collected (no 7-day drop on All Time)
    if (rivalUser){
      const links = linksRes.data;
      const fids = (links || []).map(l => l.friend_id);
      const fel = $("rivalFriends");
      fel.textContent = "";
      if (!fids.length){
        const empty = document.createElement("div");
        empty.className = "note"; empty.textContent = t("rivals.no_friends");
        fel.appendChild(empty);
      } else {
        const [{ data: fps }, { data: fpr }] = await Promise.all([
          sb.from("profiles").select("id,display_name,friend_code").in("id", fids),
          sb.from("progress").select("user_id,visited").in("user_id", fids)
        ]);
        const pmap = {}; (fpr || []).forEach(p => pmap[p.user_id] = (p.visited || []).length);
        (fps || []).sort((a,b) => (pmap[b.id] || 0) - (pmap[a.id] || 0)).forEach(f => {
          f.stamps = pmap[f.id] || 0;
          fel.appendChild(buildRivalRow(f, -1, "var(--collected)"));
        });
      }
    }
    rivalBoardCache = { mode: leagueMode, at: Date.now() };
  } catch(e){
    rivalBoardInvalidate();
    const el = $("rivalBoard");
    el.textContent = "";
    const err = document.createElement("div");
    err.className = "note"; err.textContent = t("rivals.load_error");
    el.appendChild(err); el.appendChild(retryBtn(() => renderRivals(true)));
  }
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
$("rivalAddBtn").onclick = async () => {
  const code = $("rivalCodeInput").value.trim().toUpperCase();
  if (!code || !rivalUser) return;
  if (rivalProfile && code === rivalProfile.friend_code){ toast(t("toast.own_code")); return; }
  const { data: f } = await sb.from("profiles").select("id,display_name").eq("friend_code", code).maybeSingle();
  if (!f){ toast(t("toast.not_found")); return; }
  const { error } = await sb.from("friend_links").upsert({ user_id: rivalUser.id, friend_id: f.id });
  if (!error){ $("rivalCodeInput").value = ""; toast(t("rivals.added", { name: f.display_name || t("rivals.collector") })); renderRivals(true); }
  else toast(t("toast.already_added"));
};
let rsReleaseTrap = null;
let rsPhotoList = [];
async function openRivalProfile(uid){
  $("rivalSheet").style.display = "block";
  const rsPanel = $("rivalSheet").querySelector(":scope > div");
  if (rsPanel) rsPanel.style.transform = "";
  rsReleaseTrap = trapFocus($("rivalSheet"), closeRivalSheet);
  const grid = $("rsPhotos");
  grid.textContent = "";
  rsPhotoList = [];
  const loading = document.createElement("div");
  loading.className = "note"; loading.textContent = t("rivals.loading");
  grid.appendChild(loading);
  try {
    const [{ data: prof }, { data: prog }, filesRes] = await Promise.all([
      sb.from("profiles").select("display_name,friend_code").eq("id", uid).maybeSingle(),
      sb.from("progress").select("visited").eq("user_id", uid).maybeSingle(),
      sb.storage.from("quest-photos").list(uid, { limit: 100 })
    ]);
    const visited = (prog && prog.visited) || [];
    $("rsAvatar").textContent = String(prof.display_name || t("rivals.collector")).slice(0,1).toUpperCase();
    $("rsName").textContent = prof.display_name || t("rivals.collector");
    $("rsStats").textContent = t("rivals.stamps", { n: visited.length });
    const files = filesRes.data;
    grid.textContent = "";
    if (!files || !files.length){
      const empty = document.createElement("div");
      empty.className = "note"; empty.textContent = t("rivalsheet.no_photos");
      grid.appendChild(empty); return;
    }
    for (const f of files){
      const { data: { publicUrl } } = sb.storage.from("quest-photos").getPublicUrl(uid + "/" + f.name);
      const n = parseInt(f.name);
      const loc = byN[n];
      const d = document.createElement("div");
      d.style.cssText = "position:relative;border-radius:10px;overflow:hidden;aspect-ratio:1;background:var(--surface-2);cursor:pointer";
      const img = document.createElement("img");
      img.src = publicUrl; img.loading = "lazy"; img.alt = t("rivalsheet.photo_alt");
      img.style.cssText = "width:100%;height:100%;object-fit:cover";
      const cap = document.createElement("div");
      cap.style.cssText = "position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:4px 6px";
      cap.textContent = (isNaN(n) ? "" : n + ". ") + (loc ? loc.name : "");
      d.appendChild(img); d.appendChild(cap);
      rsPhotoList.push({ url: publicUrl, cap: cap.textContent });
      const rIdx = rsPhotoList.length - 1;
      d.onclick = () => openRemoteViewer(rsPhotoList, rIdx);
      grid.appendChild(d);
    }
  } catch(e){
    grid.textContent = "";
    const err = document.createElement("div");
    err.className = "note"; err.textContent = t("rivalsheet.load_error");
    grid.appendChild(err);
  }
}
function closeRivalSheet(){ if (rsReleaseTrap){ rsReleaseTrap(); rsReleaseTrap = null; } $("rivalSheet").style.display = "none"; }
$("rsClose").onclick = closeRivalSheet;

// ---- Rival sheet: fullscreen viewer for shared (remote) photos ----
function openRemoteViewer(list, idx){
  closeRemoteViewer();
  const v = document.createElement("div");
  v.id = "remoteViewer";
  v.innerHTML = '<div class="rv-top"><span id="rvCap"></span><button id="rvClose" aria-label="Close">\u2715</button></div>'+
    '<img id="rvImg" alt="Shared stamp photo"><div class="rv-nav"><button id="rvPrev" aria-label="Previous">\u2039</button><button id="rvNext" aria-label="Next">\u203a</button></div>';
  document.body.appendChild(v);
  let i = idx;
  const show = (j) => {
    i = (j + list.length) % list.length;
    $("rvImg").src = list[i].url;
    $("rvCap").textContent = list[i].cap || "";
  };
  const onKey = (e) => {
    if (e.key === "Escape") closeRemoteViewer();
    else if (e.key === "ArrowLeft") show(i-1);
    else if (e.key === "ArrowRight") show(i+1);
  };
  $("rvClose").onclick = closeRemoteViewer;
  $("rvPrev").onclick = (e) => { e.stopPropagation(); show(i-1); };
  $("rvNext").onclick = (e) => { e.stopPropagation(); show(i+1); };
  v.onclick = (e) => { if (e.target === v || e.target.id === "rvImg") closeRemoteViewer(); };
  document.addEventListener("keydown", onKey);
  v._onKey = onKey;
  requestAnimationFrame(() => v.classList.add("open"));
  show(idx);
}
function closeRemoteViewer(){
  const v = document.getElementById("remoteViewer");
  if (v){ if (v._onKey) document.removeEventListener("keydown", v._onKey); v.remove(); }
}

// ---- Rival sheet: drag handle + swipe-down-to-dismiss ----
(function(){
  const sheet = document.getElementById("rivalSheet");
  if (!sheet) return;
  const panel = sheet.querySelector(":scope > div");
  if (!panel) return;
  const handle = document.createElement("div");
  handle.id = "rsDrag";
  handle.style.cssText = "width:44px;height:5px;border-radius:3px;background:var(--border-subtle);margin:0 auto 12px;cursor:grab;touch-action:none";
  panel.insertBefore(handle, panel.firstChild);
  let sY = 0, dY = 0, on = false;
  handle.addEventListener("touchstart", e => { on = true; sY = dY = e.touches[0].clientY; panel.style.transition = "none"; }, { passive:true });
  handle.addEventListener("touchmove", e => {
    if (!on) return;
    dY = e.touches[0].clientY;
    panel.style.transform = "translateY(" + Math.max(0, dY - sY) + "px)";
  }, { passive:true });
  const end = () => {
    if (!on) return; on = false;
    panel.style.transition = "transform .25s ease";
    if (dY - sY > 90){ panel.style.transform = "translateY(105%)"; setTimeout(closeRivalSheet, 220); }
    else panel.style.transform = "";
  };
  handle.addEventListener("touchend", end);
  handle.addEventListener("touchcancel", end);
})();

// ---- Settings hamburger menu + single-section info modal ----
let infoStore = null;
let infoMoved = false;
function ensureInfoStore(){
  if (infoMoved) return;
  infoMoved = true;
  infoStore = document.createElement("div");
  infoStore.id = "infoStore";
  infoStore.style.display = "none";
  document.body.appendChild(infoStore);
  ["settings.about_app","settings.faq","settings.about_data","settings.privacy","settings.tiles"].forEach(key => {
    const h = document.querySelector('#view-settings h3[data-i18n="'+key+'"]');
    if (h){
      const wrap = document.createElement("div");
      wrap.dataset.section = key;
      const card = h.nextElementSibling;
      wrap.appendChild(h);
      if (card && card.classList.contains("card")) wrap.appendChild(card);
      infoStore.appendChild(wrap);
    }
  });
}
// Move info sections out of Settings on load (they live in the menu now)
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensureInfoStore);
else ensureInfoStore();
function openMenu(){
  ensureInfoStore();
  const m = document.getElementById("menuSheet");
  if (m){ m.style.display = "flex"; m.classList.add("active"); }
}
function closeMenu(){
  const m = document.getElementById("menuSheet");
  if (m){ m.style.display = "none"; m.classList.remove("active"); }
}
let infoFromMenu = false;
function openInfoSection(key, fromMenu){
  infoFromMenu = !!fromMenu;
  const modal = document.getElementById("infoModal");
  if (modal){ modal.style.display = "flex"; modal.classList.add("active"); }
  ensureInfoStore();
  closeMenu();
  const body = document.getElementById("infoBody");
  const title = document.querySelector("#infoModal [data-i18n='info.title']");
  if (!body) return;
  body.textContent = "";
  const sec = infoStore ? infoStore.querySelector('[data-section="'+key+'"]') : null;
  if (sec){
    body.appendChild(sec);
    if (title) title.textContent = t(key);
  }
}
function closeInfoModal(){
  const m = document.getElementById("infoModal");
  if (m){ m.style.display = "none"; m.classList.remove("active"); }
  // return section to store
  const body = document.getElementById("infoBody");
  if (body && infoStore){
    const sec = body.querySelector("[data-section]");
    if (sec) infoStore.appendChild(sec);
  }
}
if ($("menuBtn")) $("menuBtn").onclick = openMenu;
$("menuBack") && $("menuBack").addEventListener("click", closeMenu);
$("infoBack") && $("infoBack").addEventListener("click", () => { closeInfoModal(); if (typeof infoFromMenu !== "undefined" && infoFromMenu) openMenu(); });
document.querySelectorAll("#menuSheet [data-menu]").forEach(b => {
  b.addEventListener("click", () => {
    openInfoSection(b.dataset.menu, true);
  });
});
if ($("infoClose")) $("infoClose").onclick = closeInfoModal;
if ($("infoModal")) $("infoModal").addEventListener("click", e => { if (e.target.id === "infoModal") closeInfoModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape"){ closeInfoModal(); closeMenu(); closeMsModal(); closeWrapped(); } });
$("rivalSheet").addEventListener("click", e => { if (e.target.id === "rivalSheet") closeRivalSheet(); });

/* ================= deep link / first run / init ================= */
function handleHash(){
  const h = location.hash || bootLocHash;
  bootLocHash = "";
  const m = h.match(/^#loc=(\d+)$/);
  if (!m) return;
  const n = +m[1];
  if (byN[n]) openLocation(n);
  else { toast(t("toast.not_found_office")); history.replaceState(null, "", location.pathname + location.search); }
}
window.addEventListener("hashchange", handleHash);
/* ---- 3-card swipeable tutorial ---- */
let tIdx = 0;
const tReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function tShow(i){
  tIdx = Math.max(0, Math.min(2, i));
  const tr = $("tTrack");
  tr.scrollTo({ left: tIdx * tr.clientWidth, behavior: tReduced ? "auto" : "smooth" });
  tSyncUI();
}
function tSyncUI(){
  document.querySelectorAll("#tDots span").forEach((d, k) => d.classList.toggle("on", k === tIdx));
  $("btnTNext").textContent = tIdx === 2 ? "Start exploring" : "Next";
}
function trapTabKey(e){
  if (e.key !== "Tab") return;
  const box = $("firstrun");
  if (!box || !box.classList.contains("show")) return;
  const els = [...box.querySelectorAll("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])")].filter(el => el.offsetParent !== null);
  if (!els.length) return;
  const first = els[0], last = els[els.length - 1];
  if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
}
function tClose(){ stopHeroType(); document.removeEventListener("keydown", trapTabKey); state.firstRun = true; save(); $("firstrun").classList.remove("show"); }
$("btnTNext").onclick = () => { if (tIdx === 2) tClose(); else tShow(tIdx + 1); };
$("btnTSkip").onclick = tClose;
$("replayTutorial").onclick = () => { tShow(0); $("firstrun").classList.add("show"); startHeroType(); };
// sync dots when user swipes natively (scroll-snap)
(function(){
  const tr = $("tTrack");
  let raf = 0;
  tr.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(tr.scrollLeft / tr.clientWidth);
      if (i !== tIdx && i >= 0 && i <= 2){ tIdx = i; tSyncUI(); }
    });
  }, { passive:true });
})();

try { applyTheme(); } catch(e){}
try { applyLang(); } catch(e){}
try { renderProgress(); } catch(e){ console.warn("renderProgress", e); }
try { renderCircuits(); } catch(e){ console.warn("renderCircuits", e); }
try { renderGrid(); } catch(e){ console.warn("renderGrid", e); }
/* Rule 2: show the completion warning (or terminate, if the 5 days are over) */
try { checkCompletion().catch(()=>{}); } catch(e){ console.warn("checkCompletion", e); }

/* Rivals is fully opt-in: nothing (account, profile, sync) happens until the
   user taps "Join" in the Rivals tab, and nobody appears on the leaderboard
   until they also tap "Upload my progress". See rivalJoin()/rivalUpload().
   The one exception: users who already joined AND uploaded get their unsynced
   stamps pushed automatically on open, so offline marks never wait for a tap. */
try { if (navigator.onLine){ rivalRetryPhotoDelete(); if (rivalSyncDirty() || (state.sharePhotos && rivalsJoined() && rivalsUploaded())) rivalSync(); } } catch(e){}
splashSet(0.5);
initSplash(); /* splash gates the first-run tutorial + deep link until it exits */
/* Lenis smooth scroll: desktop fine-pointer only; phones keep native touch scrolling */
if (typeof Lenis === "function" && !REDUCED && window.matchMedia("(pointer: fine)").matches){
  try {
    const lenis = new Lenis({ duration: 1.15 });
    (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  } catch(e){}
}
/* ===== aggressive self-updates: prompt when a new SW is waiting, re-check often ===== */
let swReg = null, swUpdateShown = false, swReloading = false;
function showUpdateBar(){
  if (swUpdateShown) return; swUpdateShown = true;
  const b = $("updateBar"); if (!b) return;
  b.style.display = "flex";
}
function applyUpdate(){
  if (swReg && swReg.waiting) swReg.waiting.postMessage({ type: "SKIP_WAITING" });
  else location.reload();
}
function trackSW(reg){
  swReg = reg;
  const onWaiting = () => showUpdateBar();
  if (reg.waiting) onWaiting();
  reg.addEventListener("updatefound", () => {
    const nw = reg.installing; if (!nw) return;
    nw.addEventListener("statechange", () => {
      // only prompt when an older worker is already controlling the page
      if (nw.state === "installed" && navigator.serviceWorker.controller) onWaiting();
    });
  });
}
if ("serviceWorker" in navigator){
  // Captured at script time: non-null means an older SW already controls this
  // page, so a later controllerchange signals an update (safe to auto-reload).
  const swHadController = !!navigator.serviceWorker.controller;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then(trackSW).catch(()=>{});
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // Reload only for UPDATES: on first install the page starts uncontrolled
    // (controller null), so a controllerchange there is just the new SW claiming
    // reloading then would bounce every first-time visitor. When an older SW
    // already controls the page, a change means a new version took over.
    if (swReloading || !swHadController) return; swReloading = true; location.reload();
  });
  const upd = () => { if (swReg) swReg.update().catch(()=>{}); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) upd(); });
  window.addEventListener("focus", upd);
  setInterval(upd, 30 * 60 * 1000);
}
$("updateRefresh").onclick = applyUpdate;
