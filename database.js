// ==================== SEPARATED DATABASE (DEFAULT SEED DATA) ====================
// Loaded before js/app.js. You can also inspect/edit the JSON copies in data/.

const DEFAULT_ENGINEERS = [{"id": "ZPSAL210", "name": "JOSHUA YBANEZ", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL302", "name": "RICHMOND GELERA", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL346", "name": "CHRISTIAN BOLIVAR", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL393", "name": "PARK CALAUOR", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL394", "name": "JUSTIN CABAYAO", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL337", "name": "VON LETADA", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL291", "name": "REGIE ESTEVA", "spec": "Field Service Engineer", "region": "", "seq": 1}];

const DEFAULT_CLIENTS = [{"name": "HI-PRECISION DIAGNOSTICS - ALABANG", "address": "AA Corporate Plaza, Civic Drive, Filinvest City, Alabang, Muntinlupa City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - AYALA (MAKATI)", "address": "Ayala North Exchange, Ayala Ave. cor. Salcedo & Amorsolo Sts., Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BF HOMES", "address": "Aguirre Ave., BF Homes, Parañaque City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BINONDO", "address": "Unit G01, Princeview Parksuites, 434 Quintin Paredes St., Binondo, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CALOOCAN", "address": "Rizal Ave. Ext., Monumento, Caloocan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - COMMONWEALTH", "address": "Commonwealth Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DEL MONTE (MAIN)", "address": "440–442 Del Monte Ave., Brgy. Sienna, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - EAST AVENUE", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - FAIRVIEW", "address": "Regalado Hwy., Fairview, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - FORT BGC", "address": "Bonifacio Global City, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - GREENHILLS", "address": "Ortigas Ave., Greenhills, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - JOSE ABAD SANTOS (SAN JUAN)", "address": "J. Abad Santos St., Little Baguio, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - KATIPUNAN", "address": "Katipunan Ave., Loyola Heights, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LACSON", "address": "2F & 3F Pacific Skyloft Bldg., 1160 Gov. Forbes (Lacson Ave.), Sampaloc, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LAS PIÑAS", "address": "Lot 2-D1 to 3, Alabang-Zapote Rd., Talon Dos, Las Piñas City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MALABON", "address": "Fisher Mall Malabon, C4 Rd., Longos, Malabon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MANDALUYONG", "address": "Shaw Blvd., Mandaluyong City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MARIKINA", "address": "Gil Fernando Ave., San Roque, Marikina City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MOA ARENA (MALL OF ASIA)", "address": "MOA Complex, Pasay City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - NOVALICHES", "address": "Quirino Hwy., Novaliches, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ORTIGAS", "address": "Emerald Ave. / Ortigas Center, Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - PASIG (C. RAYMUNDO)", "address": "C. Raymundo Ave., Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - PIONEER", "address": "Pioneer St., Mandaluyong City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - RETIRO ANNEX (N.S. AMORANTO)", "address": "N.S. Amoranto Sr. St. (Retiro), Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROBINSONS MAGNOLIA", "address": "Aurora Blvd. cor. Doña Hemady St., New Manila, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROCKWELL", "address": "Rockwell Center, Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SM AURA", "address": "SM Aura Premier, McKinley Pkwy., BGC, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. ANA", "address": "Pedro Gil St., Sta. Ana, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SUCAT", "address": "Dr. A. Santos Ave. (Sucat Rd.), Parañaque City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - T.M. KALAW", "address": "102 GF San Luis Terraces, 638 T.M. Kalaw St., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TAFT", "address": "1852 Taft Ave., Malate, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - V. LUNA", "address": "V. Luna Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - VALENZUELA", "address": "MacArthur Hwy., Karuhatan, Valenzuela City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - VERTIS NORTH", "address": "Ayala Malls Vertis North, North Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ZABARTE", "address": "Zabarte Rd., Camarin, Caloocan / Novaliches, QC", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ANGELES", "address": "MacArthur Hwy. cor. Angeles-Magalang Rd., Sto. Cristo, Angeles City, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ANTIPOLO", "address": "G/F WalterMart Shopping Center, L. Sumulong Memorial Circle, Antipolo City, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BACOOR", "address": "V.Y. Commercial Bldg., Gen. Emilio Aguinaldo Hwy., Bacoor City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BAGUIO", "address": "2/F CYA Centrum, Kennon Rd., Military Cut-off, Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BALAGTAS", "address": "MacArthur Hwy., Balagtas, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BALIUAG", "address": "Benigno S. Aquino Ave., Brgy. Bagong Nayon, Baliuag City, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BATANGAS CITY", "address": "Medical Expert Bldg., National Rd., Brgy. San Roque, Batangas City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BIÑAN", "address": "National Hwy., Biñan City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CABANATUAN", "address": "The Crescent Bldg., Km. 114 Maharlika Hwy., Brgy. Zulueta, Cabanatuan City, Nueva Ecija", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CAINTA", "address": "Ortigas Ave. Ext., Cainta, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CALAMBA", "address": "National Hwy., Real, Calamba City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DAGUPAN", "address": "G/F 2-5 BHF Family Plaza, MacArthur Hwy., Brgy. Mayombo, Dagupan City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DASMARIÑAS", "address": "Emilio Aguinaldo Hwy., Pasong Tala, Dasmariñas City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - KAWIT", "address": "Centennial Rd., Kawit, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LIPA", "address": "ANFA Bldg., J.M. Katigbak St., Mataas na Lupa, Lipa City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MALOLOS", "address": "G/F Shell Bldg., MacArthur Hwy., Sumapang Matanda, Malolos City, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MOLINO", "address": "Molino Blvd., Bacoor City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROSARIO (BATANGAS)", "address": "National Hwy., Rosario, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN FERNANDO (PAMPANGA)", "address": "Unit 101-103 G/F GOP Bldg., MacArthur Hwy. cor. Doña Consolacion St., Dolores, San Fernando, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN JOSE DEL MONTE", "address": "Quirino Hwy., Tungkong Mangga, San Jose del Monte, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN JOSE (NUEVA ECIJA)", "address": "CDCP Tower, Maharlika Hwy., Malasin, San Jose City, Nueva Ecija", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN MATEO", "address": "Gen. Luna Ave., San Mateo, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN NICOLAS (ILOCOS NORTE)", "address": "Unit 3 & 4 Valdez Bldg. A, Valdez Center, Brgy. 1 San Francisco, San Nicolas, Ilocos Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. MARIA (BULACAN)", "address": "Gov. Fortunato Halili Ave., Sta. Maria, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. ROSA", "address": "Sta. Rosa-Tagaytay Rd., Sta. Rosa City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SUBIC / OLONGAPO", "address": "Rizal Hwy., Subic Bay Freeport Zone, Olongapo City, Zambales", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TARLAC", "address": "6376 MacArthur Hwy., Blossomville Subd., Brgy. Sto. Cristo, Tarlac City, Tarlac", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TAYTAY", "address": "Manila East Rd., Taytay, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - URDANETA", "address": "MacArthur Hwy., Urdaneta City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BACOLOD", "address": "B.S. Aquino Drive / Lacson St., Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CEBU CAPITOL (MAIN)", "address": "Wes Bldg., 28 J. Llorente St., Capitol Site, Cebu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CONSOLACION CEBU", "address": "Cebu North Rd., Consolacion, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ILOILO", "address": "General Luna St. / Jaro, Iloilo City, Iloilo", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LILOAN CEBU", "address": "North Rd., Looc, Central Nautical Hwy., Liloan, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MACTAN CEBU", "address": "M.L. Quezon National Hwy., Lapu-Lapu City, Mactan, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MANDAUE CEBU", "address": "Diamond Plaza, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - NAGA CEBU", "address": "National Hwy. Rd., North Poblacion, City of Naga, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TABUNOK CEBU", "address": "Natalio Bacalso Ave., Tabunok, Talisay City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BUTUAN", "address": "J.C. Aquino Ave., Butuan City, Agusan del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CAGAYAN DE ORO", "address": "J.R. Borja St. cor. Aguinaldo St., Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DAVAO", "address": "G/F Bormaheco Bldg., 209 J.P. Laurel Ave., Bajada, Davao City, Davao del Sur", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. LUKE’S MEDICAL CENTER - GLOBAL CITY", "address": "Rizal Drive cor. 32nd St. & 5th Ave., BGC, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. LUKE’S MEDICAL CENTER - QUEZON CITY", "address": "279 E. Rodriguez Sr. Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MAKATI MEDICAL CENTER", "address": "2 Amorsolo St., Legazpi Village, Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY - ORTIGAS", "address": "Ortigas Ave., Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ASIAN HOSPITAL AND MEDICAL CENTER", "address": "2205 Civic Drive, Filinvest City, Alabang, Muntinlupa", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PHILIPPINE GENERAL HOSPITAL (UP-PGH)", "address": "Taft Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PHILIPPINE HEART CENTER", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NATIONAL KIDNEY AND TRANSPLANT INSTITUTE (NKTI)", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CARDINAL SANTOS MEDICAL CENTER", "address": "10 Wilson St., Greenhills West, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MANILA DOCTORS HOSPITAL", "address": "667 United Nations Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHINESE GENERAL HOSPITAL AND MEDICAL CENTER", "address": "286 Blumentritt Rd., Santa Cruz, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPITOL MEDICAL CENTER", "address": "Scout Magbanua cor. Panay Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "UNIVERSITY OF SANTO TOMAS HOSPITAL", "address": "España Blvd., Sampaloc, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MEDICAL CENTER MANILA (MANILAMED)", "address": "850 United Nations Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "OUR LADY OF LOURDES HOSPITAL", "address": "46 P. Sanchez St., Santa Mesa, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAN JUAN DE DIOS EDUCATIONAL FOUNDATION HOSPITAL", "address": "2772 Roxas Blvd., Pasay City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DE LOS SANTOS MEDICAL CENTER", "address": "201 E. Rodriguez Sr. Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "EAST AVENUE MEDICAL CENTER", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "JOSE R. REYES MEMORIAL MEDICAL CENTER", "address": "Rizal Ave., Santa Cruz, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "VETERANS MEMORIAL MEDICAL CENTER", "address": "North Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BAGUIO GENERAL HOSPITAL AND MEDICAL CENTER", "address": "Governor Pack Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAINT LOUIS UNIVERSITY HOSPITAL OF THE SACRED HEART", "address": "Assumption Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NOTRE DAME DE CHARTRES HOSPITAL", "address": "25 General Luna Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY CLARK", "address": "100 Gatwick Gateway, Clark Freeport Zone, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "AUF MEDICAL CENTER (ANGELES UNIVERSITY FOUNDATION)", "address": "MacArthur Hwy., Angeles City, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "JOSE B. LINGAD MEMORIAL GENERAL HOSPITAL", "address": "Dolores, City of San Fernando, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "REGION 1 MEDICAL CENTER", "address": "Arellano St., Dagupan City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARIANO MARCOS MEMORIAL HOSPITAL AND MEDICAL CENTER", "address": "Brgy. 6 San Julian, City of Batac, Ilocos Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAGAYAN VALLEY MEDICAL CENTER", "address": "Carig Sur, Tuguegarao City, Cagayan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BATANGAS MEDICAL CENTER", "address": "Bihi Rd., Kumintang Ibaba, Batangas City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARY MEDIATRIX MEDICAL CENTER", "address": "J.P. Laurel Hwy., Lipa City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CALAMBA MEDICAL CENTER", "address": "Crossing, Real, Calamba City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DE LA SALLE UNIVERSITY MEDICAL CENTER", "address": "Gov. D. Mangubat Ave., Dasmariñas, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BICOL MEDICAL CENTER", "address": "BMC Rd., Concepcion Pequeña, Naga City, Camarines Sur", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BICOL REGIONAL HOSPITAL AND MEDICAL CENTER", "address": "Rizal St., Daraga, Albay", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "OSPITAL NG PALAWAN", "address": "220 Malvar St., Puerto Princesa City, Palawan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHONG HUA HOSPITAL - FUENTE", "address": "Don Mariano Cui St., Fuente Osmeña, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHONG HUA HOSPITAL - MANDAUE", "address": "Mantawi International Drive, Subangdaku, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU DOCTORS’ UNIVERSITY HOSPITAL", "address": "Osmeña Blvd., Capitol Site, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PERPETUAL SUCCOUR HOSPITAL", "address": "Gorordo Ave., Lahug, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "UC MEDICAL CENTER (UCMED)", "address": "Ouano Ave., Subangdaku, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "VICENTE SOTTO MEMORIAL MEDICAL CENTER", "address": "B. Rodriguez St., Sambag II, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU SOUTH MEDICAL CENTER", "address": "San Isidro, Talisay City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "MAAM ISAY / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU VELEZ GENERAL HOSPITAL", "address": "41 F. Ramos St., Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ADVENTIST HOSPITAL CEBU", "address": "400 Tres de Abril St., San Nicolas, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ARC HOSPITALS - LAPU-LAPU", "address": "Pajo, Lapu-Lapu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MACTAN DOCTORS’ HOSPITAL", "address": "Basak, Lapu-Lapu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "GOVERNOR CELESTINO GALLARES MEMORIAL MEDICAL CENTER", "address": "M. Parras St., Tagbilaran City, Bohol", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "RAMIRO COMMUNITY HOSPITAL", "address": "Gallares St., Tagbilaran City, Bohol", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SILLIMAN UNIVERSITY MEDICAL CENTER", "address": "Aldecoa Rd., Dumaguete City, Negros Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NEGROS ORIENTAL PROVINCIAL HOSPITAL", "address": "Real St., Piapi, Dumaguete City, Negros Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE DOCTORS’ HOSPITAL - BACOLOD", "address": "B.S. Aquino Drive, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "RIVERSIDE MEDICAL CENTER", "address": "B.S. Aquino Drive, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CORAZON LOCSIN MONTELIBANO MEMORIAL REGIONAL HOSPITAL", "address": "Lacson St., Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BACOLOD QUEEN OF MERCY HOSPITAL", "address": "Eroreco, Mandalagan, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ILOILO MISSION HOSPITAL", "address": "Mission Rd., Jaro, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY - ILOILO", "address": "Locsin St., Molo, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "WESTERN VISAYAS MEDICAL CENTER", "address": "Q. Abeto St., Mandurriao, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. PAUL’S HOSPITAL ILOILO", "address": "General Luna St., Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "QUALIMED HOSPITAL ILOILO", "address": "Atria Park District, Mandurriao, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPIZ EMMANUEL HOSPITAL", "address": "Roxas Ave., Roxas City, Capiz", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DR. RAFAEL S. TUMBOKON MEMORIAL HOSPITAL", "address": "Mabini St., Kalibo, Aklan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "EASTERN VISAYAS MEDICAL CENTER", "address": "Magsaysay Blvd., Tacloban City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DIVINE WORD HOSPITAL", "address": "Avenida Veteranos, Tacloban City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ORMOC DOCTORS’ HOSPITAL", "address": "Carlota Hills, Can-adieng, Ormoc City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NORTHERN SAMAR PROVINCIAL HOSPITAL", "address": "Catarman, Northern Samar", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DAVAO DOCTORS HOSPITAL", "address": "118 E. Quirino Ave., Poblacion District, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SOUTHERN PHILIPPINES MEDICAL CENTER (SPMC)", "address": "J.P. Laurel Ave., Bajada, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAN PEDRO HOSPITAL OF DAVAO CITY", "address": "C. Guzman St., Sta. Ana, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BROKENSHIRE INTEGRATED HEALTH MINISTRIES HOSPITAL", "address": "Brokenshire Heights, Madapo, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "METRO DAVAO MEDICAL AND RESEARCH CENTER", "address": "J.P. Laurel Ave., Bajada, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DAVAO REGIONAL MEDICAL CENTER", "address": "Apokon, Tagum City, Davao del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NORTHERN MINDANAO MEDICAL CENTER", "address": "Capitol Compound, Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPITOL UNIVERSITY MEDICAL CENTER", "address": "Gusa Highway, Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARIA REYNA - XAVIER UNIVERSITY HOSPITAL", "address": "Hayes St., Camaman-an, Cagayan de Oro City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "POLYMEDIC MEDICAL PLAZA", "address": "National Highway, Kauswagan, Cagayan de Oro City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ADVENTIST MEDICAL CENTER ILIGAN", "address": "Andres Bonifacio Ave., San Miguel, Iligan City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MAYOR HILARION A. RAMIRO SR. MEDICAL CENTER", "address": "Maningcol, Ozamiz City, Misamis Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ZAMBOANGA CITY MEDICAL CENTER", "address": "Dr. D. Evangelista St., Sta. Catalina, Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "WEST METRO MEDICAL CENTER", "address": "Veterans Ave., Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CIUDAD MEDICAL ZAMBOANGA", "address": "Mayor Jaldon St., Canelar, Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ZAMBOANGA DEL NORTE MEDICAL CENTER", "address": "Sicayab, Dipolog City, Zamboanga del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. ELIZABETH HOSPITAL - GENERAL SANTOS", "address": "National Highway, General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "GENERAL SANTOS DOCTORS HOSPITAL", "address": "National Highway, General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SOCSARGEN COUNTY HOSPITAL", "address": "Bula-Lagao Rd., General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "COTABATO REGIONAL AND MEDICAL CENTER", "address": "Sinsuat Ave., Rosary Heights, Cotabato City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BUTUAN DOCTORS’ HOSPITAL", "address": "J.C. Aquino Ave., Butuan City, Agusan del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CARAGA REGIONAL HOSPITAL", "address": "Rizal St., Washington, Surigao City, Surigao del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}];

const DEFAULT_EQUIPMENT = [
      // CR SYSTEM
      { id: 'eq-cr-1', modality: 'CR SYSTEM', unit: 'PRIMA T/T2', model: 'IR392RU' },
      { id: 'eq-cr-2', modality: 'CR SYSTEM', unit: 'XG5000', model: 'CR-IR362' },
      { id: 'eq-cr-3', modality: 'CR SYSTEM', unit: 'PROFECT ONE', model: 'CR-IR368' },
      { id: 'eq-cr-4', modality: 'CR SYSTEM', unit: 'PROFECT CS', model: 'CR-IR363' },
      { id: 'eq-cr-5', modality: 'CR SYSTEM', unit: 'CAPSULA X', model: 'IR357RU' },
      { id: 'eq-cr-6', modality: 'CR SYSTEM', unit: 'CAPSULA XL', model: 'IR359RU' },
      // WORKSTATION
      { id: 'eq-ws-1', modality: 'WORKSTATION', unit: 'CONSOLE ADVANCE', model: 'DR-ID 300CL' },
      { id: 'eq-ws-2', modality: 'WORKSTATION', unit: 'CONSOLE ADVANCE', model: 'DR-ID 330CL' },
      { id: 'eq-ws-3', modality: 'WORKSTATION', unit: 'CONSOLE ADVANCE', model: 'DR-ID 391CL' },
      { id: 'eq-ws-4', modality: 'WORKSTATION', unit: 'CONSOLE ADVANCE', model: 'DR-ID 900CL' },
      { id: 'eq-ws-5', modality: 'WORKSTATION', unit: 'CONSOLE ADVANCE', model: 'DR-ID 800CL' },
      // PRINTER
      { id: 'eq-pr-1', modality: 'PRINTER', unit: 'DRYPIX SMART', model: 'DRYPIX 6000' },
      { id: 'eq-pr-2', modality: 'PRINTER', unit: 'DRYPIX LITE', model: 'DRYPIX 2000' },
      { id: 'eq-pr-3', modality: 'PRINTER', unit: 'DRYPIX PLUS', model: 'DRYPIX 4000' },
      { id: 'eq-pr-4', modality: 'PRINTER', unit: 'DRYPIX EDGE', model: 'DPX 8000' },
      // RADIOGRAPHY SYSTEM
      { id: 'eq-rad-1', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR SMART', model: 'FGXR-40S' },
      { id: 'eq-rad-2', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR SMART', model: 'FGXR-40' },
      { id: 'eq-rad-3', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR SMART', model: 'FGXR-C40' },
      { id: 'eq-rad-4', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR SMART COMPACT', model: 'FGXR-ES' },
      { id: 'eq-rad-5', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR NANO', model: 'DR-XD 1000' },
      { id: 'eq-rad-6', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR GO PLUS', model: 'FDR GO PLUS' },
      { id: 'eq-rad-7', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR X-AIR', model: 'XD2000' },
      { id: 'eq-rad-8', modality: 'RADIOGRAPHY SYSTEM', unit: 'SKAN MOBILE', model: 'SKAN MOBILE' },
      { id: 'eq-rad-9', modality: 'RADIOGRAPHY SYSTEM', unit: 'FDR VISIONARY SUITE', model: 'DR-XD 1000' },
      // FLAT PANEL DETECTORS
      { id: 'eq-fpd-1', modality: 'FLAT PANEL DETECTORS', unit: 'FDR D-EVO', model: 'DR-ID1200' },
      { id: 'eq-fpd-2', modality: 'FLAT PANEL DETECTORS', unit: 'FDR D-EVO II', model: 'DR-ID1200' },
      { id: 'eq-fpd-3', modality: 'FLAT PANEL DETECTORS', unit: 'FDR D-EVO III', model: 'DR-ID1800' },
      { id: 'eq-fpd-4', modality: 'FLAT PANEL DETECTORS', unit: 'FDR SE Lite G35', model: 'Mars1417XF-GSI' },
      { id: 'eq-fpd-5', modality: 'FLAT PANEL DETECTORS', unit: 'FDR SE Lite C35', model: 'Mars1417XF-CSI' },
      { id: 'eq-fpd-6', modality: 'FLAT PANEL DETECTORS', unit: 'FDR SE Lite G43', model: 'Mars1717XF-GSI' },
      { id: 'eq-fpd-7', modality: 'FLAT PANEL DETECTORS', unit: 'FDR SE Lite C43', model: 'Mars1717XF-CSI' },
      // MAMMOGRAPHY
      { id: 'eq-mam-1', modality: 'MAMMOGRAPHY', unit: 'AMULET SOPHINITY', model: 'FDR MS-4000' },
      { id: 'eq-mam-2', modality: 'MAMMOGRAPHY', unit: 'AMULET Innovality', model: 'FDR MS-3500' },
      { id: 'eq-mam-3', modality: 'MAMMOGRAPHY', unit: 'AMULET FELICIA', model: 'AMULET FELICIA' },
      // CTSCAN
      { id: 'eq-ct-1', modality: 'CTSCAN', unit: 'FCT SUPRIA', model: '' },
      { id: 'eq-ct-2', modality: 'CTSCAN', unit: 'FCT ISTREAM', model: '' },
      { id: 'eq-ct-3', modality: 'CTSCAN', unit: 'FCT SCENARIA', model: '' },
      // ULTRASOUND
      { id: 'eq-us-1', modality: 'ULTRASOUND', unit: 'ARIETTA 850', model: '' },
      { id: 'eq-us-2', modality: 'ULTRASOUND', unit: 'ARIETTA 750', model: '' },
      { id: 'eq-us-3', modality: 'ULTRASOUND', unit: 'ARIETTA 65', model: '' },
      { id: 'eq-us-4', modality: 'ULTRASOUND', unit: 'ARIETTA 50', model: '' },
      { id: 'eq-us-5', modality: 'ULTRASOUND', unit: 'ARIETTA 750LE', model: '' }
    ];

const INSTALL_MACHINE_DATA = [
  {
    "category": "CR SYSTEM",
    "name": "PRIMA T/T2",
    "model": "IR392RU"
  },
  {
    "category": "CR SYSTEM",
    "name": "XG5000",
    "model": "CR-IR362"
  },
  {
    "category": "CR SYSTEM",
    "name": "PROFECT ONE",
    "model": "CR-IR368"
  },
  {
    "category": "CR SYSTEM",
    "name": "PROFECT CS",
    "model": "CR-IR363"
  },
  {
    "category": "CR SYSTEM",
    "name": "CAPSULA X",
    "model": "IR357RU"
  },
  {
    "category": "CR SYSTEM",
    "name": "CAPSULA XL",
    "model": "IR359RU"
  },
  {
    "category": "WORKSTATION",
    "name": "CONSOLE ADVANCE",
    "model": "DR-ID 300CL"
  },
  {
    "category": "WORKSTATION",
    "name": "CONSOLE ADVANCE",
    "model": "DR-ID 330CL"
  },
  {
    "category": "WORKSTATION",
    "name": "CONSOLE ADVANCE",
    "model": "DR-ID 391CL"
  },
  {
    "category": "WORKSTATION",
    "name": "CONSOLE ADVANCE",
    "model": "DR-ID 900CL"
  },
  {
    "category": "WORKSTATION",
    "name": "CONSOLE ADVANCE",
    "model": "DR-ID 800CL"
  },
  {
    "category": "PRINTER",
    "name": "DRYPIX SMART",
    "model": "DRYPIX 6000"
  },
  {
    "category": "PRINTER",
    "name": "DRYPIX LITE",
    "model": "DRYPIX 2000"
  },
  {
    "category": "PRINTER",
    "name": "DRYPIX PLUS",
    "model": "DRYPIX 4000"
  },
  {
    "category": "PRINTER",
    "name": "DRYPIX EDGE",
    "model": "DPX 8000"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR SMART",
    "model": "FGXR-40S"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR SMART",
    "model": "FGXR-40"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR SMART",
    "model": "FGXR-C40"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR SMART COMPACT",
    "model": "FGXR-ES"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR NANO",
    "model": "DR-XD 1000"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR GO PLUS",
    "model": "FDR GO PLUS"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR X-AIR",
    "model": "XD2000"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "SKAN MOBILE",
    "model": "SKAN MOBILE"
  },
  {
    "category": "RADIOGRAPHY SYSTEM",
    "name": "FDR VISIONARY SUITE",
    "model": "DR-XD 1000"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR D-EVO",
    "model": "DR-ID1200"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR D-EVO II",
    "model": "DR-ID1200"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR D-EVO III",
    "model": "DR-ID1800"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR SE Lite G35",
    "model": "Mars1417XF-GSI"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR SE Lite C35",
    "model": "Mars1417XF-CSI"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR SE Lite G43",
    "model": "Mars1717XF-GSI"
  },
  {
    "category": "FLAT PANEL DETECTORS",
    "name": "FDR SE Lite C43",
    "model": "Mars1717XF-CSI"
  },
  {
    "category": "MAMMOGRAPHY",
    "name": "AMULET SOPHINITY",
    "model": "FDR MS-4000"
  },
  {
    "category": "MAMMOGRAPHY",
    "name": "AMULET Innovality",
    "model": "FDR MS-3500"
  },
  {
    "category": "MAMMOGRAPHY",
    "name": "AMULET FELICIA",
    "model": "AMULET FELICIA"
  },
  {
    "category": "CTSCAN",
    "name": "FCT SUPRIA",
    "model": ""
  },
  {
    "category": "CTSCAN",
    "name": "FCT ISTREAM",
    "model": ""
  },
  {
    "category": "CTSCAN",
    "name": "FCT SCENARIA",
    "model": ""
  },
  {
    "category": "ULTRASOUND",
    "name": "ARIETTA 850",
    "model": ""
  },
  {
    "category": "ULTRASOUND",
    "name": "ARIETTA 750",
    "model": ""
  },
  {
    "category": "ULTRASOUND",
    "name": "ARIETTA 65",
    "model": ""
  },
  {
    "category": "ULTRASOUND",
    "name": "ARIETTA 50",
    "model": ""
  },
  {
    "category": "ULTRASOUND",
    "name": "ARIETTA 750LE",
    "model": ""
  },
  {
    "category": "OTHER EQUIPMENT",
    "name": "UPS / AVR / POWER CONDITIONER",
    "model": "ONLINE UPS / SERVO AVR"
  },
  {
    "category": "OTHER EQUIPMENT",
    "name": "MEDICAL GRADE MONITOR",
    "model": "BARCO / EIZO / TOTOKU"
  },
  {
    "category": "OTHER EQUIPMENT",
    "name": "CONTRAST INJECTOR / ACCESSORY",
    "model": "DUAL / SINGLE HEAD"
  }
];
