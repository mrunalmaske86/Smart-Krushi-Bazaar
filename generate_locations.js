const fs = require('fs');

const data = {
  "Andhra Pradesh": {
    "Anantapur": [], "Chittoor": [], "East Godavari": [], "Guntur": [], "Krishna": [], "Kurnool": [], "Prakasam": [], "Srikakulam": [], "Sri Potti Sriramulu Nellore": [], "Visakhapatnam": [], "Vizianagaram": [], "West Godavari": [], "YSR Kadapa": []
  },
  "Arunachal Pradesh": {
    "Tawang": [], "West Kameng": [], "East Kameng": [], "Papum Pare": [], "Kurung Kumey": [], "Kra Daadi": [], "Lower Subansiri": [], "Upper Subansiri": [], "West Siang": [], "East Siang": [], "Siang": [], "Upper Siang": [], "Lower Siang": [], "Lower Dibang Valley": [], "Dibang Valley": [], "Anjaw": [], "Lohit": [], "Namsai": [], "Changlang": [], "Tirap": [], "Longding": []
  },
  "Assam": {
    "Baksa": [], "Barpeta": [], "Biswanath": [], "Bongaigaon": [], "Cachar": [], "Charaideo": [], "Chirang": [], "Darrang": [], "Dhemaji": [], "Dhubri": [], "Dibrugarh": [], "Goalpara": [], "Golaghat": [], "Hailakandi": [], "Hojai": [], "Jorhat": [], "Kamrup Metropolitan": [], "Kamrup": [], "Karbi Anglong": [], "Karimganj": [], "Kokrajhar": [], "Lakhimpur": [], "Majuli": [], "Morigaon": [], "Nagaon": [], "Nalbari": [], "Dima Hasao": [], "Sivasagar": [], "Sonitpur": [], "South Salmara-Mankachar": [], "Tinsukia": [], "Udalguri": [], "West Karbi Anglong": []
  },
  "Bihar": {
    "Araria": [], "Arwal": [], "Aurangabad": [], "Banka": [], "Begusarai": [], "Bhagalpur": [], "Bhojpur": [], "Buxar": [], "Darbhanga": [], "East Champaran": [], "Gaya": [], "Gopalganj": [], "Jamui": [], "Jehanabad": [], "Kaimur": [], "Katihar": [], "Khagaria": [], "Kishanganj": [], "Lakhisarai": [], "Madhepura": [], "Madhubani": [], "Munger": [], "Muzaffarpur": [], "Nalanda": [], "Nawada": [], "Patna": [], "Purnia": [], "Rohtas": [], "Saharsa": [], "Samastipur": [], "Saran": [], "Sheikhpura": [], "Sheohar": [], "Sitamarhi": [], "Siwan": [], "Supaul": [], "Vaishali": [], "West Champaran": []
  },
  "Chhattisgarh": {
    "Balod": [], "Baloda Bazar": [], "Balrampur": [], "Bastar": [], "Bemetara": [], "Bijapur": [], "Bilaspur": [], "Dantewada": [], "Dhamtari": [], "Durg": [], "Gariaband": [], "Janjgir-Champa": [], "Jashpur": [], "Kabirdham": [], "Kanker": [], "Kondagaon": [], "Korba": [], "Koriya": [], "Mahasamund": [], "Mungeli": [], "Narayanpur": [], "Raigarh": [], "Raipur": [], "Rajnandgaon": [], "Sukma": [], "Surajpur": [], "Surguja": []
  },
  "Goa": {
    "North Goa": ["Pernem", "Bardez", "Bicholim", "Sattari", "Tiswadi"], 
    "South Goa": ["Ponda", "Mormugao", "Salcete", "Sanguem", "Quepem", "Canacona", "Dharbandora"]
  },
  "Gujarat": {
    "Ahmedabad": ["Ahmedabad City", "Daskroi", "Sanand", "Bavla", "Dholka", "Mandal", "Viramgam", "Dhandhuka", "Dholera"], 
    "Surat": ["Choryasi", "Kamrej", "Palsana", "Bardoli", "Mahuva", "Mandvi", "Mangrol", "Umarpada"],
    "Vadodara": ["Vadodara", "Savli", "Vaghodia", "Padra", "Karjan", "Shinore", "Dabhoi", "Desar"],
    "Rajkot": ["Rajkot", "Paddhari", "Lodhika", "Kotda Sangani", "Jasdan", "Gondal", "Jamkandorna", "Upleta", "Dhoraji", "Jetpur", "Vinchhiya"]
  },
  "Haryana": {
    "Ambala": [], "Bhiwani": [], "Charkhi Dadri": [], "Faridabad": [], "Fatehabad": [], "Gurugram": [], "Hisar": [], "Jhajjar": [], "Jind": [], "Kaithal": [], "Karnal": [], "Kurukshetra": [], "Mahendragarh": [], "Nuh": [], "Palwal": [], "Panchkula": [], "Panipat": [], "Rewari": [], "Rohtak": [], "Sirsa": [], "Sonipat": [], "Yamunanagar": []
  },
  "Himachal Pradesh": {
    "Bilaspur": [], "Chamba": [], "Hamirpur": [], "Kangra": [], "Kinnaur": [], "Kullu": [], "Lahaul and Spiti": [], "Mandi": [], "Shimla": [], "Sirmaur": [], "Solan": [], "Una": []
  },
  "Jharkhand": {
    "Bokaro": [], "Chatra": [], "Deoghar": [], "Dhanbad": [], "Dumka": [], "East Singhbhum": [], "Garhwa": [], "Giridih": [], "Godda": [], "Gumla": [], "Hazaribagh": [], "Jamtara": [], "Khunti": [], "Koderma": [], "Latehar": [], "Lohardaga": [], "Pakur": [], "Palamu": [], "Ramgarh": [], "Ranchi": [], "Sahibganj": [], "Seraikela Kharsawan": [], "Simdega": [], "West Singhbhum": []
  },
  "Karnataka": {
    "Bengaluru Urban": ["Bengaluru North", "Bengaluru South", "Bengaluru East", "Anekal", "Yelahanka"],
    "Mysuru": ["Mysuru", "Hunsur", "Krishnarajanagara", "Periyapatna", "Heggadadevanakote", "Nanjangud", "Tirumakudalu Narasipura"],
    "Belagavi": [], "Ballari": [], "Bidar": [], "Dakshina Kannada": [], "Dharwad": [], "Kalaburagi": [], "Udupi": []
  },
  "Kerala": {
    "Thiruvananthapuram": ["Neyyattinkara", "Kattakkada", "Nedumangad", "Thiruvananthapuram", "Chirayinkeezhu", "Varkala"],
    "Ernakulam": ["Aluva", "Kanayannur", "Kochi", "Kothamangalam", "Kunnathunad", "Muvattupuzha", "Paravur"],
    "Alappuzha": [], "Idukki": [], "Kannur": [], "Kasaragod": [], "Kollam": [], "Kottayam": [], "Kozhikode": [], "Malappuram": [], "Palakkad": [], "Pathanamthitta": [], "Thrissur": [], "Wayanad": []
  },
  "Madhya Pradesh": {
    "Bhopal": ["Berasia", "Huzur"],
    "Indore": ["Depalpur", "Hatod", "Indore", "Mhow", "Sanwer"],
    "Gwalior": [], "Jabalpur": [], "Ujjain": [], "Sagar": [], "Rewa": [], "Satna": []
  },
  "Maharashtra": {
    "Ahmednagar": ["Akole", "Jamkhed", "Karjat", "Kopargaon", "Nagar", "Nevasa", "Parner", "Pathardi", "Rahata", "Rahuri", "Sangamner", "Shevgaon", "Shrigonda", "Shrirampur"],
    "Akola": ["Akola", "Akot", "Balapur", "Barshitakli", "Murtijapur", "Patur", "Telhara"],
    "Amravati": ["Achalpur", "Amravati", "Anjangaon Surji", "Bhatkuli", "Chandur Bazar", "Chandur Railway", "Chikhaldara", "Daryapur", "Dhamangaon Railway", "Dharni", "Morshi", "Nandgaon-Khandeshwar", "Teosa", "Warud"],
    "Chhatrapati Sambhajinagar": ["Aurangabad", "Fulambri", "Gangapur", "Kannad", "Khultabad", "Paithan", "Phulambri", "Sillod", "Soygaon", "Vaijapur"],
    "Beed": ["Ambejogai", "Ashti", "Beed", "Dharur", "Georai", "Kada", "Kaij", "Majalgaon", "Parli", "Patoda", "Shirur (Kasar)", "Wadwani"],
    "Bhandara": ["Bhandara", "Lakhani", "Mohadi", "Pauni", "Sakoli", "Tumsar"],
    "Buldhana": ["Buldhana", "Chikhli", "Deulgaon Raja", "Jalgaon (Jamod)", "Khamgaon", "Lonar", "Malkapur", "Mehkar", "Motala", "Nandura", "Sangrampur", "Shegaon", "Sindkhed Raja"],
    "Chandrapur": ["Ballarpur", "Bhadravati", "Bramhapuri", "Chandrapur", "Chimur", "Gondpipri", "Jivati", "Korpana", "Mul", "Nagbhid", "Pombhurna", "Rajura", "Sawali", "Sindewahi", "Warora"],
    "Dhule": ["Dhule", "Sakri", "Shirpur", "Sindkheda"],
    "Gadchiroli": ["Aheri", "Armori", "Bhamragad", "Chamorshi", "Desaiganj (Vadasa)", "Dhanora", "Etapalli", "Gadchiroli", "Korchi", "Kurkheda", "Mulchera", "Sironcha"],
    "Gondia": ["Amgaon", "Arjuni Morgaon", "Deori", "Gondia", "Goregaon", "Sadak Arjuni", "Salekasa", "Tirora"],
    "Hingoli": ["Aundha (Nagnath)", "Basmath", "Hingoli", "Kalamnuri", "Sengaon"],
    "Jalgaon": ["Amalner", "Bhadgaon", "Bhusawal", "Bodwad", "Chalisgaon", "Chopda", "Dharangaon", "Erandol", "Jalgaon", "Jamner", "Muktainagar", "Pachora", "Parola", "Raver", "Yawal"],
    "Jalna": ["Ambad", "Badnapur", "Bhokardan", "Ghansawangi", "Jalna", "Jafrabad", "Mantha", "Partur"],
    "Kolhapur": ["Ajara", "Bavda", "Bhudargad", "Chandgad", "Gadhinglaj", "Hatkanangle", "Kagal", "Karvir", "Panhala", "Radhanagari", "Shahuwadi", "Shirol"],
    "Latur": ["Ahmadpur", "Ausa", "Chakur", "Deoni", "Jalkot", "Latur", "Nilanga", "Renapur", "Shirur Anantpal", "Udgir"],
    "Mumbai City": ["Colaba", "Dadar", "Fort", "Parel", "Byculla"],
    "Mumbai Suburban": ["Andheri", "Bandra", "Borivali", "Kurla"],
    "Nagpur": ["Bhiwapur", "Hingna", "Kalameshwar", "Kamptee", "Katol", "Kuhi", "Mouda", "Nagpur (Rural)", "Nagpur (Urban)", "Narkhed", "Parseoni", "Ramtek", "Savner", "Umred"],
    "Nanded": ["Ardhapur", "Bhokar", "Biloli", "Deglur", "Dharmabad", "Hadgaon", "Himayatnagar", "Kandhar", "Kinwat", "Loha", "Mahur", "Mudkhed", "Mukhed", "Naigaon (Khairgaon)", "Nanded", "Umri"],
    "Nandurbar": ["Akkalkuwa", "Akrani (Mahal)", "Nandurbar", "Navapur", "Shahada", "Talode"],
    "Nashik": ["Baglan", "Chandwad", "Deola", "Dindori", "Igatpuri", "Kalwan", "Malegaon", "Nandgaon", "Nashik", "Niphad", "Peint", "Sinnar", "Surgana", "Trimbakeshwar", "Yeola"],
    "Dharashiv": ["Bhum", "Kalamb", "Lohara", "Osmanabad", "Paranda", "Tuljapur", "Umarga", "Washi"],
    "Palghar": ["Dahanu", "Jawhar", "Mokhada", "Palghar", "Talasari", "Vasai", "Vikramgad", "Wada"],
    "Parbhani": ["Gangakhed", "Jintur", "Manwath", "Palam", "Parbhani", "Pathri", "Purna", "Sailu", "Sonpeth"],
    "Pune": ["Ambegaon", "Baramati", "Bhor", "Daund", "Haveli", "Indapur", "Junnar", "Khed", "Maval", "Mulshi", "Pune City", "Purandar", "Shirur", "Velhe"],
    "Raigad": ["Alibag", "Karjat", "Khalapur", "Mahad", "Mangaon", "Mhasla", "Murud", "Panvel", "Pen", "Poladpur", "Roha", "Shrivardhan", "Sudhagad", "Tala", "Uran"],
    "Ratnagiri": ["Chiplun", "Dapoli", "Guhagar", "Khed", "Lanja", "Mandangad", "Rajapur", "Ratnagiri", "Sangameshwar"],
    "Sangli": ["Atpadi", "Jat", "Kadegaon", "Kavathemahankal", "Khanapur", "Miraj", "Palus", "Shirala", "Tasgaon", "Walwa"],
    "Satara": ["Jaoli", "Karad", "Khandala", "Khatav", "Koregaon", "Mahabaleshwar", "Man", "Patan", "Phaltan", "Satara", "Wai"],
    "Sindhudurg": ["Devgad", "Dodamarg", "Kankavli", "Kudal", "Malwan", "Sawantwadi", "Vaibhavvadi", "Vengurla"],
    "Solapur": ["Akkalkot", "Barshi", "Karmala", "Madha", "Malshiras", "Mangalwedha", "Mohol", "Pandharpur", "Sangola", "Solapur North", "Solapur South"],
    "Thane": ["Ambernath", "Bhiwandi", "Kalyan", "Murbad", "Shahapur", "Thane", "Ulhasnagar"],
    "Wardha": ["Arvi", "Ashti", "Deoli", "Hinganghat", "Karanja", "Samudrapur", "Seloo", "Wardha"],
    "Washim": ["Karanja", "Malegaon", "Mangrulpir", "Manora", "Risod", "Washim"],
    "Yavatmal": ["Arni", "Babulgaon", "Darwha", "Digras", "Ghatanji", "Kalamb", "Kelapur", "Mahagaon", "Maregaon", "Ner", "Pusad", "Ralegaon", "Umarkhed", "Wani", "Yavatmal", "Zari Jamani"]
  },
  "Manipur": {
    "Bishnupur": [], "Chandel": [], "Churachandpur": [], "Imphal East": [], "Imphal West": [], "Jiribam": [], "Kakching": [], "Kamjong": [], "Kangpokpi": [], "Noney": [], "Pherzawl": [], "Senapati": [], "Tamenglong": [], "Tengnoupal": [], "Thoubal": [], "Ukhrul": []
  },
  "Meghalaya": {
    "East Garo Hills": [], "East Jaintia Hills": [], "East Khasi Hills": [], "North Garo Hills": [], "Ri Bhoi": [], "South Garo Hills": [], "South West Garo Hills": [], "South West Khasi Hills": [], "West Garo Hills": [], "West Jaintia Hills": [], "West Khasi Hills": []
  },
  "Mizoram": {
    "Aizawl": [], "Champhai": [], "Kolasib": [], "Lawngtlai": [], "Lunglei": [], "Mamit": [], "Saiha": [], "Serchhip": []
  },
  "Nagaland": {
    "Dimapur": [], "Kiphire": [], "Kohima": [], "Longleng": [], "Mokokchung": [], "Mon": [], "Peren": [], "Phek": [], "Tuensang": [], "Wokha": [], "Zunheboto": []
  },
  "Odisha": {
    "Angul": [], "Balangir": [], "Balasore": [], "Bargarh": [], "Bhadrak": [], "Boudh": [], "Cuttack": [], "Deogarh": [], "Dhenkanal": [], "Gajapati": [], "Ganjam": [], "Jagatsinghpur": [], "Jajpur": [], "Jharsuguda": [], "Kalahandi": [], "Kandhamal": [], "Kendrapara": [], "Kendujhar": [], "Khordha": [], "Koraput": [], "Malkangiri": [], "Mayurbhanj": [], "Nabarangpur": [], "Nayagarh": [], "Nuapada": [], "Puri": [], "Rayagada": [], "Sambalpur": [], "Subarnapur": [], "Sundargarh": []
  },
  "Punjab": {
    "Amritsar": [], "Barnala": [], "Bathinda": [], "Faridkot": [], "Fatehgarh Sahib": [], "Fazilka": [], "Ferozepur": [], "Gurdaspur": [], "Hoshiarpur": [], "Jalandhar": [], "Kapurthala": [], "Ludhiana": [], "Mansa": [], "Moga": [], "Muktsar": [], "Nawanshahr": [], "Pathankot": [], "Patiala": [], "Rupnagar": [], "Sangrur": [], "SAS Nagar": [], "Tarn Taran": []
  },
  "Rajasthan": {
    "Jaipur": ["Jaipur", "Amber", "Bassi", "Chaksu", "Chomu", "Jamwa Ramgarh", "Kotputli", "Phagi", "Sambhar", "Sanganer", "Shahpura", "Viratnagar"],
    "Jodhpur": [], "Udaipur": [], "Kota": [], "Ajmer": [], "Bikaner": []
  },
  "Sikkim": {
    "East Sikkim": [], "North Sikkim": [], "South Sikkim": [], "West Sikkim": []
  },
  "Tamil Nadu": {
    "Chennai": ["Alandur", "Ambattur", "Aminjikarai", "Ayanavaram", "Egmore", "Guindy", "Madhavaram", "Madhuravoyal", "Mambalam", "Mylapore", "Perambur", "Purasawalkam", "Sholinganallur", "Tondiarpet", "Velachery"],
    "Coimbatore": [], "Madurai": [], "Tiruchirappalli": [], "Salem": [], "Tirunelveli": []
  },
  "Telangana": {
    "Hyderabad": ["Amberpet", "Asifnagar", "Bahadurpura", "Bandra", "Charminar", "Golconda", "Himayathnagar", "Khairatabad", "Marredpally", "Musheerabad", "Nampally", "Saidabad", "Secunderabad", "Shaikpet", "Trimulgherry"],
    "Ranga Reddy": [], "Medchal-Malkajgiri": [], "Sangareddy": []
  },
  "Tripura": {
    "Dhalai": [], "Gomati": [], "Khowai": [], "North Tripura": [], "Sepahijala": [], "South Tripura": [], "Unakoti": [], "West Tripura": []
  },
  "Uttar Pradesh": {
    "Lucknow": ["Lucknow", "Malihabad", "Mohanlalganj", "BKT", "Sarojini Nagar"],
    "Kanpur Nagar": [], "Agra": [], "Varanasi": [], "Allahabad": [], "Meerut": []
  },
  "Uttarakhand": {
    "Dehradun": ["Dehradun", "Chakrata", "Vikasnagar", "Kalsi", "Tiuni", "Rishikesh", "Doiwala"],
    "Haridwar": [], "Nainital": [], "Almora": []
  },
  "West Bengal": {
    "Kolkata": ["Kolkata"],
    "Darjeeling": [], "Howrah": [], "Hooghly": []
  },
  "Andaman and Nicobar Islands": {
    "Nicobar": [], "North and Middle Andaman": [], "South Andaman": []
  },
  "Chandigarh": {
    "Chandigarh": ["Chandigarh"]
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    "Dadra and Nagar Haveli": [], "Daman": [], "Diu": []
  },
  "Delhi": {
    "Central Delhi": [], "East Delhi": [], "New Delhi": ["Chanakyapuri", "Delhi Cantonment", "Vasant Vihar"], "North Delhi": [], "North East Delhi": [], "North West Delhi": [], "Shahdara": [], "South Delhi": [], "South East Delhi": [], "South West Delhi": [], "West Delhi": []
  },
  "Jammu and Kashmir": {
    "Srinagar": ["Srinagar North", "Srinagar South", "Central Shalteng", "Khanyar", "Pantha Chowk", "Eidgah", "Chanapora"],
    "Jammu": ["Jammu", "Akhnoor", "Bishnah", "R.S. Pura"]
  },
  "Ladakh": {
    "Kargil": [], "Leh": []
  },
  "Lakshadweep": {
    "Lakshadweep": []
  },
  "Puducherry": {
    "Karaikal": [], "Mahe": [], "Puducherry": ["Puducherry", "Ozhukarai", "Villianur", "Bahour"], "Yanam": []
  }
};

fs.writeFileSync('f:/web develop/sample/smart-krishi-bazar/backend/data/location_data.json', JSON.stringify(data, null, 2));
console.log("Successfully generated location_data.json with all states, districts, and available talukas.");
