// Original unmodified PDF templates embedded as Base64
    const _pdfAssetCache = {};
    async function loadPdfAsset(url) {
      if (_pdfAssetCache[url]) return _pdfAssetCache[url];
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to load template: ${url}`);
      const buf = new Uint8Array(await res.arrayBuffer());
      _pdfAssetCache[url] = buf;
      return buf;
    }

    if (typeof pdfjsLib !== 'undefined') {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }

    function b64ToUint8(b64) {
      const bin = atob(b64);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }

    function showToast(msg, isErr = false) {
      const box = document.getElementById('toast-box');
      box.textContent = msg;
      box.className = `fixed bottom-4 right-4 z-50 max-w-sm text-sm px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 ${isErr ? 'bg-rose-700 text-white' : 'bg-slate-900 text-white'}`;
      box.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => box.classList.add('hidden'), 3200);
    }

    // ==================== PERSISTENT DATABASES ====================
    const DEFAULT_ENGINEERS = [{"id": "ZPSAL210", "name": "JOSHUA YBANEZ", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL302", "name": "RICHMOND GELERA", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL346", "name": "CHRISTIAN BOLIVAR", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL393", "name": "PARK CALAUOR", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL394", "name": "JUSTIN CABAYAO", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL337", "name": "VON LETADA", "spec": "Field Service Engineer", "region": "", "seq": 1}, {"id": "ZPSAL291", "name": "REGIE ESTEVA", "spec": "Field Service Engineer", "region": "", "seq": 1}];

    const DEFAULT_CLIENTS = [{"name": "HI-PRECISION DIAGNOSTICS - ALABANG", "address": "AA Corporate Plaza, Civic Drive, Filinvest City, Alabang, Muntinlupa City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - AYALA (MAKATI)", "address": "Ayala North Exchange, Ayala Ave. cor. Salcedo & Amorsolo Sts., Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BF HOMES", "address": "Aguirre Ave., BF Homes, Parañaque City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BINONDO", "address": "Unit G01, Princeview Parksuites, 434 Quintin Paredes St., Binondo, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CALOOCAN", "address": "Rizal Ave. Ext., Monumento, Caloocan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - COMMONWEALTH", "address": "Commonwealth Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DEL MONTE (MAIN)", "address": "440–442 Del Monte Ave., Brgy. Sienna, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - EAST AVENUE", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - FAIRVIEW", "address": "Regalado Hwy., Fairview, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - FORT BGC", "address": "Bonifacio Global City, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - GREENHILLS", "address": "Ortigas Ave., Greenhills, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - JOSE ABAD SANTOS (SAN JUAN)", "address": "J. Abad Santos St., Little Baguio, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - KATIPUNAN", "address": "Katipunan Ave., Loyola Heights, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LACSON", "address": "2F & 3F Pacific Skyloft Bldg., 1160 Gov. Forbes (Lacson Ave.), Sampaloc, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LAS PIÑAS", "address": "Lot 2-D1 to 3, Alabang-Zapote Rd., Talon Dos, Las Piñas City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MALABON", "address": "Fisher Mall Malabon, C4 Rd., Longos, Malabon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MANDALUYONG", "address": "Shaw Blvd., Mandaluyong City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MARIKINA", "address": "Gil Fernando Ave., San Roque, Marikina City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MOA ARENA (MALL OF ASIA)", "address": "MOA Complex, Pasay City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - NOVALICHES", "address": "Quirino Hwy., Novaliches, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ORTIGAS", "address": "Emerald Ave. / Ortigas Center, Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - PASIG (C. RAYMUNDO)", "address": "C. Raymundo Ave., Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - PIONEER", "address": "Pioneer St., Mandaluyong City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - RETIRO ANNEX (N.S. AMORANTO)", "address": "N.S. Amoranto Sr. St. (Retiro), Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROBINSONS MAGNOLIA", "address": "Aurora Blvd. cor. Doña Hemady St., New Manila, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROCKWELL", "address": "Rockwell Center, Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SM AURA", "address": "SM Aura Premier, McKinley Pkwy., BGC, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. ANA", "address": "Pedro Gil St., Sta. Ana, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SUCAT", "address": "Dr. A. Santos Ave. (Sucat Rd.), Parañaque City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - T.M. KALAW", "address": "102 GF San Luis Terraces, 638 T.M. Kalaw St., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TAFT", "address": "1852 Taft Ave., Malate, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - V. LUNA", "address": "V. Luna Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - VALENZUELA", "address": "MacArthur Hwy., Karuhatan, Valenzuela City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - VERTIS NORTH", "address": "Ayala Malls Vertis North, North Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ZABARTE", "address": "Zabarte Rd., Camarin, Caloocan / Novaliches, QC", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ANGELES", "address": "MacArthur Hwy. cor. Angeles-Magalang Rd., Sto. Cristo, Angeles City, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ANTIPOLO", "address": "G/F WalterMart Shopping Center, L. Sumulong Memorial Circle, Antipolo City, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BACOOR", "address": "V.Y. Commercial Bldg., Gen. Emilio Aguinaldo Hwy., Bacoor City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BAGUIO", "address": "2/F CYA Centrum, Kennon Rd., Military Cut-off, Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BALAGTAS", "address": "MacArthur Hwy., Balagtas, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BALIUAG", "address": "Benigno S. Aquino Ave., Brgy. Bagong Nayon, Baliuag City, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BATANGAS CITY", "address": "Medical Expert Bldg., National Rd., Brgy. San Roque, Batangas City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BIÑAN", "address": "National Hwy., Biñan City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CABANATUAN", "address": "The Crescent Bldg., Km. 114 Maharlika Hwy., Brgy. Zulueta, Cabanatuan City, Nueva Ecija", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CAINTA", "address": "Ortigas Ave. Ext., Cainta, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CALAMBA", "address": "National Hwy., Real, Calamba City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DAGUPAN", "address": "G/F 2-5 BHF Family Plaza, MacArthur Hwy., Brgy. Mayombo, Dagupan City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DASMARIÑAS", "address": "Emilio Aguinaldo Hwy., Pasong Tala, Dasmariñas City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - KAWIT", "address": "Centennial Rd., Kawit, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LIPA", "address": "ANFA Bldg., J.M. Katigbak St., Mataas na Lupa, Lipa City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MALOLOS", "address": "G/F Shell Bldg., MacArthur Hwy., Sumapang Matanda, Malolos City, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MOLINO", "address": "Molino Blvd., Bacoor City, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ROSARIO (BATANGAS)", "address": "National Hwy., Rosario, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN FERNANDO (PAMPANGA)", "address": "Unit 101-103 G/F GOP Bldg., MacArthur Hwy. cor. Doña Consolacion St., Dolores, San Fernando, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN JOSE DEL MONTE", "address": "Quirino Hwy., Tungkong Mangga, San Jose del Monte, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN JOSE (NUEVA ECIJA)", "address": "CDCP Tower, Maharlika Hwy., Malasin, San Jose City, Nueva Ecija", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN MATEO", "address": "Gen. Luna Ave., San Mateo, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SAN NICOLAS (ILOCOS NORTE)", "address": "Unit 3 & 4 Valdez Bldg. A, Valdez Center, Brgy. 1 San Francisco, San Nicolas, Ilocos Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. MARIA (BULACAN)", "address": "Gov. Fortunato Halili Ave., Sta. Maria, Bulacan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - STA. ROSA", "address": "Sta. Rosa-Tagaytay Rd., Sta. Rosa City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - SUBIC / OLONGAPO", "address": "Rizal Hwy., Subic Bay Freeport Zone, Olongapo City, Zambales", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TARLAC", "address": "6376 MacArthur Hwy., Blossomville Subd., Brgy. Sto. Cristo, Tarlac City, Tarlac", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TAYTAY", "address": "Manila East Rd., Taytay, Rizal", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - URDANETA", "address": "MacArthur Hwy., Urdaneta City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BACOLOD", "address": "B.S. Aquino Drive / Lacson St., Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CEBU CAPITOL (MAIN)", "address": "Wes Bldg., 28 J. Llorente St., Capitol Site, Cebu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CONSOLACION CEBU", "address": "Cebu North Rd., Consolacion, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - ILOILO", "address": "General Luna St. / Jaro, Iloilo City, Iloilo", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - LILOAN CEBU", "address": "North Rd., Looc, Central Nautical Hwy., Liloan, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MACTAN CEBU", "address": "M.L. Quezon National Hwy., Lapu-Lapu City, Mactan, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - MANDAUE CEBU", "address": "Diamond Plaza, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - NAGA CEBU", "address": "National Hwy. Rd., North Poblacion, City of Naga, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - TABUNOK CEBU", "address": "Natalio Bacalso Ave., Tabunok, Talisay City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - BUTUAN", "address": "J.C. Aquino Ave., Butuan City, Agusan del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - CAGAYAN DE ORO", "address": "J.R. Borja St. cor. Aguinaldo St., Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "HI-PRECISION DIAGNOSTICS - DAVAO", "address": "G/F Bormaheco Bldg., 209 J.P. Laurel Ave., Bajada, Davao City, Davao del Sur", "tel": "", "machine": "", "serial": "", "keyperson": "Rad Tech In-Charge / Senior Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. LUKE’S MEDICAL CENTER - GLOBAL CITY", "address": "Rizal Drive cor. 32nd St. & 5th Ave., BGC, Taguig City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. LUKE’S MEDICAL CENTER - QUEZON CITY", "address": "279 E. Rodriguez Sr. Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MAKATI MEDICAL CENTER", "address": "2 Amorsolo St., Legazpi Village, Makati City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY - ORTIGAS", "address": "Ortigas Ave., Pasig City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ASIAN HOSPITAL AND MEDICAL CENTER", "address": "2205 Civic Drive, Filinvest City, Alabang, Muntinlupa", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PHILIPPINE GENERAL HOSPITAL (UP-PGH)", "address": "Taft Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PHILIPPINE HEART CENTER", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NATIONAL KIDNEY AND TRANSPLANT INSTITUTE (NKTI)", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CARDINAL SANTOS MEDICAL CENTER", "address": "10 Wilson St., Greenhills West, San Juan City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MANILA DOCTORS HOSPITAL", "address": "667 United Nations Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHINESE GENERAL HOSPITAL AND MEDICAL CENTER", "address": "286 Blumentritt Rd., Santa Cruz, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPITOL MEDICAL CENTER", "address": "Scout Magbanua cor. Panay Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "UNIVERSITY OF SANTO TOMAS HOSPITAL", "address": "España Blvd., Sampaloc, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MEDICAL CENTER MANILA (MANILAMED)", "address": "850 United Nations Ave., Ermita, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "OUR LADY OF LOURDES HOSPITAL", "address": "46 P. Sanchez St., Santa Mesa, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAN JUAN DE DIOS EDUCATIONAL FOUNDATION HOSPITAL", "address": "2772 Roxas Blvd., Pasay City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DE LOS SANTOS MEDICAL CENTER", "address": "201 E. Rodriguez Sr. Ave., Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "EAST AVENUE MEDICAL CENTER", "address": "East Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "JOSE R. REYES MEMORIAL MEDICAL CENTER", "address": "Rizal Ave., Santa Cruz, Manila", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "VETERANS MEMORIAL MEDICAL CENTER", "address": "North Ave., Diliman, Quezon City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BAGUIO GENERAL HOSPITAL AND MEDICAL CENTER", "address": "Governor Pack Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAINT LOUIS UNIVERSITY HOSPITAL OF THE SACRED HEART", "address": "Assumption Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NOTRE DAME DE CHARTRES HOSPITAL", "address": "25 General Luna Rd., Baguio City, Benguet", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY CLARK", "address": "100 Gatwick Gateway, Clark Freeport Zone, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "AUF MEDICAL CENTER (ANGELES UNIVERSITY FOUNDATION)", "address": "MacArthur Hwy., Angeles City, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "JOSE B. LINGAD MEMORIAL GENERAL HOSPITAL", "address": "Dolores, City of San Fernando, Pampanga", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "REGION 1 MEDICAL CENTER", "address": "Arellano St., Dagupan City, Pangasinan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARIANO MARCOS MEMORIAL HOSPITAL AND MEDICAL CENTER", "address": "Brgy. 6 San Julian, City of Batac, Ilocos Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAGAYAN VALLEY MEDICAL CENTER", "address": "Carig Sur, Tuguegarao City, Cagayan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BATANGAS MEDICAL CENTER", "address": "Bihi Rd., Kumintang Ibaba, Batangas City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARY MEDIATRIX MEDICAL CENTER", "address": "J.P. Laurel Hwy., Lipa City, Batangas", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CALAMBA MEDICAL CENTER", "address": "Crossing, Real, Calamba City, Laguna", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DE LA SALLE UNIVERSITY MEDICAL CENTER", "address": "Gov. D. Mangubat Ave., Dasmariñas, Cavite", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BICOL MEDICAL CENTER", "address": "BMC Rd., Concepcion Pequeña, Naga City, Camarines Sur", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BICOL REGIONAL HOSPITAL AND MEDICAL CENTER", "address": "Rizal St., Daraga, Albay", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "OSPITAL NG PALAWAN", "address": "220 Malvar St., Puerto Princesa City, Palawan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHONG HUA HOSPITAL - FUENTE", "address": "Don Mariano Cui St., Fuente Osmeña, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CHONG HUA HOSPITAL - MANDAUE", "address": "Mantawi International Drive, Subangdaku, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU DOCTORS’ UNIVERSITY HOSPITAL", "address": "Osmeña Blvd., Capitol Site, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "PERPETUAL SUCCOUR HOSPITAL", "address": "Gorordo Ave., Lahug, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "UC MEDICAL CENTER (UCMED)", "address": "Ouano Ave., Subangdaku, Mandaue City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "VICENTE SOTTO MEMORIAL MEDICAL CENTER", "address": "B. Rodriguez St., Sambag II, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU SOUTH MEDICAL CENTER", "address": "San Isidro, Talisay City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "MAAM ISAY / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CEBU VELEZ GENERAL HOSPITAL", "address": "41 F. Ramos St., Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ADVENTIST HOSPITAL CEBU", "address": "400 Tres de Abril St., San Nicolas, Cebu City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ARC HOSPITALS - LAPU-LAPU", "address": "Pajo, Lapu-Lapu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MACTAN DOCTORS’ HOSPITAL", "address": "Basak, Lapu-Lapu City, Cebu", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "GOVERNOR CELESTINO GALLARES MEMORIAL MEDICAL CENTER", "address": "M. Parras St., Tagbilaran City, Bohol", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "RAMIRO COMMUNITY HOSPITAL", "address": "Gallares St., Tagbilaran City, Bohol", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SILLIMAN UNIVERSITY MEDICAL CENTER", "address": "Aldecoa Rd., Dumaguete City, Negros Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NEGROS ORIENTAL PROVINCIAL HOSPITAL", "address": "Real St., Piapi, Dumaguete City, Negros Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE DOCTORS’ HOSPITAL - BACOLOD", "address": "B.S. Aquino Drive, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "RIVERSIDE MEDICAL CENTER", "address": "B.S. Aquino Drive, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CORAZON LOCSIN MONTELIBANO MEMORIAL REGIONAL HOSPITAL", "address": "Lacson St., Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BACOLOD QUEEN OF MERCY HOSPITAL", "address": "Eroreco, Mandalagan, Bacolod City, Negros Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ILOILO MISSION HOSPITAL", "address": "Mission Rd., Jaro, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "THE MEDICAL CITY - ILOILO", "address": "Locsin St., Molo, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "WESTERN VISAYAS MEDICAL CENTER", "address": "Q. Abeto St., Mandurriao, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. PAUL’S HOSPITAL ILOILO", "address": "General Luna St., Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "QUALIMED HOSPITAL ILOILO", "address": "Atria Park District, Mandurriao, Iloilo City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPIZ EMMANUEL HOSPITAL", "address": "Roxas Ave., Roxas City, Capiz", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DR. RAFAEL S. TUMBOKON MEMORIAL HOSPITAL", "address": "Mabini St., Kalibo, Aklan", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "EASTERN VISAYAS MEDICAL CENTER", "address": "Magsaysay Blvd., Tacloban City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DIVINE WORD HOSPITAL", "address": "Avenida Veteranos, Tacloban City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ORMOC DOCTORS’ HOSPITAL", "address": "Carlota Hills, Can-adieng, Ormoc City, Leyte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NORTHERN SAMAR PROVINCIAL HOSPITAL", "address": "Catarman, Northern Samar", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DAVAO DOCTORS HOSPITAL", "address": "118 E. Quirino Ave., Poblacion District, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SOUTHERN PHILIPPINES MEDICAL CENTER (SPMC)", "address": "J.P. Laurel Ave., Bajada, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SAN PEDRO HOSPITAL OF DAVAO CITY", "address": "C. Guzman St., Sta. Ana, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BROKENSHIRE INTEGRATED HEALTH MINISTRIES HOSPITAL", "address": "Brokenshire Heights, Madapo, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "METRO DAVAO MEDICAL AND RESEARCH CENTER", "address": "J.P. Laurel Ave., Bajada, Davao City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "DAVAO REGIONAL MEDICAL CENTER", "address": "Apokon, Tagum City, Davao del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "NORTHERN MINDANAO MEDICAL CENTER", "address": "Capitol Compound, Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CAPITOL UNIVERSITY MEDICAL CENTER", "address": "Gusa Highway, Cagayan de Oro City, Misamis Oriental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MARIA REYNA - XAVIER UNIVERSITY HOSPITAL", "address": "Hayes St., Camaman-an, Cagayan de Oro City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "POLYMEDIC MEDICAL PLAZA", "address": "National Highway, Kauswagan, Cagayan de Oro City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ADVENTIST MEDICAL CENTER ILIGAN", "address": "Andres Bonifacio Ave., San Miguel, Iligan City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "MAYOR HILARION A. RAMIRO SR. MEDICAL CENTER", "address": "Maningcol, Ozamiz City, Misamis Occidental", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ZAMBOANGA CITY MEDICAL CENTER", "address": "Dr. D. Evangelista St., Sta. Catalina, Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "WEST METRO MEDICAL CENTER", "address": "Veterans Ave., Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CIUDAD MEDICAL ZAMBOANGA", "address": "Mayor Jaldon St., Canelar, Zamboanga City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ZAMBOANGA DEL NORTE MEDICAL CENTER", "address": "Sicayab, Dipolog City, Zamboanga del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "ST. ELIZABETH HOSPITAL - GENERAL SANTOS", "address": "National Highway, General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "GENERAL SANTOS DOCTORS HOSPITAL", "address": "National Highway, General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "SOCSARGEN COUNTY HOSPITAL", "address": "Bula-Lagao Rd., General Santos City, South Cotabato", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "COTABATO REGIONAL AND MEDICAL CENTER", "address": "Sinsuat Ave., Rosary Heights, Cotabato City", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "BUTUAN DOCTORS’ HOSPITAL", "address": "J.C. Aquino Ave., Butuan City, Agusan del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}, {"name": "CARAGA REGIONAL HOSPITAL", "address": "Rizal St., Washington, Surigao City, Surigao del Norte", "tel": "", "machine": "", "serial": "", "keyperson": "Chief Rad Tech / Chief Radiologic Technologist", "email": "", "installDate": ""}];

    function loadStore(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
      } catch (e) {
        return JSON.parse(JSON.stringify(fallback));
      }
    }
    function saveStore(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
      if (typeof scheduleSupabasePush === 'function') scheduleSupabasePush(key, val);
    }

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

    try {
      if (!localStorage.getItem('fj_seeded_20261213_v1')) {
        localStorage.setItem('fj_engineers_v1', JSON.stringify(DEFAULT_ENGINEERS));
        localStorage.setItem('fj_clients_v1', JSON.stringify(DEFAULT_CLIENTS));
        localStorage.setItem('fj_seeded_20261213_v1', '1');
      }
    } catch (e) {}

    let engineers = loadStore('fj_engineers_v1', DEFAULT_ENGINEERS);
    let clients = loadStore('fj_clients_v1', DEFAULT_CLIENTS);
    let historyList = loadStore('fj_history_v1', []);
    let equipmentList = loadStore('fj_equipment_v1', DEFAULT_EQUIPMENT);

    // ==================== PMS CHECKLIST SCHEMA ====================
    const PMS_COMPONENTS = [
      { label: "PRIMA T/T2", boxes: [{ id: "CheckBox2", name: "IR392RU" }, { id: "CheckBox3", name: "IR392RU2" }], sn: "Text1", rem: "Text10" },
      { label: "CAPSULA X/XL", boxes: [{ id: "CheckBox5", name: "IR357RU" }, { id: "CheckBox4", name: "IR359RU" }], sn: "Text2", rem: "Text11" },
      { label: "XG5000 / PROFECT", boxes: [{ id: "CheckBox6", name: "IR362RU" }, { id: "CheckBox7", name: "IR368RU" }, { id: "CheckBox8", name: "IR363RU" }], sn: "Text3", rem: "Text12" },
      { label: "CONSOLE ADVANCE / SE LITE", boxes: [{ id: "CheckBox11", name: "300CL" }, { id: "CheckBox10", name: "330CL" }, { id: "CheckBox9", name: "391CL" }], sn: "Text4", rem: "Text13" },
      { label: "XRAY SYSTEM", boxes: [{ id: "CheckBox12", name: "FGXR-" }, { id: "CheckBox14", name: "GOPLUS" }, { id: "CheckBox15", name: "NANO" }, { id: "CheckBox13", name: "SKANMOBILE" }, { id: "CheckBox1", name: "XAIR" }, { id: "CheckBox16", name: "CROSS" }], extraText: { id: "Text31", placeholder: "FGXR suffix" }, sn: "Text5", rem: "Text14" },
      { label: "MAMMOGRAPHY SYSTEM", boxes: [], extraText: { id: "Text30", placeholder: "Specify Model" }, sn: "Text6", rem: "Text15" },
      { label: "DRYPIX PRINTER", boxes: [{ id: "CheckBox17", name: "LITE" }, { id: "CheckBox18", name: "SMART" }, { id: "CheckBox19", name: "PLUS" }, { id: "CheckBox20", name: "EDGE" }], sn: "Text7", rem: "Text16" },
      { label: "PACS SYSTEM", boxes: [{ id: "CheckBox24", name: "SYNAPSE" }, { id: "CheckBox23", name: "IWCR" }, { id: "CheckBox21", name: "OTHERS" }], extraText: { id: "Text32", placeholder: "Other PACS" }, sn: "Text8", rem: "Text17" },
      { label: "FPD (DR SYSTEM)", boxes: [{ id: "CheckBox25", name: "DEVOII" }, { id: "CheckBox26", name: "DEVOIII" }, { id: "CheckBox22", name: "SE LITE" }], sn: "Text9", rem: "Text18" }
    ];

    const PMS_SECTIONS = [
      {
        title: "Fujifilm Console PC",
        items: [
          { id: "CheckBox27", label: "Checking, Saving and Deleting Error logs" },
          { id: "CheckBox28", label: "Checking Images of CR console" },
          { id: "CheckBox29", label: "Checking cables of the system" },
          { id: "CheckBox30", label: "Checking the fan operation of system" },
          { id: "CheckBox31", label: "Checking the Voltage" },
          { id: "CheckBox32", label: "Cleaning the system consoles" },
          { id: "CheckBox33", label: "Setting Date and Time of the system" }
        ]
      },
      {
        title: "Fujifilm CR Readers",
        items: [
          { id: "CheckBox34", label: "Back up the log" },
          { id: "CheckBox35", label: "Check the error log" },
          { id: "CheckBox36", label: "Check the erasure lamp lighting time" },
          { id: "CheckBox37", label: "Check the image/conveyance (initial)" },
          { id: "CheckBox38", label: "Check the output characters" },
          { id: "CheckBox39", label: "Pull out machine: Unlock the retainers" },
          { id: "CheckBox40", label: "Disconnect the cables" },
          { id: "CheckBox41", label: "Remove the covers" },
          { id: "CheckBox42", label: "Erasure unit: Remove the filter" },
          { id: "CheckBox43", label: "Erasure unit: Clean the filter" },
          { id: "CheckBox44", label: "Erasure unit: Reinstall the filter" },
          { id: "CheckBox45", label: "Clean/replace the brush roller" },
          { id: "CheckBox46", label: "Reinstall the brush roller assembly" },
          { id: "CheckBox47", label: "Reinstall the reflection plate" },
          { id: "CheckBox48", label: "Reinstall the erasure unit" },
          { id: "CheckBox49", label: "Covers/louvers: Clean/replace the air filter" },
          { id: "CheckBox50", label: "Secure machine: Connect the cables" },
          { id: "CheckBox51", label: "Secure the machine" },
          { id: "CheckBox52", label: "Check for improper protective grounding" },
          { id: "CheckBox53", label: "Check the image/conveyance (final)" },
          { id: "CheckBox54", label: "Confirm the S value" },
          { id: "CheckBox55", label: "Check the error log (final)" }
        ]
      },
      {
        title: "Fujifilm DRYPIX Film Printer",
        items: [
          { id: "CheckBox56", label: "Check the general conditions of the unit" },
          { id: "CheckBox57", label: "Check the control panel operation" },
          { id: "CheckBox58", label: "Check hardware and tray integrity" },
          { id: "CheckBox59", label: "Check the condition of the wires" },
          { id: "CheckBox60", label: "Clean the unit/system as instructed in OEM Service Manual" },
          { id: "CheckBox61", label: "Perform proper diagnostic testing" }
        ]
      },
      {
        title: "Fujifilm X-Ray Machine",
        items: [
          { id: "CheckBox62", label: "Check and clean the x-ray tube and collimator unit" },
          { id: "CheckBox63", label: "Check and clean the x-ray generator system" },
          { id: "CheckBox64", label: "Check and clean cables of the system" },
          { id: "CheckBox65", label: "Check and clean the stand bucky grid and table bucky grid" },
          { id: "CheckBox66", label: "Checking the Voltage" },
          { id: "CheckBox67", label: "Check and clean the control panels and moving parts" },
          { id: "CheckBox68", label: "Check and clean all vital parts" }
        ]
      }
    ];

    function buildPmsUI() {
      const compWrap = document.getElementById('pms-components-container');
      compWrap.innerHTML = PMS_COMPONENTS.map((row, idx) => `
        <div class="border border-slate-200 rounded-lg p-2.5 bg-slate-50/70 space-y-1.5">
          <div class="font-semibold text-slate-800">${row.label}</div>
          <div class="flex flex-wrap items-center gap-2.5">
            ${row.boxes.map(b => `<label class="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" data-pms-field="${b.id}" class="rounded text-emerald-700" /> ${b.name}</label>`).join('')}
            ${row.extraText ? `<input type="text" data-pms-field="${row.extraText.id}" placeholder="${row.extraText.placeholder}" class="border border-slate-300 rounded px-2 py-0.5 text-xs bg-white w-28" />` : ''}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <input type="text" data-pms-field="${row.sn}" placeholder="Serial No." class="border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
            <input type="text" data-pms-field="${row.rem}" placeholder="Remarks" class="border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
          </div>
        </div>
      `).join('');

      const chkWrap = document.getElementById('pms-checklists-container');
      chkWrap.innerHTML = PMS_SECTIONS.map((sec, sIdx) => `
        <div class="border border-slate-200 rounded-lg overflow-hidden">
          <div class="bg-slate-100 px-3 py-2 flex items-center justify-between">
            <span class="text-xs font-bold text-slate-800 uppercase">${sec.title}</span>
            <button type="button" data-check-all="${sIdx}" class="text-xs text-emerald-700 font-semibold hover:underline">Toggle All</button>
          </div>
          <div class="p-2.5 grid grid-cols-1 gap-1.5 text-xs">
            ${sec.items.map(it => `
              <label class="flex items-start gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded">
                <input type="checkbox" data-pms-field="${it.id}" data-sec-idx="${sIdx}" class="mt-0.5 rounded text-emerald-700" />
                <span>${it.label}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `).join('');

      chkWrap.querySelectorAll('[data-check-all]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sIdx = btn.getAttribute('data-check-all');
          const boxes = chkWrap.querySelectorAll(`input[data-sec-idx="${sIdx}"]`);
          const allChecked = Array.from(boxes).every(b => b.checked);
          boxes.forEach(b => { b.checked = !allChecked; });
          schedulePmsPreview();
        });
      });
    }

    // ==================== TAB SWITCHING ====================
    const TABS = ['fsr', 'pms', 'xray', 'install', 'machines', 'engineers', 'clients', 'history'];
    function switchTab(name) {
      TABS.forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== name);
        const btn = document.getElementById(`nav-${t}`);
        btn.classList.toggle('active', t === name);
        if (t !== name) btn.classList.add('text-slate-600');
        else btn.classList.remove('text-slate-600');
      });
      if (name === 'fsr') renderFsrPreview();
      if (name === 'pms') renderPmsPreview();
    }
    TABS.forEach(t => {
      document.getElementById(`nav-${t}`).addEventListener('click', () => switchTab(t));
    });

    // ==================== DROPDOWNS & DB RENDERING ====================
    function refreshSelects() {
      const engOptions = ['<option value="">-- Choose Engineer --</option>']
        .concat(engineers.map((e, i) => `<option value="${i}">${e.id} — ${e.name}</option>`)).join('');
      const cliOptions = ['<option value="">-- Choose Client --</option>']
        .concat(clients.map((c, i) => `<option value="${i}">${c.name}</option>`)).join('');

      document.getElementById('fsr-eng-select').innerHTML = engOptions;
      document.getElementById('pms-eng-select').innerHTML = engOptions;
      document.getElementById('fsr-cli-select').innerHTML = cliOptions;
      document.getElementById('pms-cli-select').innerHTML = cliOptions;
      const xEngSel = document.getElementById('xray-eng-select');
      const xCliSel = document.getElementById('xray-cli-select');
      if (xEngSel) xEngSel.innerHTML = engOptions;
      if (xCliSel) xCliSel.innerHTML = cliOptions;
      const iEngSel = document.getElementById('install-eng-select');
      const iCliSel = document.getElementById('install-cli-select');
      if (iEngSel) iEngSel.innerHTML = engOptions;
      if (iCliSel) iCliSel.innerHTML = cliOptions;

      document.getElementById('count-eng').textContent = engineers.length;
      document.getElementById('count-cli').textContent = clients.length;
      const machCnt = document.getElementById('count-mach');
      if (machCnt) machCnt.textContent = equipmentList.length;
      document.getElementById('count-hist').textContent = historyList.length;
    }

    function renderEngineersTable() {
      const q = (document.getElementById('eng-search').value || '').toLowerCase();
      const tbody = document.getElementById('eng-table-body');
      const rows = engineers.map((e, i) => ({ e, i })).filter(({ e }) =>
        e.id.toLowerCase().includes(q) || e.name.toLowerCase().includes(q) || (e.region || '').toLowerCase().includes(q)
      );
      tbody.innerHTML = rows.length ? rows.map(({ e, i }) => `
        <tr class="hover:bg-slate-50">
          <td class="p-2.5 font-mono font-semibold text-emerald-800">${e.id}</td>
          <td class="p-2.5 font-medium text-slate-900">${e.name}</td>
          <td class="p-2.5 text-slate-600">${e.spec || '-'}</td>
          <td class="p-2.5 text-slate-600">${e.region || '-'}</td>
          <td class="p-2.5 font-mono">${String(e.seq || 1).padStart(3, '0')}</td>
          <td class="p-2.5 text-right space-x-2">
            <button type="button" onclick="editEngineer(${i})" class="text-xs font-semibold text-emerald-700 hover:underline">Edit</button>
            <button type="button" onclick="deleteEngineer(${i})" class="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="6" class="p-4 text-center text-slate-400">No engineers found.</td></tr>';
    }

    window.editEngineer = function(i) {
      const e = engineers[i];
      document.getElementById('eng-edit-idx').value = i;
      document.getElementById('eng-id').value = e.id;
      document.getElementById('eng-name').value = e.name;
      document.getElementById('eng-spec').value = e.spec || '';
      document.getElementById('eng-region').value = e.region || '';
      document.getElementById('eng-seq').value = e.seq || 1;
      document.getElementById('btn-eng-submit').textContent = 'Update';
      document.getElementById('btn-eng-cancel').classList.remove('hidden');
    };

    window.deleteEngineer = function(i) {
      engineers.splice(i, 1);
      saveStore('fj_engineers_v1', engineers);
      refreshSelects();
      renderEngineersTable();
      showToast('Engineer removed.');
    };

    document.getElementById('eng-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const idx = parseInt(document.getElementById('eng-edit-idx').value, 10);
      const item = {
        id: document.getElementById('eng-id').value.trim().toUpperCase(),
        name: document.getElementById('eng-name').value.trim(),
        spec: document.getElementById('eng-spec').value.trim(),
        region: document.getElementById('eng-region').value.trim(),
        seq: Math.max(1, parseInt(document.getElementById('eng-seq').value || '1', 10))
      };
      if (idx >= 0) {
        engineers[idx] = item;
        showToast(`Updated ${item.id}`);
      } else {
        engineers.push(item);
        showToast(`Added ${item.id}`);
      }
      saveStore('fj_engineers_v1', engineers);
      document.getElementById('eng-form').reset();
      document.getElementById('eng-edit-idx').value = -1;
      document.getElementById('btn-eng-submit').textContent = 'Add';
      document.getElementById('btn-eng-cancel').classList.add('hidden');
      refreshSelects();
      renderEngineersTable();
    });

    document.getElementById('btn-eng-cancel').addEventListener('click', () => {
      document.getElementById('eng-form').reset();
      document.getElementById('eng-edit-idx').value = -1;
      document.getElementById('btn-eng-submit').textContent = 'Add';
      document.getElementById('btn-eng-cancel').classList.add('hidden');
    });
    document.getElementById('eng-search').addEventListener('input', renderEngineersTable);

    function renderClientsTable() {
      const q = (document.getElementById('cli-search').value || '').toLowerCase();
      const tbody = document.getElementById('cli-table-body');
      const rows = clients.map((c, i) => ({ c, i })).filter(({ c }) =>
        c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q) || (c.machine || '').toLowerCase().includes(q)
      );
      tbody.innerHTML = rows.length ? rows.map(({ c, i }) => `
        <tr class="hover:bg-slate-50">
          <td class="p-2.5 font-medium text-slate-900">${c.name}</td>
          <td class="p-2.5 text-slate-600 text-xs">${c.address}</td>
          <td class="p-2.5 text-xs"><div class="font-medium">${c.machine || '-'}</div><div class="text-slate-500 font-mono">${c.serial || ''}</div></td>
          <td class="p-2.5 text-xs"><div>${c.keyperson || '-'}</div><div class="text-slate-500">${c.tel || ''}</div></td>
          <td class="p-2.5 text-right space-x-2">
            <button type="button" onclick="editClient(${i})" class="text-xs font-semibold text-emerald-700 hover:underline">Edit</button>
            <button type="button" onclick="deleteClient(${i})" class="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="5" class="p-4 text-center text-slate-400">No clients found.</td></tr>';
    }

    window.editClient = function(i) {
      const c = clients[i];
      document.getElementById('cli-edit-idx').value = i;
      document.getElementById('cli-name').value = c.name;
      document.getElementById('cli-addr').value = c.address;
      document.getElementById('cli-tel').value = c.tel || '';
      document.getElementById('cli-machine').value = c.machine || '';
      document.getElementById('cli-serial').value = c.serial || '';
      document.getElementById('cli-keyperson').value = c.keyperson || '';
      document.getElementById('btn-cli-submit').textContent = 'Update Client';
      document.getElementById('btn-cli-cancel').classList.remove('hidden');
    };

    window.deleteClient = function(i) {
      clients.splice(i, 1);
      saveStore('fj_clients_v1', clients);
      refreshSelects();
      renderClientsTable();
      showToast('Client removed.');
    };

    document.getElementById('cli-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const idx = parseInt(document.getElementById('cli-edit-idx').value, 10);
      const item = {
        name: document.getElementById('cli-name').value.trim(),
        address: document.getElementById('cli-addr').value.trim(),
        tel: document.getElementById('cli-tel').value.trim(),
        machine: document.getElementById('cli-machine').value.trim(),
        serial: document.getElementById('cli-serial').value.trim(),
        keyperson: document.getElementById('cli-keyperson').value.trim()
      };
      if (idx >= 0) {
        clients[idx] = { ...clients[idx], ...item };
        showToast('Client updated.');
      } else {
        clients.push(item);
        showToast('Client added.');
      }
      saveStore('fj_clients_v1', clients);
      document.getElementById('cli-form').reset();
      document.getElementById('cli-edit-idx').value = -1;
      document.getElementById('btn-cli-submit').textContent = 'Add Client';
      document.getElementById('btn-cli-cancel').classList.add('hidden');
      refreshSelects();
      renderClientsTable();
    });

    document.getElementById('btn-cli-cancel').addEventListener('click', () => {
      document.getElementById('cli-form').reset();
      document.getElementById('cli-edit-idx').value = -1;
      document.getElementById('btn-cli-submit').textContent = 'Add Client';
      document.getElementById('btn-cli-cancel').classList.add('hidden');
    });
    document.getElementById('cli-search').addEventListener('input', renderClientsTable);

    // Export JSON buttons
    function downloadJson(data, filename) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
    }
    document.getElementById('btn-export-eng').addEventListener('click', () => downloadJson(engineers, 'fujifilm_engineers.json'));
    document.getElementById('btn-export-cli').addEventListener('click', () => downloadJson(clients, 'fujifilm_clients.json'));

    function attachClearDbHandler(btnId, onConfirm) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      let armed = false;
      let timer = null;
      btn.addEventListener('click', () => {
        if (!armed) {
          armed = true;
          btn.textContent = 'Confirm Clear?';
          btn.classList.add('bg-rose-600', 'text-white', 'border-rose-600');
          btn.classList.remove('text-rose-700');
          clearTimeout(timer);
          timer = setTimeout(() => {
            armed = false;
            btn.textContent = 'Clear All';
            btn.classList.remove('bg-rose-600', 'text-white', 'border-rose-600');
            btn.classList.add('text-rose-700');
          }, 3000);
        } else {
          clearTimeout(timer);
          armed = false;
          btn.textContent = 'Clear All';
          btn.classList.remove('bg-rose-600', 'text-white', 'border-rose-600');
          btn.classList.add('text-rose-700');
          onConfirm();
        }
      });
    }

    attachClearDbHandler('btn-clear-eng', () => {
      engineers = [];
      saveStore('fj_engineers_v1', engineers);
      refreshSelects();
      renderEngineersTable();
      showToast('Engineer database cleared.');
    });

    attachClearDbHandler('btn-clear-cli', () => {
      clients = [];
      saveStore('fj_clients_v1', clients);
      refreshSelects();
      renderClientsTable();
      showToast('Client database cleared.');
    });

    function parseCsvRows(text) {
      const rows = [];
      let row = [];
      let cur = '';
      let inQuotes = false;
      const src = text.replace(/^\uFEFF/, '');
      for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        if (inQuotes) {
          if (ch === '"' && src[i + 1] === '"') {
            cur += '"';
            i++;
          } else if (ch === '"') {
            inQuotes = false;
          } else {
            cur += ch;
          }
        } else {
          if (ch === '"') {
            inQuotes = true;
          } else if (ch === ',') {
            row.push(cur.trim());
            cur = '';
          } else if (ch === '\n' || ch === '\r') {
            if (ch === '\r' && src[i + 1] === '\n') i++;
            row.push(cur.trim());
            if (row.some(cell => cell !== '')) rows.push(row);
            row = [];
            cur = '';
          } else {
            cur += ch;
          }
        }
      }
      row.push(cur.trim());
      if (row.some(cell => cell !== '')) rows.push(row);
      if (rows.length < 2) return [];
      const headers = rows[0].map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
      return rows.slice(1).map(r => {
        const obj = {};
        headers.forEach((h, idx) => { if (h) obj[h] = (r[idx] || '').trim(); });
        return obj;
      });
    }

    function parseImportRecords(fileText, fileName) {
      const trimmed = (fileText || '').trim();
      if (!trimmed) return [];
      const isJson = fileName.toLowerCase().endsWith('.json') || trimmed.startsWith('[') || trimmed.startsWith('{');
      if (isJson) {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed;
        if (parsed && Array.isArray(parsed.engineers)) return parsed.engineers;
        if (parsed && Array.isArray(parsed.clients)) return parsed.clients;
        if (parsed && Array.isArray(parsed.data)) return parsed.data;
        return [];
      }
      return parseCsvRows(trimmed);
    }

    function pickField(obj, keys) {
      if (!obj || typeof obj !== 'object') return '';
      for (const k of keys) {
        if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== '') {
          return String(obj[k]).trim();
        }
      }
      const normMap = {};
      Object.keys(obj).forEach(ok => { normMap[ok.toLowerCase().replace(/[^a-z0-9]/g, '')] = obj[ok]; });
      for (const k of keys) {
        const nk = k.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (normMap[nk] !== undefined && normMap[nk] !== null && String(normMap[nk]).trim() !== '') {
          return String(normMap[nk]).trim();
        }
      }
      return '';
    }

    document.getElementById('btn-import-eng').addEventListener('click', () => {
      document.getElementById('eng-import-file').click();
    });

    document.getElementById('eng-import-file').addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const records = parseImportRecords(String(reader.result || ''), file.name);
          let added = 0, updated = 0;
          records.forEach(raw => {
            const id = pickField(raw, ['id', 'engineerid', 'engid', 'fseid']).toUpperCase();
            const name = pickField(raw, ['name', 'fullname', 'engineername', 'fse']);
            if (!id || !name) return;
            const seqRaw = parseInt(pickField(raw, ['seq', 'nextfsrseq', 'fsrseq']), 10);
            const item = {
              id,
              name,
              spec: pickField(raw, ['spec', 'specialization', 'position', 'modality']),
              region: pickField(raw, ['region', 'regionbase', 'base', 'area']),
              seq: !isNaN(seqRaw) && seqRaw >= 1 ? seqRaw : 1
            };
            const existingIdx = engineers.findIndex(e => (e.id || '').toUpperCase() === id);
            if (existingIdx >= 0) {
              engineers[existingIdx] = item;
              updated++;
            } else {
              engineers.push(item);
              added++;
            }
          });
          if (added + updated === 0) {
            showToast('No valid engineer records found (requires ID and Name).', true);
          } else {
            saveStore('fj_engineers_v1', engineers);
            refreshSelects();
            renderEngineersTable();
            showToast(`Imported engineers: ${added} added, ${updated} updated.`);
          }
        } catch (err) {
          showToast('Failed to parse engineer file. Use valid JSON or CSV.', true);
        } finally {
          ev.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-import-cli').addEventListener('click', () => {
      document.getElementById('cli-import-file').click();
    });

    document.getElementById('cli-import-file').addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const records = parseImportRecords(String(reader.result || ''), file.name);
          let added = 0, updated = 0;
          records.forEach(raw => {
            const name = pickField(raw, ['name', 'hospital', 'clientname', 'hospitalclientname', 'customer']);
            const address = pickField(raw, ['address', 'location', 'addr']);
            if (!name) return;
            const item = {
              name,
              address: address || '—',
              tel: pickField(raw, ['tel', 'telcontactno', 'contact', 'phone']),
              machine: pickField(raw, ['machine', 'machinetype', 'equipment', 'unit']),
              serial: pickField(raw, ['serial', 'serialno', 'sn']),
              keyperson: pickField(raw, ['keyperson', 'keypersonposition', 'contactperson']) || [pickField(raw, ['radtech']), pickField(raw, ['position'])].filter(Boolean).join(' / '),
              email: pickField(raw, ['email', 'emailaddress']),
              installDate: pickField(raw, ['installDate', 'installdate', 'installationdate'])
            };
            const existingIdx = clients.findIndex(c => (c.name || '').toLowerCase() === name.toLowerCase());
            if (existingIdx >= 0) {
              clients[existingIdx] = item;
              updated++;
            } else {
              clients.push(item);
              added++;
            }
          });
          if (added + updated === 0) {
            showToast('No valid client records found (requires Client/Hospital Name).', true);
          } else {
            saveStore('fj_clients_v1', clients);
            refreshSelects();
            renderClientsTable();
            showToast(`Imported clients: ${added} added, ${updated} updated.`);
          }
        } catch (err) {
          showToast('Failed to parse client file. Use valid JSON or CSV.', true);
        } finally {
          ev.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    // ==================== FSR NO. GENERATOR ====================
    function generateFsrNumber(incrementSeq = true) {
      const engIdx = document.getElementById('fsr-eng-select').value;
      const eng = engIdx !== '' ? engineers[parseInt(engIdx, 10)] : null;
      const engId = eng ? eng.id : 'FSE00';
      const seqNum = eng ? (eng.seq || 1) : 1;
      const seqStr = String(seqNum).padStart(3, '0');

      const dVal = document.getElementById('fsr-date').value || new Date().toISOString().slice(0, 10);
      const yyyymmdd = dVal.replace(/-/g, '');
      const yymm = yyyymmdd.slice(2, 6);
      const fmt = document.getElementById('fsr-format-select').value;

      let fsrNo = `${engId}-${yymm}-${seqStr}`;
      if (fmt === 'FSR-ENG-SEQ') fsrNo = `FSR-${engId}-${seqStr}`;
      else if (fmt === 'ENG-YYYYMMDD-SEQ') fsrNo = `${engId}-${yyyymmdd}-${seqStr}`;

      document.getElementById('fsr-no-input').value = fsrNo;
      if (isSyncEnabled()) {
        const pmsFsrEl = document.getElementById('pms-fsr-no');
        if (pmsFsrEl) pmsFsrEl.value = fsrNo;
      }

      if (incrementSeq && eng) {
        eng.seq = seqNum + 1;
        saveStore('fj_engineers_v1', engineers);
        renderEngineersTable();
      }
      showToast(`Generated FSR No: ${fsrNo}`);
    }

    document.getElementById('btn-gen-fsr').addEventListener('click', () => generateFsrNumber(true));

    function isSyncEnabled() {
      const el = document.getElementById('sync-toggle');
      return el ? el.checked : true;
    }

    function applyEngineerSelection(idx, source) {
      if (idx === '') return;
      const eng = engineers[parseInt(idx, 10)];
      if (!eng) return;
      const sync = isSyncEnabled();
      if (source === 'fsr' || sync) {
        document.getElementById('fsr-eng-select').value = idx;
        document.getElementById('fsr-fse-sig').value = eng.name;
        generateFsrNumber(false);
      }
      if (source === 'pms' || sync) {
        document.getElementById('pms-eng-select').value = idx;
        document.getElementById('pms-reported-by').value = eng.name;
      }
      if (source === 'xray' || sync) {
        const xEng = document.getElementById('xray-eng-select');
        if (xEng) xEng.value = idx;
        const xPerf = document.querySelector('#tab-xray [data-field="performed_by"]');
        if (xPerf) xPerf.value = eng.name;
        if (typeof saveXrayLocalState === 'function') saveXrayLocalState();
      }
      if (source === 'install' || sync) {
        const iEng = document.getElementById('install-eng-select');
        if (iEng) iEng.value = idx;
        const iPerf = document.querySelector('#tab-install [data-install-field="installed_by"]');
        if (iPerf) iPerf.value = eng.name;
        if (typeof saveInstallLocalState === 'function') saveInstallLocalState();
      }
    }

    function syncMachineToPmsComponents(machine, serial) {
      const m = (machine || '').toUpperCase();
      if (!m && !serial) return;
      const rules = [
        { kw: ['IR392RU2'], cb: 'CheckBox3', sn: 'Text1' },
        { kw: ['IR392RU', 'PRIMA'], cb: 'CheckBox2', sn: 'Text1' },
        { kw: ['IR357RU', 'CAPSULA'], cb: 'CheckBox5', sn: 'Text2' },
        { kw: ['IR359RU'], cb: 'CheckBox4', sn: 'Text2' },
        { kw: ['IR362RU', 'XG5000', 'PROFECT'], cb: 'CheckBox6', sn: 'Text3' },
        { kw: ['IR368RU'], cb: 'CheckBox7', sn: 'Text3' },
        { kw: ['IR363RU'], cb: 'CheckBox8', sn: 'Text3' },
        { kw: ['300CL', 'CONSOLE ADVANCE'], cb: 'CheckBox11', sn: 'Text4' },
        { kw: ['330CL'], cb: 'CheckBox10', sn: 'Text4' },
        { kw: ['391CL'], cb: 'CheckBox9', sn: 'Text4' },
        { kw: ['DRYPIX LITE', 'LITE'], cb: 'CheckBox17', sn: 'Text7' },
        { kw: ['DRYPIX SMART', 'SMART'], cb: 'CheckBox18', sn: 'Text7' },
        { kw: ['DRYPIX PLUS', 'PLUS'], cb: 'CheckBox19', sn: 'Text7' },
        { kw: ['DRYPIX EDGE', 'EDGE'], cb: 'CheckBox20', sn: 'Text7' },
        { kw: ['SYNAPSE'], cb: 'CheckBox24', sn: 'Text8' },
        { kw: ['IWCR'], cb: 'CheckBox23', sn: 'Text8' },
        { kw: ['D-EVO II', 'DEVOII', 'DEVO II'], cb: 'CheckBox25', sn: 'Text9' },
        { kw: ['D-EVO III', 'DEVOIII', 'DEVO III'], cb: 'CheckBox26', sn: 'Text9' },
        { kw: ['SE LITE'], cb: 'CheckBox22', sn: 'Text9' },
        { kw: ['FGXR'], cb: 'CheckBox12', sn: 'Text5' },
        { kw: ['GOPLUS'], cb: 'CheckBox14', sn: 'Text5' },
        { kw: ['NANO'], cb: 'CheckBox15', sn: 'Text5' },
        { kw: ['SKANMOBILE'], cb: 'CheckBox13', sn: 'Text5' },
        { kw: ['XAIR'], cb: 'CheckBox1', sn: 'Text5' },
        { kw: ['CROSS'], cb: 'CheckBox16', sn: 'Text5' },
        { kw: ['MAMMO', 'AMULET'], cb: null, sn: 'Text6' }
      ];
      for (const r of rules) {
        if (r.kw.some(k => m.includes(k))) {
          const cbEl = r.cb ? document.querySelector(`[data-pms-field="${r.cb}"]`) : null;
          const snEl = document.querySelector(`[data-pms-field="${r.sn}"]`);
          if (cbEl) cbEl.checked = true;
          if (snEl && serial) snEl.value = serial;
        }
      }
    }

    function applyClientSelection(idx, source) {
      if (idx === '') return;
      const c = clients[parseInt(idx, 10)];
      if (!c) return;
      const sync = isSyncEnabled();
      const kpParts = (c.keyperson || '').split('/');
      const kpName = (kpParts[0] || '').trim();
      const kpPos = (kpParts[1] || '').trim();

      if (source === 'fsr' || sync) {
        document.getElementById('fsr-cli-select').value = idx;
        document.getElementById('fsr-customer').value = c.name;
        document.getElementById('fsr-address').value = c.address;
        document.getElementById('fsr-machine').value = c.machine || '';
        document.getElementById('fsr-serial').value = c.serial || '';
        autoResizeAllMachineFields();
        if (kpName) document.getElementById('fsr-cust-sig').value = kpName;
      }
      if (source === 'pms' || sync) {
        document.getElementById('pms-cli-select').value = idx;
        document.getElementById('pms-cust-name').value = c.name;
        document.getElementById('pms-cust-addr').value = c.address;
        document.getElementById('pms-tel').value = c.tel || '';
        document.getElementById('pms-install-date').value = c.installDate || '';
        if (kpName) document.getElementById('pms-ack-name').value = kpName;
        if (kpPos) document.getElementById('pms-ack-pos').value = kpPos;
        document.getElementById('pms-ack-contact').value = c.tel || '';
        document.getElementById('pms-ack-email').value = c.email || '';
        syncMachineToPmsComponents(c.machine, c.serial);
      }
      if (source === 'xray' || sync) {
        const xCli = document.getElementById('xray-cli-select');
        if (xCli) xCli.value = idx;
        const setXF = (k, v) => {
          const el = document.querySelector(`#tab-xray [data-field="${k}"]`);
          if (el) el.value = v || '';
        };
        setXF('customer_name', c.name);
        setXF('customer_address', c.address);
        setXF('contact_no', c.tel);
        setXF('installation_date', c.installDate);
        setXF('system_serial_no', c.serial);
        if (kpName) setXF('ack_keyperson', kpName);
        if (kpPos) setXF('ack_position', kpPos);
        setXF('ack_contact', c.tel);
        setXF('ack_email', c.email);
        if (typeof syncMachineToXrayUnits === 'function') syncMachineToXrayUnits(c.machine);
        if (typeof saveXrayLocalState === 'function') saveXrayLocalState();
      }
      if (source === 'install' || sync) {
        const iCli = document.getElementById('install-cli-select');
        if (iCli) iCli.value = idx;
        const setIF = (k, v) => {
          const el = document.querySelector(`#tab-install [data-install-field="${k}"]`);
          if (el) el.value = v || '';
        };
        setIF('customer_name', c.name);
        setIF('hospital_name', c.name);
        setIF('customer_address', c.address);
        setIF('tel', c.tel);
        setIF('installation_date', c.installDate);
        if (kpName) setIF('ack_keyperson', kpName);
        if (kpPos) setIF('ack_position', kpPos);
        setIF('ack_contact', c.tel);
        setIF('ack_email', c.email);
        if (typeof saveInstallLocalState === 'function') saveInstallLocalState();
      }
    }

    document.getElementById('fsr-eng-select').addEventListener('change', (ev) => applyEngineerSelection(ev.target.value, 'fsr'));
    document.getElementById('pms-eng-select').addEventListener('change', (ev) => applyEngineerSelection(ev.target.value, 'pms'));
    document.getElementById('fsr-cli-select').addEventListener('change', (ev) => applyClientSelection(ev.target.value, 'fsr'));
    document.getElementById('pms-cli-select').addEventListener('change', (ev) => applyClientSelection(ev.target.value, 'pms'));
    document.getElementById('xray-eng-select')?.addEventListener('change', (ev) => applyEngineerSelection(ev.target.value, 'xray'));
    document.getElementById('xray-cli-select')?.addEventListener('change', (ev) => applyClientSelection(ev.target.value, 'xray'));
    document.getElementById('install-eng-select')?.addEventListener('change', (ev) => applyEngineerSelection(ev.target.value, 'install'));
    document.getElementById('install-cli-select')?.addEventListener('change', (ev) => applyClientSelection(ev.target.value, 'install'));

    // Bidirectional live input sync between FSR and PMS fields
    const SYNC_PAIRS = [
      ['fsr-no-input', 'pms-fsr-no'],
      ['fsr-date', 'pms-date'],
      ['fsr-customer', 'pms-cust-name'],
      ['fsr-address', 'pms-cust-addr'],
      ['fsr-fse-sig', 'pms-reported-by'],
      ['fsr-cust-sig', 'pms-ack-name']
    ];
    SYNC_PAIRS.forEach(([aId, bId]) => {
      const a = document.getElementById(aId);
      const b = document.getElementById(bId);
      a.addEventListener('input', () => { if (isSyncEnabled()) b.value = a.value; });
      b.addEventListener('input', () => { if (isSyncEnabled()) a.value = b.value; });
    });

    function syncFsrToChecklist(openChecklistTab = false) {
      // 1. Sync Engineer & Client dropdowns + client contact metadata
      const engIdx = document.getElementById('fsr-eng-select')?.value || '';
      if (engIdx !== '') {
        document.getElementById('pms-eng-select').value = engIdx;
      }

      const cliIdx = document.getElementById('fsr-cli-select')?.value || '';
      if (cliIdx !== '') {
        document.getElementById('pms-cli-select').value = cliIdx;
        const c = clients[parseInt(cliIdx, 10)];
        if (c) {
          const kpParts = (c.keyperson || '').split('/');
          const kpPos = (kpParts[1] || '').trim();
          document.getElementById('pms-tel').value = c.tel || '';
          document.getElementById('pms-install-date').value = c.installDate || '';
          if (kpPos) document.getElementById('pms-ack-pos').value = kpPos;
          document.getElementById('pms-ack-contact').value = c.tel || '';
          document.getElementById('pms-ack-email').value = c.email || '';
        }
      }

      // 2. Sync all shared text fields (FSR No., Date, Customer, Address, FSE, Keyperson)
      SYNC_PAIRS.forEach(([fsrId, pmsId]) => {
        const src = document.getElementById(fsrId);
        const dst = document.getElementById(pmsId);
        if (src && dst) dst.value = src.value;
      });

      // 3. Sync primary + additional machines & serial numbers into PMS components
      getAllFsrMachines().forEach(item => {
        if (item.machine || item.serial) {
          syncMachineToPmsComponents(item.machine, item.serial);
        }
      });

      // 4. Mirror client and engineer signature canvases to PMS
      ['sig-fsr-client', 'sig-fsr-eng'].forEach(srcId => {
        const dstId = getSigPair(srcId);
        const src = document.getElementById(srcId);
        const dst = dstId ? document.getElementById(dstId) : null;
        if (src && dst) {
          const dctx = dst.getContext('2d');
          dctx.clearRect(0, 0, dst.width, dst.height);
          if (sigHasInk[srcId]) {
            dctx.drawImage(src, 0, 0);
            sigHasInk[dstId] = true;
          } else {
            sigHasInk[dstId] = false;
          }
        }
      });

      schedulePmsPreview();
      if (openChecklistTab) switchTab('pms');
      showToast('FSR details, machines, and signatures synced to PMS Checklist.');
    }

    document.getElementById('btn-fsr-sync-pms')?.addEventListener('click', () => {
      syncFsrToChecklist(true);
    });
    function getAllFsrMachines() {
      const list = [{
        machine: (document.getElementById('fsr-machine')?.value || '').trim(),
        serial: (document.getElementById('fsr-serial')?.value || '').trim()
      }];
      document.querySelectorAll('#fsr-extra-machines [data-extra-machine-row]').forEach(row => {
        list.push({
          machine: (row.querySelector('.extra-machine-name')?.value || '').trim(),
          serial: (row.querySelector('.extra-machine-serial')?.value || '').trim()
        });
      });
      return list;
    }

    function autoResizeField(el) {
      if (!el) return;
      if (el.getAttribute('wrap') === 'off') {
        const lines = Math.max(1, (el.value || '').split(/\r?\n/).length);
        el.rows = Math.min(lines, 6);
        el.style.height = 'auto';
        return;
      }
      el.style.height = 'auto';
      el.style.height = Math.max(34, el.scrollHeight) + 'px';
    }

    function autoResizeAllMachineFields() {
      autoResizeField(document.getElementById('fsr-machine'));
      autoResizeField(document.getElementById('fsr-serial'));
      document.querySelectorAll('#fsr-extra-machines textarea').forEach(autoResizeField);
    }

    function syncAllMachinesToPms() {
      autoResizeAllMachineFields();
      if (!isSyncEnabled()) return;
      getAllFsrMachines().forEach(item => {
        if (item.machine || item.serial) {
          syncMachineToPmsComponents(item.machine, item.serial);
        }
      });
    }

    ['fsr-machine', 'fsr-serial'].forEach(id => {
      document.getElementById(id).addEventListener('input', syncAllMachinesToPms);
    });

    // ==================== SPARE PARTS CALCULATOR ====================
    function calcSpareParts() {
      let partsTotal = 0;
      for (let i = 1; i <= 3; i++) {
        const q = parseFloat(document.getElementById(`sp-qty-${i}`).value) || 0;
        const p = parseFloat(document.getElementById(`sp-price-${i}`).value) || 0;
        const rowTot = q * p;
        document.getElementById(`sp-tot-${i}`).value = rowTot > 0 ? rowTot.toFixed(2) : '';
        partsTotal += rowTot;
      }
      document.getElementById('fsr-csp').value = partsTotal > 0 ? partsTotal.toFixed(2) : '';
      const svc = parseFloat(document.getElementById('fsr-svc-charge').value) || 0;
      const subtotal = partsTotal + svc;
      const vat = subtotal * 0.12;
      const grand = subtotal + vat;
      document.getElementById('fsr-vat').value = subtotal > 0 ? vat.toFixed(2) : '';
      document.getElementById('fsr-total-amt').value = subtotal > 0 ? grand.toFixed(2) : '';
    }
    document.getElementById('btn-calc-parts').addEventListener('click', calcSpareParts);
    document.querySelectorAll('.sp-calc').forEach(el => el.addEventListener('input', calcSpareParts));

    // ==================== PDF FILLING (EXACT UNMODIFIED TEMPLATES) ====================
    function buildFieldMap(form) {
      const map = {};
      try {
        form.getFields().forEach(f => {
          const full = f.getName();
          map[full] = f;
          const stripped = full.replace(/^\.+/, '');
          if (!map[stripped]) map[stripped] = f;
        });
      } catch (e) {}
      return map;
    }

    function safeSetText(form, name, val, fieldMap) {
      if (val === undefined || val === null || val === '') return;
      try {
        const f = fieldMap && fieldMap[name];
        if (f && typeof f.setText === 'function') {
          f.setText(String(val));
          return;
        }
      } catch (e) {}
      for (const c of [name, '.' + name]) {
        try { form.getTextField(c).setText(String(val)); return; } catch (e) {}
      }
    }

    function safeSetCheck(form, name, checked, fieldMap) {
      try {
        const f = fieldMap && fieldMap[name];
        if (f && typeof f.check === 'function') {
          if (checked) f.check(); else f.uncheck();
          return;
        }
      } catch (e) {}
      for (const c of [name, '.' + name]) {
        try {
          const cb = form.getCheckBox(c);
          if (checked) cb.check(); else cb.uncheck();
          return;
        } catch (e) {}
      }
    }

    function sanitizeWinAnsi(text) {
      return String(text || '')
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/\u2022/g, '*')
        .replace(/[^\x0A\x0D\x20-\x7E\xA0-\xFF]/g, ' ');
    }

    function wrapPdfLines(text, font, size, maxWidth) {
      text = sanitizeWinAnsi(text);
      const out = [];
      const paragraphs = String(text || '').split(/\r?\n/);
      for (const para of paragraphs) {
        if (!para.trim()) { out.push(''); continue; }
        const words = para.split(/\s+/);
        let line = '';
        for (const w of words) {
          const test = line ? `${line} ${w}` : w;
          if (font.widthOfTextAtSize(test, size) <= maxWidth) {
            line = test;
          } else {
            if (line) out.push(line);
            line = w;
          }
        }
        if (line) out.push(line);
      }
      return out;
    }

    async function buildNewFsrPdfBytes() {
      const pdfDoc = await PDFLib.PDFDocument.create();
      const font = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
      const bold = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const page = pdfDoc.addPage([596, 842]);
      const black = PDFLib.rgb(0, 0, 0);

      const L = 30;
      const R = 571;
      const W = R - L; // 541pt

      const drawBox = (x, yTop, w, h, lw = 0.7) => {
        page.drawRectangle({ x, y: yTop - h, width: w, height: h, borderWidth: lw, borderColor: black });
      };
      const drawLine = (x1, y1, x2, y2, lw = 0.6) => {
        page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: lw, color: black });
      };
      const drawTxt = (txt, x, y, size = 9, f = font) => {
        if (txt === undefined || txt === null || txt === '') return;
        page.drawText(sanitizeWinAnsi(txt), { x, y, size, font: f, color: black });
      };
      const drawChk = (label, checked, x, y) => {
        page.drawRectangle({ x, y: y - 1.5, width: 10, height: 10, borderWidth: 1.2, borderColor: black });
        if (checked) page.drawText('X', { x: x + 2, y: y + 0.2, size: 8.5, font: bold, color: black });
        drawTxt(label, x + 14, y, 9, font);
      };

      // 1. Top Header Box (matches original_fsr_page1.png)
      let y = 818;
      const hdrH = 74;
      const hdrSplit = 456;
      drawBox(L, y, W, hdrH, 0.7);
      drawLine(hdrSplit, y, hdrSplit, y - hdrH, 0.7);

      drawTxt('FUJIFILM PHILIPPINES INC.', L + 6, y - 15, 13, bold);
      drawTxt('Medical Business Systems', L + 6, y - 28, 9.5, bold);
      drawTxt('25F SM Aura Office Tower, 26th Street corner McKinley', L + 6, y - 39, 7.8, font);
      drawTxt('Parkway, Bonifacio Global City, Taguig, Philippines 1630', L + 6, y - 49, 7.8, font);
      drawTxt('TEL:', L + 6, y - 60, 7.8, bold);
      drawTxt('+632 570 2695 loc 211', L + 28, y - 60, 7.8, font);
      drawTxt('FAX:', L + 115, y - 60, 7.8, bold);
      drawTxt('+632 997 0637', L + 137, y - 60, 7.8, font);

      drawTxt('SERVICE REPORT', hdrSplit + 6, y - 21, 10, bold);
      drawTxt('FSR No.', hdrSplit + 6, y - 35, 8.2, font);
      drawLine(hdrSplit + 38, y - 37, R - 8, y - 37, 0.8);
      drawTxt(document.getElementById('fsr-no-input')?.value || '', hdrSplit + 40, y - 34, 8.5, bold);

      drawTxt('DATE:', hdrSplit + 6, y - 49, 8.5, font);
      drawLine(hdrSplit + 38, y - 51, R - 8, y - 51, 0.8);
      drawTxt(document.getElementById('fsr-date')?.value || '', hdrSplit + 40, y - 48, 8.5, font);
      y -= (hdrH + 10);

      // 2. Customer / Address / Machine Type / Serial No. (exact original layout, auto-expanding lines for multiple machines)
      const valX = L + 72;
      const valEnd = 416;
      const rLblX = 421;
      const rValX = 493;
      const rValEnd = 556;

      drawTxt('Customer', L + 6, y - 10, 9, font);
      drawTxt(':', L + 64, y - 10, 9, font);
      drawLine(valX, y - 12, valEnd, y - 12, 0.8);
      drawTxt(document.getElementById('fsr-customer')?.value || '', valX + 2, y - 9, 9, font);
      drawTxt('Time Arrived:', rLblX, y - 10, 9, font);
      drawLine(rValX, y - 12, rValEnd, y - 12, 0.8);
      drawTxt(document.getElementById('fsr-time-arr')?.value || '', rValX + 2, y - 9, 8.5, font);
      y -= 15;

      drawTxt('Address', L + 6, y - 10, 9, font);
      drawTxt(':', L + 64, y - 10, 9, font);
      drawLine(valX, y - 12, valEnd, y - 12, 0.8);
      drawTxt(document.getElementById('fsr-address')?.value || '', valX + 2, y - 9, 8.5, font);
      drawTxt('Time Completed:', rLblX, y - 10, 9, font);
      drawLine(rValX, y - 12, rValEnd, y - 12, 0.8);
      drawTxt(document.getElementById('fsr-time-comp')?.value || '', rValX + 2, y - 9, 8.5, font);
      y -= 15;

      // Machine Type & Serial No. rows (supports primary + additional machine rows cleanly at 10pt)
      const machineRows = getAllFsrMachines();
      const expandedPairs = [];
      machineRows.forEach(item => {
        const mLines = (item.machine || '').split(/\r?\n/);
        const sLines = (item.serial || '').split(/\r?\n/);
        const cnt = Math.max(1, mLines.length, sLines.length);
        for (let i = 0; i < cnt; i++) {
          expandedPairs.push({ m: mLines[i] || '', s: sLines[i] || '' });
        }
      });
      const pairs = expandedPairs.filter(p => p.m || p.s);
      const displayPairs = pairs.length ? pairs : [{ m: '', s: '' }];

      displayPairs.forEach((pair, idx) => {
        if (idx === 0) {
          drawTxt('Machine Type:', L + 6, y - 10, 9, font);
          drawTxt('Serial No.', rLblX, y - 10, 9, font);
        }
        drawLine(valX, y - 12, valEnd, y - 12, 0.8);
        drawTxt(pair.m, valX + 2, y - 9, 10, font);
        drawLine(463, y - 12, rValEnd, y - 12, 0.8);
        drawTxt(pair.s, 465, y - 9, 8.5, font);
        y -= 14;
      });
      y -= 10;

      // 3. SERVICE TYPE Box
      const stH = 22;
      drawBox(L, y, W, stH, 0.7);
      drawTxt('SERVICE TYPE:', L + 6, y - 14, 8.5, bold);
      drawChk('Basic Call', document.getElementById('fsr-st-basic')?.checked, L + 78, y - 14);
      drawChk('Installation', document.getElementById('fsr-st-install')?.checked, L + 146, y - 14);
      drawChk('Preventive Maintenance', document.getElementById('fsr-st-pms')?.checked, L + 216, y - 14);
      drawChk('Training', document.getElementById('fsr-st-train')?.checked, L + 346, y - 14);
      drawChk('Others', document.getElementById('fsr-st-other')?.checked, L + 404, y - 14);
      y -= stH;

      // 4. TROUBLE REPORTED / TROUBLE FOUND (3 rows)
      const trH = 54;
      const trMid = 301;
      drawBox(L, y, W, trH, 0.7);
      drawLine(trMid, y, trMid, y - trH, 0.7);
      drawLine(L, y - 18, R, y - 18, 0.5);
      drawLine(L, y - 36, R, y - 36, 0.5);
      drawTxt('TROUBLE REPORTED:', L + 4, y - 12, 8.5, bold);
      drawTxt('TROUBLE FOUND:', trMid + 4, y - 12, 8.5, bold);

      const trLines = (document.getElementById('fsr-tr')?.value || '').split(/\r?\n/);
      if (trLines[0]) drawTxt(trLines[0], L + 96, y - 12, 8.5, font);
      if (trLines[1]) drawTxt(trLines[1], L + 6, y - 30, 8.5, font);
      if (trLines[2]) drawTxt(trLines[2], L + 6, y - 48, 8.5, font);

      const tfLines = (document.getElementById('fsr-tf')?.value || '').split(/\r?\n/);
      if (tfLines[0]) drawTxt(tfLines[0], trMid + 84, y - 12, 8.5, font);
      if (tfLines[1]) drawTxt(tfLines[1], trMid + 6, y - 30, 8.5, font);
      if (tfLines[2]) drawTxt(tfLines[2], trMid + 6, y - 48, 8.5, font);
      y -= (trH + 14);

      // 5. Work Performed (11 rows + Machine Status row; adapts cleanly if extra machine lines shifted y)
      const extraShift = Math.max(0, (displayPairs.length - 1) * 14);
      const wpRows = extraShift > 28 ? 9 : 11;
      const wpRowH = 16;
      const wpH = (wpRows + 1) * wpRowH;
      drawBox(L, y, W, wpH, 0.7);
      for (let r = 1; r <= wpRows; r++) {
        drawLine(L, y - r * wpRowH, R, y - r * wpRowH, 0.5);
      }
      drawTxt('Work Performed:', L + 4, y - 11, 8.5, bold);
      const wpLines = (document.getElementById('fsr-wp')?.value || '').split(/\r?\n/);
      if (wpLines[0]) drawTxt(wpLines[0], L + 78, y - 11, 8.5, font);
      for (let r = 1; r < wpRows; r++) {
        if (wpLines[r]) drawTxt(wpLines[r], L + 6, y - r * wpRowH - 11, 8.5, font);
      }
      const msY = y - wpRows * wpRowH;
      drawTxt('Machine Status:', L + 4, msY - 11, 8.5, bold);
      drawTxt(document.getElementById('fsr-ms')?.value || '', L + 78, msY - 11, 8.5, font);
      y -= (wpH + 10);

      // 6. Spare Parts & Charges Table (exact original columns)
      const spCols = [L + 84, L + 132, L + 252, L + 388, L + 468];
      const spRowH = 16;
      const spHdrH = 18;
      const spBodyH = spHdrH + 3 * spRowH;
      const chgRowH = 16;
      const spTotalH = spBodyH + 3 * chgRowH;
      drawBox(L, y, W, spTotalH, 0.7);

      // Header
      drawLine(L, y - spHdrH, R, y - spHdrH, 0.6);
      drawTxt('Model', L + 28, y - 12, 8.5, font);
      drawTxt('Qty.', spCols[0] + 14, y - 12, 8.5, font);
      drawTxt('Part Number', spCols[1] + 32, y - 12, 8.5, font);
      drawTxt('Description', spCols[2] + 42, y - 12, 8.5, font);
      drawTxt('Unit Price', spCols[3] + 18, y - 12, 8.5, font);
      drawTxt('Total', spCols[4] + 24, y - 12, 8.5, font);
      spCols.forEach(cx => drawLine(cx, y, cx, y - spBodyH, 0.6));

      for (let i = 1; i <= 3; i++) {
        const ry = y - spHdrH - (i - 1) * spRowH;
        drawLine(L, ry - spRowH, R, ry - spRowH, 0.5);
        drawTxt(document.getElementById(`sp-model-${i}`)?.value || '', L + 4, ry - 11, 8, font);
        drawTxt(document.getElementById(`sp-qty-${i}`)?.value || '', spCols[0] + 6, ry - 11, 8, font);
        drawTxt(document.getElementById(`sp-part-${i}`)?.value || '', spCols[1] + 4, ry - 11, 8, font);
        drawTxt(document.getElementById(`sp-desc-${i}`)?.value || '', spCols[2] + 4, ry - 11, 8, font);
        drawTxt(document.getElementById(`sp-price-${i}`)?.value || '', spCols[3] + 4, ry - 11, 8, font);
        drawTxt(document.getElementById(`sp-tot-${i}`)?.value || '', spCols[4] + 4, ry - 11, 8, font);
      }

      // Charges & Cost of Spare Parts section
      const cy = y - spBodyH;
      drawLine(spCols[4], cy, spCols[4], cy - 3 * chgRowH, 0.6);
      drawLine(spCols[4], cy - chgRowH, R, cy - chgRowH, 0.5);
      drawLine(spCols[4], cy - 2 * chgRowH, R, cy - 2 * chgRowH, 0.5);

      drawTxt('Cost of Spare Parts :', L + 6, cy - 24, 8.5, font);
      drawLine(L + 88, cy - 26, L + 168, cy - 26, 0.7);
      drawTxt(document.getElementById('fsr-csp')?.value || '', L + 90, cy - 23, 8.5, font);

      drawChk('Warranty', document.getElementById('fsr-part-warranty')?.checked, L + 86, cy - 42);
      drawChk('Chargeable', document.getElementById('fsr-part-charge')?.checked, L + 158, cy - 42);

      drawTxt('Service Charge', spCols[3] + 10, cy - 11, 8.5, font);
      drawTxt(document.getElementById('fsr-svc-charge')?.value || '', spCols[4] + 6, cy - 11, 8.5, font);
      drawTxt('12% VAT', spCols[3] + 10, cy - 27, 8.5, font);
      drawTxt(document.getElementById('fsr-vat')?.value || '', spCols[4] + 6, cy - 27, 8.5, font);
      drawTxt('Total Amount', spCols[3] + 10, cy - 43, 8.5, font);
      drawTxt(document.getElementById('fsr-total-amt')?.value || '', spCols[4] + 6, cy - 43, 8.5, bold);
      y -= spTotalH;

      // 7. Comments Box (2 rows)
      const cmtH = 32;
      drawBox(L, y, W, cmtH, 0.7);
      drawLine(L, y - 16, R, y - 16, 0.5);
      drawTxt('Comments:', L + 4, y - 11, 8.5, font);
      const cmtLines = (document.getElementById('fsr-comments')?.value || '').split(/\r?\n/);
      if (cmtLines[0]) drawTxt(cmtLines[0], L + 54, y - 11, 8.5, font);
      if (cmtLines[1]) drawTxt(cmtLines[1], L + 6, y - 27, 8.5, font);
      y -= cmtH;

      // 8. Bottom Certification & Signatures Box
      const botH = Math.max(108, y - 54);
      const botMid = 301;
      drawBox(L, y, W, botH, 0.7);
      drawLine(botMid, y, botMid, y - botH, 0.7);

      drawTxt('I certify that all services and/or spare parts above have', L + 6, y - 34, 9, font);
      drawTxt('been satisfactorily completed and/or installed.', L + 6, y - 47, 9, font);
      await embedCanvasSig(pdfDoc, page, 'sig-fsr-client', L + 48, y - botH + 34, 150, 38);
      drawTxt(document.getElementById('fsr-cust-sig')?.value || '', L + 48, y - botH + 32, 8.5, bold);
      drawLine(L + 12, y - botH + 28, botMid - 12, y - botH + 28, 0.8);
      drawTxt('Customer Name / Signature / Date', L + 44, y - botH + 17, 8.5, font);

      // Right 6 checkboxes
      drawChk('Warranty', document.getElementById('fsr-bot-warranty')?.checked, botMid + 4, y - 16);
      drawChk('Free of Charge', document.getElementById('fsr-bot-foc')?.checked, botMid + 4, y - 36);
      drawChk('For Continuation', document.getElementById('fsr-bot-cont')?.checked, botMid + 4, y - 56);
      drawChk('Service Contract', document.getElementById('fsr-bot-contract')?.checked, botMid + 114, y - 16);
      drawChk('Chargeable', document.getElementById('fsr-bot-charge')?.checked, botMid + 114, y - 36);
      drawChk('Job Completed', document.getElementById('fsr-bot-comp')?.checked, botMid + 114, y - 56);

      drawTxt('Serviced by:', botMid + 4, y - botH + 32, 8.5, bold);
      await embedCanvasSig(pdfDoc, page, 'sig-fsr-eng', botMid + 72, y - botH + 34, 145, 38);
      drawTxt(document.getElementById('fsr-fse-sig')?.value || '', botMid + 72, y - botH + 32, 8.5, bold);
      drawLine(botMid + 60, y - botH + 28, R - 10, y - botH + 28, 0.8);
      drawTxt('FSE Name / Signature', botMid + 96, y - botH + 17, 8.5, font);

      return await pdfDoc.save();
    }

    async function buildOriginalFsrPdfBytes() {
      const pdfDoc = await PDFLib.PDFDocument.load(await loadPdfAsset('assets/Medical_FIELD_SERVICE_REPORT.pdf'));
      const form = pdfDoc.getForm();

      safeSetText(form, 'FSR', document.getElementById('fsr-no-input').value);
      safeSetText(form, 'DATE', document.getElementById('fsr-date').value);
      safeSetText(form, 'Time Arrived', document.getElementById('fsr-time-arr').value);
      safeSetText(form, 'Time Completed', document.getElementById('fsr-time-comp').value);
      safeSetText(form, 'Customer', document.getElementById('fsr-customer').value);
      safeSetText(form, 'Address', document.getElementById('fsr-address').value);
      const fitFont = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
      function setAutoFitPdfField(fieldName, textVal, boxWidth, boxHeight, defaultSize = 9) {
        if (!textVal) return;
        let field = null;
        for (const c of [fieldName, '.' + fieldName]) {
          try { field = form.getTextField(c); break; } catch (e) {}
        }
        if (!field) { safeSetText(form, fieldName, textVal); return; }
        try { if (typeof field.enableMultiline === 'function') field.enableMultiline(); } catch (e) {}
        try { if (typeof field.disableScrolling === 'function') field.disableScrolling(); } catch (e) {}
        const maxW = boxWidth - 4;
        const normalized = sanitizeWinAnsi(textVal).replace(/\r\n/g, '\n');
        const hasNewline = normalized.includes('\n');

        if (!hasNewline) {
          for (const sz of [defaultSize, 8, 7.5, 7, 6.5, 6, 5.5]) {
            try {
              if (fitFont.widthOfTextAtSize(normalized, sz) <= maxW) {
                try { field.setFontSize(sz); } catch (e) {}
                field.setText(normalized);
                return;
              }
            } catch (e) {}
          }
        }

        let finalLines = normalized.split('\n');
        let finalSz = 4.2;
        for (const sz of [7, 6.5, 6, 5.5, 5, 4.5, 4.2]) {
          const wrapped = wrapPdfLines(normalized, fitFont, sz, maxW);
          const maxLinesAllowed = Math.max(1, Math.floor((boxHeight - 1) / (sz * 1.15)));
          if (wrapped.length <= maxLinesAllowed) {
            finalLines = wrapped;
            finalSz = sz;
            break;
          }
          finalLines = wrapped;
          finalSz = sz;
        }
        try { field.setFontSize(finalSz); } catch (e) {}
        try { field.setText(finalLines.join('\n')); } catch (e) { safeSetText(form, fieldName, finalLines.join(' ')); }
      }

      const allMachines = getAllFsrMachines();
      const combinedMachine = sanitizeWinAnsi(allMachines.map(m => m.machine).filter(Boolean).join('\n'));
      const combinedSerial = sanitizeWinAnsi(allMachines.map(m => m.serial).filter(Boolean).join('\n'));
      if (combinedMachine) {
        let mField = null;
        for (const c of ['Machine Type', '.Machine Type']) {
          try { mField = form.getTextField(c); break; } catch (e) {}
        }
        if (mField) {
          try { if (typeof mField.enableMultiline === 'function') mField.enableMultiline(); } catch (e) {}
          try { if (typeof mField.disableScrolling === 'function') mField.disableScrolling(); } catch (e) {}
          try { mField.setFontSize(10); } catch (e) {}
          try { mField.setText(combinedMachine.replace(/\r\n/g, '\n')); } catch (e) { safeSetText(form, 'Machine Type', combinedMachine); }
        } else {
          safeSetText(form, 'Machine Type', combinedMachine);
        }
      }
      setAutoFitPdfField('Serial No', combinedSerial, 92, 13.05, 8.5);

      safeSetCheck(form, 'Check Box3', document.getElementById('fsr-st-basic').checked);
      safeSetCheck(form, 'Check Box4', document.getElementById('fsr-st-install').checked);
      safeSetCheck(form, 'Check Box5', document.getElementById('fsr-st-pms').checked);
      safeSetCheck(form, 'Check Box6', document.getElementById('fsr-st-train').checked);
      safeSetCheck(form, 'Check Box7', document.getElementById('fsr-st-other').checked);

      const trLines = (document.getElementById('fsr-tr').value || '').split('\n');
      safeSetText(form, 'TR1', trLines[0] || '');
      safeSetText(form, 'TR2', trLines[1] || '');
      safeSetText(form, 'TR3', trLines[2] || '');

      const tfLines = (document.getElementById('fsr-tf').value || '').split('\n');
      safeSetText(form, 'TF1', tfLines[0] || '');
      safeSetText(form, 'TF2', tfLines[1] || '');
      safeSetText(form, 'TF3', tfLines[2] || '');

      // Work Performed: top line in template is WP11, followed by WP1..WP10
      const wpLines = (document.getElementById('fsr-wp').value || '').split('\n');
      const wpFieldOrder = ['WP11', 'WP1', 'WP2', 'WP3', 'WP4', 'WP5', 'WP6', 'WP7', 'WP8', 'WP9', 'WP10'];
      wpFieldOrder.forEach((f, idx) => safeSetText(form, f, wpLines[idx] || ''));

      safeSetText(form, 'MS', document.getElementById('fsr-ms').value);

      for (let i = 1; i <= 3; i++) {
        safeSetText(form, `Model${i}`, document.getElementById(`sp-model-${i}`).value);
        safeSetText(form, `Qty${i}`, document.getElementById(`sp-qty-${i}`).value);
        safeSetText(form, `PART NUMBER${i}`, document.getElementById(`sp-part-${i}`).value);
        safeSetText(form, `Description${i}`, document.getElementById(`sp-desc-${i}`).value);
        safeSetText(form, `Unit Price${i}`, document.getElementById(`sp-price-${i}`).value);
        safeSetText(form, `Total${i}`, document.getElementById(`sp-tot-${i}`).value);
      }

      safeSetText(form, 'CSP', document.getElementById('fsr-csp').value);
      safeSetText(form, 'Total4', document.getElementById('fsr-svc-charge').value);
      safeSetText(form, 'Total5', document.getElementById('fsr-total-amt').value || document.getElementById('fsr-vat').value);

      safeSetCheck(form, 'Check Box1', document.getElementById('fsr-part-warranty').checked);
      safeSetCheck(form, 'Check Box2', document.getElementById('fsr-part-charge').checked);

      const cmtLines = (document.getElementById('fsr-comments').value || '').split('\n');
      safeSetText(form, 'comments1', cmtLines[0] || '');
      safeSetText(form, 'comments2', cmtLines[1] || '');

      safeSetCheck(form, 'Check Box8', document.getElementById('fsr-bot-warranty').checked);
      safeSetCheck(form, 'Check Box9', document.getElementById('fsr-bot-foc').checked);
      safeSetCheck(form, 'Check Box10', document.getElementById('fsr-bot-cont').checked);
      safeSetCheck(form, 'Check Box11', document.getElementById('fsr-bot-contract').checked);
      safeSetCheck(form, 'Check Box12', document.getElementById('fsr-bot-charge').checked);
      safeSetCheck(form, 'Check Box13', document.getElementById('fsr-bot-comp').checked);

      safeSetText(form, 'Signature1_es_:signer:signature', document.getElementById('fsr-cust-sig').value);
      safeSetText(form, 'Serviced by', document.getElementById('fsr-fse-sig').value);

      const page1 = pdfDoc.getPages()[0];
      await embedCanvasSig(pdfDoc, page1, 'sig-fsr-client', 75, 100, 150, 40);
      await embedCanvasSig(pdfDoc, page1, 'sig-fsr-eng', 375, 98, 150, 40);
      try { form.updateFieldAppearances(); } catch (e) {}

      return await pdfDoc.save();
    }

    async function buildFilledFsrPdfBytes() {
      const tpl = document.getElementById('fsr-template-select')?.value || 'new';
      if (tpl === 'original') return await buildOriginalFsrPdfBytes();
      return await buildNewFsrPdfBytes();
    }

    async function buildFilledPmsPdfBytes() {
      const pdfDoc = await PDFLib.PDFDocument.load(await loadPdfAsset('assets/FSR_PMSCHECKLIST.pdf'));
      const form = pdfDoc.getForm();
      const fieldMap = buildFieldMap(form);

      safeSetText(form, 'Text23', document.getElementById('pms-date').value, fieldMap);
      safeSetText(form, 'Text24', document.getElementById('pms-reported-by').value, fieldMap);
      safeSetText(form, 'Text25', document.getElementById('pms-cust-name').value, fieldMap);
      safeSetText(form, 'Text26', document.getElementById('pms-cust-addr').value, fieldMap);
      safeSetText(form, 'Text29', document.getElementById('pms-tel').value, fieldMap);
      safeSetText(form, 'Text27', document.getElementById('pms-install-date').value, fieldMap);
      safeSetText(form, 'Text28', document.getElementById('pms-env').value, fieldMap);

      document.querySelectorAll('[data-pms-field]').forEach(el => {
        const fname = el.getAttribute('data-pms-field');
        if (el.type === 'checkbox') safeSetCheck(form, fname, el.checked, fieldMap);
        else safeSetText(form, fname, el.value, fieldMap);
      });

      safeSetText(form, 'Text19', document.getElementById('pms-ack-name').value, fieldMap);
      safeSetText(form, 'Text20', document.getElementById('pms-ack-pos').value, fieldMap);
      safeSetText(form, 'Text21', document.getElementById('pms-ack-contact').value, fieldMap);
      safeSetText(form, 'Text22', document.getElementById('pms-ack-email').value, fieldMap);

      try { form.updateFieldAppearances(); } catch (e) {}

      const pmsPages = pdfDoc.getPages();
      const pmsFsrNo = (document.getElementById('pms-fsr-no')?.value || '').trim();
      if (pmsFsrNo && pmsPages[0]) {
        const boldFont = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
        const regFont = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
        pmsPages[0].drawText('FSR No.:', { x: 375, y: 788, size: 9, font: boldFont, color: PDFLib.rgb(0.06, 0.09, 0.16) });
        pmsPages[0].drawText(pmsFsrNo, { x: 418, y: 788, size: 9.5, font: regFont, color: PDFLib.rgb(0.02, 0.37, 0.27) });
      }
      await embedCanvasSig(pdfDoc, pmsPages[0], 'sig-pms-eng', 435, 688, 115, 28);
      if (pmsPages[1]) {
        await embedCanvasSig(pdfDoc, pmsPages[1], 'sig-pms-client', 143, 235, 135, 34);
      }

      return await pdfDoc.save();
    }

    async function renderPdfToContainer(pdfBytes, containerId, statusId) {
      const container = document.getElementById(containerId);
      const status = document.getElementById(statusId);
      status.textContent = 'Rendering...';
      try {
        const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
        const pdf = await loadingTask.promise;
        container.innerHTML = '';
        for (let p = 1; p <= pdf.numPages; p++) {
          const page = await pdf.getPage(p);
          const viewport = page.getViewport({ scale: 1.4 });
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: ctx, viewport }).promise;
          container.appendChild(canvas);
        }
        status.textContent = `Rendered (${pdf.numPages} page${pdf.numPages > 1 ? 's' : ''})`;
      } catch (err) {
        status.textContent = 'Preview error';
        container.innerHTML = `<div class="p-4 text-rose-600">Could not render preview: ${err.message}</div>`;
      }
    }

    async function renderFsrPreview() {
      try {
        const bytes = await buildFilledFsrPdfBytes();
        await renderPdfToContainer(bytes, 'fsr-pdf-preview', 'fsr-preview-status');
      } catch (err) {
        document.getElementById('fsr-preview-status').textContent = 'Preview error';
        document.getElementById('fsr-pdf-preview').innerHTML = `<div class="p-4 text-rose-600 text-xs">Preview error: ${err.message}</div>`;
      }
    }

    async function renderPmsPreview() {
      try {
        const bytes = await buildFilledPmsPdfBytes();
        await renderPdfToContainer(bytes, 'pms-pdf-preview', 'pms-preview-status');
      } catch (err) {
        document.getElementById('pms-preview-status').textContent = 'Preview error';
        document.getElementById('pms-pdf-preview').innerHTML = `<div class="p-4 text-rose-600 text-xs">Preview error: ${err.message}</div>`;
      }
    }

    function downloadPdfBytes(bytes, filename) {
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById('btn-fsr-preview').addEventListener('click', renderFsrPreview);
    document.getElementById('btn-fsr-download').addEventListener('click', async () => {
      const bytes = await buildFilledFsrPdfBytes();
      const fsrNo = (document.getElementById('fsr-no-input').value || 'FSR').replace(/[^a-zA-Z0-9_-]/g, '_');
      downloadPdfBytes(bytes, `${fsrNo}_Field_Service_Report.pdf`);
      showToast('Downloaded filled Field Service Report PDF.');
    });

    document.getElementById('btn-pms-preview').addEventListener('click', renderPmsPreview);
    document.getElementById('btn-pms-download').addEventListener('click', async () => {
      const bytes = await buildFilledPmsPdfBytes();
      const cust = (document.getElementById('pms-cust-name').value || 'PMS').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 24);
      downloadPdfBytes(bytes, `${cust}_PMS_Checklist.pdf`);
      showToast('Downloaded filled PMS Checklist PDF.');
    });

    document.getElementById('btn-fsr-reset').addEventListener('click', () => {
      ['fsr-no-input','fsr-time-arr','fsr-time-comp','fsr-customer','fsr-address','fsr-machine','fsr-serial','fsr-tr','fsr-tf','fsr-wp','fsr-ms','fsr-csp','fsr-svc-charge','fsr-vat','fsr-total-amt','fsr-comments','fsr-cust-sig','fsr-fse-sig'].forEach(id => {
        document.getElementById(id).value = '';
      });
      for (let i = 1; i <= 3; i++) {
        ['model','qty','part','desc','price','tot'].forEach(k => document.getElementById(`sp-${k}-${i}`).value = '');
      }
      const extraWrap = document.getElementById('fsr-extra-machines');
      if (extraWrap) extraWrap.innerHTML = '';
      if (typeof setActiveMachineTarget === 'function') setActiveMachineTarget(null);
      document.querySelectorAll('#tab-fsr input[type="checkbox"]').forEach(cb => cb.checked = false);
      clearSigPad('sig-fsr-client');
      clearSigPad('sig-fsr-eng');
      renderFsrPreview();
      showToast('FSR form cleared.');
    });

    document.getElementById('btn-pms-reset').addEventListener('click', () => {
      ['pms-fsr-no','pms-reported-by','pms-cust-name','pms-cust-addr','pms-tel','pms-install-date','pms-env','pms-ack-name','pms-ack-pos','pms-ack-contact','pms-ack-email'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const engSel = document.getElementById('pms-eng-select');
      const cliSel = document.getElementById('pms-cli-select');
      if (engSel) engSel.value = '';
      if (cliSel) cliSel.value = '';
      document.querySelectorAll('#tab-pms [data-pms-field]').forEach(el => {
        if (el.type === 'checkbox') el.checked = false;
        else el.value = '';
      });
      document.querySelectorAll('#tab-pms input[type="checkbox"]').forEach(cb => cb.checked = false);
      clearSigPad('sig-pms-client');
      clearSigPad('sig-pms-eng');
      renderPmsPreview();
      showToast('PMS Checklist cleared.');
    });

    // ==================== SAVE, EMAIL & HISTORY ====================
    function captureReportState(type) {
      const rootId = type === 'PMS' ? 'tab-pms' : 'tab-fsr';
      const root = document.getElementById(rootId);
      const fields = {};
      const radios = {};
      if (root) {
        root.querySelectorAll('input, textarea, select').forEach(el => {
          if (el.type === 'file') return;
          if (el.type === 'radio') {
            if (el.name && el.checked) radios[el.name] = el.value;
            return;
          }
          if (!el.id) return;
          if (el.type === 'checkbox') {
            fields[el.id] = !!el.checked;
          } else {
            fields[el.id] = el.value;
          }
        });
      }
      const sigIds = type === 'PMS' ? ['sig-pms-client', 'sig-pms-eng'] : ['sig-fsr-client', 'sig-fsr-eng'];
      const signatures = {};
      sigIds.forEach(cid => {
        const c = document.getElementById(cid);
        if (c && sigHasInk[cid]) {
          try { signatures[cid] = c.toDataURL('image/png'); } catch (e) {}
        }
      });
      const state = { fields, radios, signatures };
      if (type === 'FSR') {
        state.extraMachines = getAllFsrMachines().slice(1);
      }
      return state;
    }

    function restoreReportState(rec) {
      if (!rec || !rec.formState) {
        showToast('This saved record has no form snapshot to reload.');
        return;
      }
      if (rec.type === 'XRAY') {
        applyXrayState(rec.formState);
        saveXrayLocalState();
        switchTab('xray');
        showToast(`Loaded ${rec.ref || 'X-Ray Checklist'} into editor.`);
        return;
      }
      if (rec.type === 'INSTALL') {
        applyInstallState(rec.formState);
        saveInstallLocalState();
        switchTab('install');
        showToast(`Loaded ${rec.ref || 'Installation Report'} into editor.`);
        return;
      }
      const type = rec.type === 'PMS' ? 'PMS' : 'FSR';
      const rootId = type === 'PMS' ? 'tab-pms' : 'tab-fsr';
      const root = document.getElementById(rootId);
      const state = rec.formState || {};
      const fields = state.fields || {};
      const radios = state.radios || {};
      const signatures = state.signatures || {};

      if (type === 'FSR') {
        const extraWrap = document.getElementById('fsr-extra-machines');
        if (extraWrap) extraWrap.innerHTML = '';
        if (typeof setActiveMachineTarget === 'function') setActiveMachineTarget(null);
      }

      Object.keys(fields).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.type === 'checkbox') {
          el.checked = !!fields[id];
        } else {
          el.value = fields[id] ?? '';
        }
      });

      if (root) {
        Object.keys(radios).forEach(name => {
          root.querySelectorAll(`input[type="radio"][name="${CSS.escape(name)}"]`).forEach(r => {
            r.checked = (r.value === radios[name]);
          });
        });
      }

      if (type === 'FSR' && Array.isArray(state.extraMachines)) {
        state.extraMachines.forEach(m => {
          addExtraMachineRow(m.machine || '', m.serial || '');
        });
      }

      const sigIds = type === 'PMS' ? ['sig-pms-client', 'sig-pms-eng'] : ['sig-fsr-client', 'sig-fsr-eng'];
      sigIds.forEach(cid => {
        const c = document.getElementById(cid);
        if (!c) return;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        sigHasInk[cid] = false;
        if (signatures[cid]) {
          const img = new Image();
          img.onload = () => {
            ctx.clearRect(0, 0, c.width, c.height);
            ctx.drawImage(img, 0, 0, c.width, c.height);
            sigHasInk[cid] = true;
            if (type === 'PMS') renderPmsPreview(); else renderFsrPreview();
          };
          img.src = signatures[cid];
        }
      });

      if (typeof autoResizeAll === 'function') autoResizeAll();
      switchTab(type === 'PMS' ? 'pms' : 'fsr');
      if (type === 'PMS') renderPmsPreview(); else renderFsrPreview();
      showToast(`Loaded ${rec.ref || type} into editor.`);
    }

    function saveFsrRecord(silent = false) {
      const rec = {
        type: 'FSR',
        ref: document.getElementById('fsr-no-input').value || 'Unnumbered',
        date: document.getElementById('fsr-date').value,
        client: document.getElementById('fsr-customer').value || 'Unknown Client',
        engineer: document.getElementById('fsr-fse-sig').value || 'Unassigned',
        savedAt: new Date().toISOString(),
        formState: captureReportState('FSR')
      };
      historyList.unshift(rec);
      saveStore('fj_history_v1', historyList);
      refreshSelects();
      renderHistoryTable();
      if (!silent) showToast(`Saved ${rec.ref} to history.`);
      return rec;
    }

    function savePmsRecord(silent = false) {
      const pmsFsr = (document.getElementById('pms-fsr-no')?.value || '').trim();
      const rec = {
        type: 'PMS',
        ref: pmsFsr ? `PMS (${pmsFsr})` : ('PMS-' + (document.getElementById('pms-date').value || 'Report')),
        date: document.getElementById('pms-date').value,
        client: document.getElementById('pms-cust-name').value || 'Unknown Client',
        engineer: document.getElementById('pms-reported-by').value || 'Unassigned',
        savedAt: new Date().toISOString(),
        formState: captureReportState('PMS')
      };
      historyList.unshift(rec);
      saveStore('fj_history_v1', historyList);
      refreshSelects();
      renderHistoryTable();
      if (!silent) showToast('Saved PMS record to history.');
      return rec;
    }

    function openEmailClient(to, subject, body) {
      const mailto = `mailto:${encodeURIComponent(to || '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const a = document.createElement('a');
      a.href = mailto;
      a.click();
    }

    document.getElementById('btn-fsr-save').addEventListener('click', () => saveFsrRecord(false));
    document.getElementById('btn-pms-save').addEventListener('click', () => savePmsRecord(false));

    document.getElementById('btn-fsr-email-save').addEventListener('click', async () => {
      const rec = saveFsrRecord(true);
      const fsrNo = (document.getElementById('fsr-no-input').value || 'FSR').replace(/[^a-zA-Z0-9_-]/g, '_');
      const fileName = `${fsrNo}_Field_Service_Report.pdf`;
      try {
        const bytes = await buildFilledFsrPdfBytes();
        downloadPdfBytes(bytes, fileName);
      } catch (e) {}
      const cliIdx = document.getElementById('fsr-cli-select')?.value;
      const cli = cliIdx !== '' ? clients[parseInt(cliIdx, 10)] : null;
      const toEmail = (cli && cli.email) || document.getElementById('pms-ack-email')?.value || '';
      const machines = getAllFsrMachines().filter(m => m.machine || m.serial).map(m => `${m.machine}${m.serial ? ' (SN: ' + m.serial + ')' : ''}`).join(', ');
      const subject = `Fujifilm Field Service Report - ${rec.ref} - ${rec.client}`;
      const body = [
        `Dear ${rec.client},`,
        '',
        'Please find attached the Field Service Report with the following details:',
        `FSR No.: ${rec.ref}`,
        `Date: ${rec.date || 'N/A'}`,
        `Machine(s): ${machines || 'N/A'}`,
        `Serviced By: ${rec.engineer}`,
        '',
        `(Attached file downloaded: ${fileName})`,
        '',
        'Best regards,',
        rec.engineer
      ].join('\n');
      openEmailClient(toEmail, subject, body);
      showToast(`Saved ${rec.ref}, downloaded PDF, and opened email draft.`);
    });

    document.getElementById('btn-pms-email-save').addEventListener('click', async () => {
      const rec = savePmsRecord(true);
      const cust = (document.getElementById('pms-cust-name').value || 'PMS').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 24);
      const fileName = `${cust}_PMS_Checklist.pdf`;
      try {
        const bytes = await buildFilledPmsPdfBytes();
        downloadPdfBytes(bytes, fileName);
      } catch (e) {}
      const cliIdx = document.getElementById('pms-cli-select')?.value;
      const cli = cliIdx !== '' ? clients[parseInt(cliIdx, 10)] : null;
      const toEmail = document.getElementById('pms-ack-email')?.value || (cli && cli.email) || '';
      const pmsFsr = (document.getElementById('pms-fsr-no')?.value || '').trim();
      const subject = `Fujifilm PMS Checklist - ${pmsFsr || rec.date || 'Report'} - ${rec.client}`;
      const body = [
        `Dear ${rec.client},`,
        '',
        'Please find attached the Preventive Maintenance Service (PMS) Checklist:',
        pmsFsr ? `FSR No.: ${pmsFsr}` : null,
        `Date: ${rec.date || 'N/A'}`,
        `Reported By: ${rec.engineer}`,
        '',
        `(Attached file downloaded: ${fileName})`,
        '',
        'Best regards,',
        rec.engineer
      ].filter(v => v !== null).join('\n');
      openEmailClient(toEmail, subject, body);
      showToast('Saved PMS record, downloaded PDF, and opened email draft.');
    });

    function renderHistoryTable() {
      const tbody = document.getElementById('hist-table-body');
      const q = (document.getElementById('hist-search')?.value || '').trim().toLowerCase();
      const rows = historyList.map((h, i) => ({ h, i })).filter(({ h }) => {
        if (!q) return true;
        return [h.type, h.ref, h.date, h.client, h.engineer].some(v => String(v || '').toLowerCase().includes(q));
      });
      tbody.innerHTML = rows.length ? rows.map(({ h, i }) => `
        <tr class="hover:bg-slate-50">
          <td class="p-2.5"><span class="px-2 py-0.5 rounded text-xs font-semibold ${h.type === 'FSR' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}">${escapeHtml(h.type || 'FSR')}</span></td>
          <td class="p-2.5 font-mono text-xs">${escapeHtml(h.ref || 'Unnumbered')} <div class="text-slate-400">${escapeHtml(h.date || '')}</div></td>
          <td class="p-2.5">${escapeHtml(h.client || '')}</td>
          <td class="p-2.5 text-slate-600">${escapeHtml(h.engineer || '')}</td>
          <td class="p-2.5 text-right whitespace-nowrap">
            ${h.formState ? `<button type="button" onclick="loadHistory(${i})" class="text-xs font-semibold text-emerald-700 hover:underline mr-2">Load</button>` : ''}
            <button type="button" onclick="exportHistoryItem(${i})" class="text-xs font-semibold text-sky-700 hover:underline mr-2">Export</button>
            <button type="button" onclick="deleteHistory(${i})" class="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="5" class="p-4 text-center text-slate-400">No saved records yet.</td></tr>';
    }

    window.loadHistory = function(i) {
      const rec = historyList[i];
      if (!rec) return;
      restoreReportState(rec);
    };

    window.exportHistoryItem = function(i) {
      const rec = historyList[i];
      if (!rec) return;
      const safeRef = String(rec.ref || rec.type || 'report').replace(/[^a-zA-Z0-9_-]/g, '_');
      downloadJson(rec, `${safeRef}_report.json`);
      showToast(`Exported ${rec.ref || 'report'} JSON.`);
    };

    window.deleteHistory = function(i) {
      historyList.splice(i, 1);
      saveStore('fj_history_v1', historyList);
      refreshSelects();
      renderHistoryTable();
    };

    document.getElementById('hist-search')?.addEventListener('input', renderHistoryTable);

    document.getElementById('btn-export-hist')?.addEventListener('click', () => {
      if (!historyList.length) {
        showToast('No saved reports to export.');
        return;
      }
      downloadJson(historyList, 'fujifilm_saved_reports.json');
      showToast('Exported saved reports JSON.');
    });

    document.getElementById('btn-import-hist')?.addEventListener('click', () => {
      document.getElementById('hist-import-file')?.click();
    });

    document.getElementById('hist-import-file')?.addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          let records = [];
          if (Array.isArray(parsed)) records = parsed;
          else if (parsed && Array.isArray(parsed.reports)) records = parsed.reports;
          else if (parsed && Array.isArray(parsed.history)) records = parsed.history;
          else if (parsed && Array.isArray(parsed.savedReports)) records = parsed.savedReports;
          else if (parsed && Array.isArray(parsed.data)) records = parsed.data;
          else if (parsed && typeof parsed === 'object') records = [parsed];

          let added = 0, updated = 0;
          records.forEach(raw => {
            if (!raw || typeof raw !== 'object') return;
            const hasCore = raw.ref || raw.client || raw.date || raw.formState;
            if (!hasCore) return;
            const rawType = String(raw.type || '').toUpperCase(); const type = rawType === 'PMS' ? 'PMS' : (rawType === 'XRAY' ? 'XRAY' : (rawType === 'INSTALL' ? 'INSTALL' : 'FSR'));
            const rec = {
              type,
              ref: String(raw.ref || (type === 'PMS' ? 'PMS-Report' : 'Unnumbered')),
              date: String(raw.date || ''),
              client: String(raw.client || 'Unknown Client'),
              engineer: String(raw.engineer || 'Unassigned'),
              savedAt: String(raw.savedAt || new Date().toISOString())
            };
            if (raw.formState && typeof raw.formState === 'object') {
              rec.formState = raw.formState;
            }
            const idx = historyList.findIndex(h =>
              h.type === rec.type && h.ref === rec.ref && h.savedAt === rec.savedAt
            );
            if (idx >= 0) {
              historyList[idx] = rec;
              updated++;
            } else {
              historyList.unshift(rec);
              added++;
            }
          });

          if (!added && !updated) {
            showToast('No valid saved report records found in JSON.');
          } else {
            saveStore('fj_history_v1', historyList);
            refreshSelects();
            renderHistoryTable();
            showToast(`Imported reports: ${added} added, ${updated} updated.`);
          }
        } catch (err) {
          showToast('Failed to import reports JSON. Check file format.');
        } finally {
          ev.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    attachClearDbHandler('btn-clear-hist', () => {
      historyList = [];
      saveStore('fj_history_v1', historyList);
      refreshSelects();
      renderHistoryTable();
      showToast('Saved report history cleared.');
    });

    // ==================== SIGNATURE PADS ====================
    const sigHasInk = {};
    function initSigPad(canvasId, clearBtnId) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      sigHasInk[canvasId] = false;
      let drawing = false;

      function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: (clientX - rect.left) * (canvas.width / rect.width),
          y: (clientY - rect.top) * (canvas.height / rect.height)
        };
      }
      function start(e) {
        e.preventDefault();
        drawing = true;
        sigHasInk[canvasId] = true;
        const p = getPos(e);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      }
      function move(e) {
        if (!drawing) return;
        e.preventDefault();
        const p = getPos(e);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      function end() {
        if (!drawing) return;
        drawing = false;
        mirrorSigPair(canvasId);
      }

      canvas.addEventListener('mousedown', start);
      canvas.addEventListener('mousemove', move);
      window.addEventListener('mouseup', end);
      canvas.addEventListener('touchstart', start, { passive: false });
      canvas.addEventListener('touchmove', move, { passive: false });
      window.addEventListener('touchend', end);

      const clearBtn = document.getElementById(clearBtnId);
      if (clearBtn) clearBtn.addEventListener('click', () => {
        clearSigPad(canvasId);
        if (isSyncEnabled()) {
          const pair = getSigPair(canvasId);
          if (pair) clearSigPad(pair);
        }
      });
    }

    function getSigPair(canvasId) {
      const map = {
        'sig-fsr-client': 'sig-pms-client',
        'sig-pms-client': 'sig-fsr-client',
        'sig-fsr-eng': 'sig-pms-eng',
        'sig-pms-eng': 'sig-fsr-eng'
      };
      return map[canvasId] || null;
    }

    function mirrorSigPair(srcId) {
      if (!isSyncEnabled()) return;
      const dstId = getSigPair(srcId);
      if (!dstId) return;
      const src = document.getElementById(srcId);
      const dst = document.getElementById(dstId);
      if (!src || !dst) return;
      const dctx = dst.getContext('2d');
      dctx.clearRect(0, 0, dst.width, dst.height);
      dctx.drawImage(src, 0, 0);
      sigHasInk[dstId] = sigHasInk[srcId];
    }

    function clearSigPad(canvasId) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
      sigHasInk[canvasId] = false;
    }

    async function embedCanvasSig(pdfDoc, page, canvasId, x, y, w, h) {
      if (!sigHasInk[canvasId]) return;
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const dataUrl = canvas.toDataURL('image/png');
      const pngBytes = b64ToUint8(dataUrl.split(',')[1]);
      const pngImg = await pdfDoc.embedPng(pngBytes);
      page.drawImage(pngImg, { x, y, width: w, height: h });
    }

    // ==================== MACHINE / EQUIPMENT CATALOG ====================
    function formatEquipmentLabel(eq) {
      if (!eq) return '';
      return eq.model ? `${eq.unit} (${eq.model})` : eq.unit;
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    }

    function getUniqueModalities() {
      const seen = new Set();
      equipmentList.forEach(eq => { if (eq.modality) seen.add(eq.modality.trim()); });
      return Array.from(seen);
    }

    function refreshEquipmentDatalist() {
      const dl = document.getElementById('eq-modality-datalist');
      if (!dl) return;
      dl.innerHTML = getUniqueModalities().map(m => `<option value="${escapeHtml(m)}"></option>`).join('');
      const badge = document.getElementById('fsr-eq-count-badge');
      if (badge) badge.textContent = equipmentList.length;
    }

    function populateModalitySelect(selectedModality = '') {
      const modSel = document.getElementById('fsr-eq-modality');
      if (!modSel) return;
      const mods = getUniqueModalities();
      modSel.innerHTML = '<option value="">-- All Modalities --</option>' +
        mods.map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');
      if (selectedModality && mods.includes(selectedModality)) modSel.value = selectedModality;
      populateUnitSelect();
    }

    function populateUnitSelect(selectedUnit = '') {
      const modVal = document.getElementById('fsr-eq-modality')?.value || '';
      const unitSel = document.getElementById('fsr-eq-unit');
      if (!unitSel) return;
      const filtered = modVal ? equipmentList.filter(e => e.modality === modVal) : equipmentList;
      const units = Array.from(new Set(filtered.map(e => e.unit).filter(Boolean)));
      unitSel.innerHTML = '<option value="">-- Select System Unit --</option>' +
        units.map(u => `<option value="${escapeHtml(u)}">${escapeHtml(u)}</option>`).join('');
      if (selectedUnit && units.includes(selectedUnit)) unitSel.value = selectedUnit;
      populateModelSelect();
    }

    function populateModelSelect(selectedModel = '') {
      const modVal = document.getElementById('fsr-eq-modality')?.value || '';
      const unitVal = document.getElementById('fsr-eq-unit')?.value || '';
      const modelSel = document.getElementById('fsr-eq-model');
      if (!modelSel) return;
      const filtered = equipmentList.filter(e =>
        (!modVal || e.modality === modVal) &&
        (!unitVal || e.unit === unitVal)
      );
      const models = Array.from(new Set(filtered.map(e => e.model || 'N/A')));
      modelSel.innerHTML = '<option value="">-- Select Model --</option>' +
        models.map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');
      if (selectedModel && models.includes(selectedModel)) modelSel.value = selectedModel;
    }

    let activeMachineRowEl = null;

    function setActiveMachineTarget(rowEl) {
      if (rowEl && !document.body.contains(rowEl)) rowEl = null;
      activeMachineRowEl = rowEl;
      const hint = document.getElementById('fsr-active-row-hint');
      if (hint) {
        if (!rowEl) {
          hint.textContent = 'Selector fills: Primary Machine';
        } else {
          const rows = Array.from(document.querySelectorAll('#fsr-extra-machines [data-extra-machine-row]'));
          const idx = rows.indexOf(rowEl);
          hint.textContent = idx >= 0 ? `Selector fills: Additional Machine #${idx + 1}` : 'Selector fills: Primary Machine';
        }
      }
    }

    function addExtraMachineRow(machineVal = '', serialVal = '') {
      const wrap = document.getElementById('fsr-extra-machines');
      if (!wrap) return null;
      const row = document.createElement('div');
      row.setAttribute('data-extra-machine-row', '1');
      row.className = 'grid grid-cols-1 sm:grid-cols-12 gap-2 items-end bg-slate-50/80 border border-slate-200 rounded-lg p-2';
      row.innerHTML = `
        <div class="sm:col-span-6">
          <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Additional Machine Type</label>
          <textarea rows="1" wrap="off" placeholder="Select above or type machine..." class="extra-machine-name w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm bg-white whitespace-nowrap overflow-x-auto overflow-y-hidden resize-none leading-snug">${escapeHtml(machineVal)}</textarea>
        </div>
        <div class="sm:col-span-5">
          <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Serial No.</label>
          <textarea rows="1" placeholder="Serial No." class="extra-machine-serial w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm bg-white overflow-hidden resize-none leading-snug">${escapeHtml(serialVal)}</textarea>
        </div>
        <div class="sm:col-span-1 flex justify-end">
          <button type="button" class="btn-remove-machine-row px-2 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold" title="Remove machine row">&times;</button>
        </div>
      `;
      wrap.appendChild(row);
      setActiveMachineTarget(row);
      const nameInput = row.querySelector('.extra-machine-name');
      const snInput = row.querySelector('.extra-machine-serial');
      nameInput?.addEventListener('focus', () => setActiveMachineTarget(row));
      snInput?.addEventListener('focus', () => setActiveMachineTarget(row));
      nameInput?.addEventListener('input', syncAllMachinesToPms);
      snInput?.addEventListener('input', syncAllMachinesToPms);
      row.querySelector('.btn-remove-machine-row')?.addEventListener('click', () => {
        if (activeMachineRowEl === row) setActiveMachineTarget(null);
        row.remove();
        setActiveMachineTarget(activeMachineRowEl);
        scheduleFsrPreview();
      });
      nameInput?.focus();
      return row;
    }

    function applyEquipmentToFsr(eq) {
      if (!eq) return;
      const label = formatEquipmentLabel(eq);
      if (activeMachineRowEl && document.body.contains(activeMachineRowEl)) {
        const extraName = activeMachineRowEl.querySelector('.extra-machine-name');
        if (extraName) extraName.value = label;
      } else {
        const machineEl = document.getElementById('fsr-machine');
        if (machineEl) machineEl.value = label;
      }
      const modSel = document.getElementById('fsr-eq-modality');
      if (modSel && eq.modality) {
        modSel.value = eq.modality;
        populateUnitSelect(eq.unit);
        populateModelSelect(eq.model || 'N/A');
      }
      syncAllMachinesToPms();
      scheduleFsrPreview();
      showToast(`Selected: ${label}`);
    }

    function renderEquipmentBrowser() {
      const container = document.getElementById('fsr-eq-list-container');
      if (!container) return;
      const q = (document.getElementById('fsr-eq-search')?.value || '').trim().toLowerCase();
      const modFilter = document.getElementById('fsr-eq-modality')?.value || '';

      const filtered = equipmentList.filter(eq => {
        if (modFilter && eq.modality !== modFilter) return false;
        if (!q) return true;
        return (
          (eq.modality || '').toLowerCase().includes(q) ||
          (eq.unit || '').toLowerCase().includes(q) ||
          (eq.model || '').toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        container.innerHTML = '<div class="text-xs text-slate-400 text-center py-4 bg-white rounded-lg border border-slate-200">No matching equipment found.</div>';
        return;
      }

      const grouped = new Map();
      filtered.forEach(eq => {
        const mod = eq.modality || 'OTHER';
        if (!grouped.has(mod)) grouped.set(mod, []);
        grouped.get(mod).push(eq);
      });

      let htmlOut = '';
      grouped.forEach((items, mod) => {
        htmlOut += `
          <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div class="bg-slate-100 px-2.5 py-1.5 flex items-center justify-between">
              <span class="text-[11px] font-bold text-slate-700 tracking-wide">${escapeHtml(mod)}</span>
              <span class="text-[10px] font-semibold text-slate-500">${items.length}</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${items.map(eq => `
                <div class="px-2.5 py-1.5 flex items-center justify-between gap-2 hover:bg-emerald-50/70 transition text-xs">
                  <button type="button" data-select-eq="${escapeHtml(eq.id)}" class="flex-1 text-left flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span class="font-semibold text-slate-800">${escapeHtml(eq.unit)}</span>
                    ${eq.model ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px]">${escapeHtml(eq.model)}</span>` : '<span class="text-[10px] text-slate-400 italic">No model code</span>'}
                  </button>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-select-eq="${escapeHtml(eq.id)}" class="px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-[11px]">Use</button>
                    ${eq.custom ? `<button type="button" data-del-eq="${escapeHtml(eq.id)}" class="px-1.5 py-0.5 rounded text-rose-600 hover:bg-rose-50 text-[11px] font-semibold" title="Remove custom equipment">Delete</button>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      });
      container.innerHTML = htmlOut;
    }

    function initEquipmentUI() {
      refreshEquipmentDatalist();
      populateModalitySelect();
      renderEquipmentBrowser();

      const modSel = document.getElementById('fsr-eq-modality');
      const unitSel = document.getElementById('fsr-eq-unit');
      const modelSel = document.getElementById('fsr-eq-model');

      modSel?.addEventListener('change', () => {
        populateUnitSelect();
        renderEquipmentBrowser();
      });

      unitSel?.addEventListener('change', () => {
        populateModelSelect();
        const modVal = modSel.value;
        const unitVal = unitSel.value;
        if (unitVal) {
          const matches = equipmentList.filter(e => (!modVal || e.modality === modVal) && e.unit === unitVal);
          if (matches.length === 1) {
            modelSel.value = matches[0].model || 'N/A';
            applyEquipmentToFsr(matches[0]);
          } else {
            if (activeMachineRowEl && document.body.contains(activeMachineRowEl)) {
              const extraName = activeMachineRowEl.querySelector('.extra-machine-name');
              if (extraName) extraName.value = unitVal;
            } else {
              document.getElementById('fsr-machine').value = unitVal;
            }
            syncAllMachinesToPms();
            scheduleFsrPreview();
          }
        }
      });

      modelSel?.addEventListener('change', () => {
        const modVal = modSel.value;
        const unitVal = unitSel.value;
        const modelVal = modelSel.value;
        if (!modelVal) return;
        const match = equipmentList.find(e =>
          (!modVal || e.modality === modVal) &&
          (!unitVal || e.unit === unitVal) &&
          ((e.model || 'N/A') === modelVal)
        );
        if (match) applyEquipmentToFsr(match);
      });

      document.getElementById('fsr-machine')?.addEventListener('focus', () => setActiveMachineTarget(null));
      document.getElementById('fsr-serial')?.addEventListener('focus', () => setActiveMachineTarget(null));
      document.getElementById('btn-add-machine-row')?.addEventListener('click', () => {
        addExtraMachineRow();
      });

      document.getElementById('btn-toggle-eq-browser')?.addEventListener('click', () => {
        const browser = document.getElementById('fsr-eq-browser');
        if (!browser) return;
        browser.classList.toggle('hidden');
        if (!browser.classList.contains('hidden')) renderEquipmentBrowser();
      });

      document.getElementById('fsr-eq-search')?.addEventListener('input', renderEquipmentBrowser);

      document.getElementById('fsr-eq-list-container')?.addEventListener('click', (ev) => {
        const selBtn = ev.target.closest('[data-select-eq]');
        if (selBtn) {
          const id = selBtn.getAttribute('data-select-eq');
          const eq = equipmentList.find(e => e.id === id);
          if (eq) applyEquipmentToFsr(eq);
          return;
        }

        const delBtn = ev.target.closest('[data-del-eq]');
        if (delBtn) {
          const id = delBtn.getAttribute('data-del-eq');
          equipmentList = equipmentList.filter(e => e.id !== id);
          saveStore('fj_equipment_v1', equipmentList);
          refreshEquipmentDatalist();
          populateModalitySelect(modSel.value);
          renderEquipmentBrowser();
          showToast('Custom equipment removed.');
        }
      });

      // Add Equipment Modal
      const modal = document.getElementById('modal-add-equipment');
      const openModal = () => {
        if (!modal) return;
        refreshEquipmentDatalist();
        const modInput = document.getElementById('new-eq-modality');
        if (modInput && modSel?.value) modInput.value = modSel.value;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      };
      const closeModal = () => {
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      };

      document.getElementById('btn-open-add-eq')?.addEventListener('click', openModal);
      document.getElementById('btn-close-add-eq')?.addEventListener('click', closeModal);
      document.getElementById('btn-cancel-add-eq')?.addEventListener('click', closeModal);
      modal?.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });

      document.getElementById('form-add-equipment')?.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const modality = (document.getElementById('new-eq-modality').value || '').trim().toUpperCase();
        const unit = (document.getElementById('new-eq-unit').value || '').trim();
        const model = (document.getElementById('new-eq-model').value || '').trim();
        const applyNow = document.getElementById('new-eq-apply').checked;

        if (!modality || !unit) {
          showToast('Please enter both Modality and System Unit Name.', true);
          return;
        }

        const newEq = {
          id: 'eq-custom-' + Date.now(),
          modality,
          unit,
          model,
          custom: true
        };
        equipmentList.push(newEq);
        syncEquipmentEverywhere();
        populateModalitySelect(modality);
        document.getElementById('form-add-equipment').reset();
        document.getElementById('new-eq-apply').checked = true;
        closeModal();
        if (applyNow) {
          applyEquipmentToFsr(newEq);
        } else {
          showToast(`Added ${formatEquipmentLabel(newEq)} under ${modality}.`);
        }
      });
    }

    // ==================== MACHINE DATABASE CRUD & IMPORT/EXPORT ====================
    function syncEquipmentEverywhere() {
      saveStore('fj_equipment_v1', equipmentList);
      refreshEquipmentDatalist();
      populateModalitySelect(document.getElementById('fsr-eq-modality')?.value || '');
      renderEquipmentBrowser();
      refreshSelects();
      renderMachinesTable();
    }

    function renderMachinesTable() {
      const tbody = document.getElementById('mach-table-body');
      if (!tbody) return;
      const q = (document.getElementById('mach-search')?.value || '').toLowerCase();
      const rows = equipmentList.map((m, i) => ({ m, i })).filter(({ m }) =>
        (m.modality || '').toLowerCase().includes(q) ||
        (m.unit || '').toLowerCase().includes(q) ||
        (m.model || '').toLowerCase().includes(q)
      );
      tbody.innerHTML = rows.length ? rows.map(({ m, i }) => `
        <tr class="hover:bg-slate-50">
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-semibold">${escapeHtml(m.modality)}</span></td>
          <td class="p-2.5 font-medium text-slate-800">${escapeHtml(m.unit)}</td>
          <td class="p-2.5 font-mono text-xs text-slate-600">${m.model ? escapeHtml(m.model) : '<span class="text-slate-400">—</span>'}</td>
          <td class="p-2.5 text-right space-x-2">
            <button type="button" onclick="editMachine(${i})" class="text-xs font-semibold text-emerald-700 hover:underline">Edit</button>
            <button type="button" onclick="deleteMachine(${i})" class="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="4" class="p-4 text-center text-slate-400">No machines found.</td></tr>';
    }

    window.editMachine = function(i) {
      const m = equipmentList[i];
      if (!m) return;
      document.getElementById('mach-edit-idx').value = i;
      document.getElementById('mach-modality').value = m.modality || '';
      document.getElementById('mach-unit').value = m.unit || '';
      document.getElementById('mach-model').value = m.model || '';
      document.getElementById('btn-mach-submit').textContent = 'Update';
      document.getElementById('btn-mach-cancel').classList.remove('hidden');
    };

    window.deleteMachine = function(i) {
      equipmentList.splice(i, 1);
      syncEquipmentEverywhere();
      showToast('Machine deleted.');
    };

    document.getElementById('mach-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const idx = parseInt(document.getElementById('mach-edit-idx').value, 10);
      const modality = (document.getElementById('mach-modality').value || '').trim().toUpperCase();
      const unit = (document.getElementById('mach-unit').value || '').trim();
      const model = (document.getElementById('mach-model').value || '').trim();
      if (!modality || !unit) {
        showToast('Please enter both Modality and System Unit Name.', true);
        return;
      }
      if (idx >= 0 && equipmentList[idx]) {
        equipmentList[idx] = { ...equipmentList[idx], modality, unit, model };
        showToast('Machine updated.');
      } else {
        equipmentList.push({ id: 'eq-custom-' + Date.now(), modality, unit, model, custom: true });
        showToast('Machine added.');
      }
      document.getElementById('mach-form').reset();
      document.getElementById('mach-edit-idx').value = -1;
      document.getElementById('btn-mach-submit').textContent = 'Add Machine';
      document.getElementById('btn-mach-cancel').classList.add('hidden');
      syncEquipmentEverywhere();
    });

    document.getElementById('btn-mach-cancel')?.addEventListener('click', () => {
      document.getElementById('mach-form').reset();
      document.getElementById('mach-edit-idx').value = -1;
      document.getElementById('btn-mach-submit').textContent = 'Add Machine';
      document.getElementById('btn-mach-cancel').classList.add('hidden');
    });

    document.getElementById('mach-search')?.addEventListener('input', renderMachinesTable);
    document.getElementById('btn-export-mach')?.addEventListener('click', () => downloadJson(equipmentList, 'fujifilm_machines.json'));
    document.getElementById('btn-import-mach')?.addEventListener('click', () => document.getElementById('mach-import-file').click());

    document.getElementById('mach-import-file')?.addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const records = parseImportRecords(String(reader.result || ''), file.name);
          let added = 0, updated = 0;
          records.forEach((raw, idx) => {
            const modality = pickField(raw, ['modality', 'machinetype', 'type', 'category']).toUpperCase();
            const unit = pickField(raw, ['unit', 'systemunitname', 'systemunit', 'units', 'name']);
            const model = pickField(raw, ['model', 'modelno', 'modelcode']);
            if (!modality || !unit) return;
            const existingIdx = equipmentList.findIndex(m =>
              (m.modality || '').toUpperCase() === modality &&
              (m.unit || '').toLowerCase() === unit.toLowerCase() &&
              (m.model || '').toLowerCase() === model.toLowerCase()
            );
            if (existingIdx >= 0) {
              equipmentList[existingIdx] = { ...equipmentList[existingIdx], modality, unit, model };
              updated++;
            } else {
              equipmentList.push({ id: 'eq-imp-' + Date.now() + '-' + idx, modality, unit, model, custom: true });
              added++;
            }
          });
          if (added + updated === 0) {
            showToast('No valid machine records found (requires Modality and System Unit Name).', true);
          } else {
            syncEquipmentEverywhere();
            showToast(`Imported machines: ${added} added, ${updated} updated.`);
          }
        } catch (err) {
          showToast('Failed to parse machine file. Use valid JSON or CSV.', true);
        } finally {
          ev.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    attachClearDbHandler('btn-clear-mach', () => {
      equipmentList = [];
      syncEquipmentEverywhere();
      showToast('Machine database cleared.');
    });

    // ==================== X-RAY CHECKLIST MODULE ====================
    const XRAY_STORAGE_KEY = 'ffph_xray_pms_checklist_v1';

    function setXrayStatus(text) {
      const el = document.getElementById('xray-save-status');
      if (el) el.textContent = text;
    }

    function syncFgxrOtherVisibility() {
      const modelSel = document.getElementById('unitFgxrModel');
      const otherInput = document.getElementById('unitFgxrOther');
      if (!modelSel || !otherInput) return;
      if (modelSel.value === 'Others') {
        otherInput.classList.add('visible');
      } else {
        otherInput.classList.remove('visible');
      }
    }

    function syncMachineToXrayUnits(machine) {
      const m = (machine || '').toUpperCase();
      if (!m) return;
      const fgxrChk = document.getElementById('unitFgxrChk');
      const fgxrSel = document.getElementById('unitFgxrModel');
      if (m.includes('FGXR')) {
        if (fgxrChk) fgxrChk.checked = true;
        if (fgxrSel) {
          if (m.includes('40S')) fgxrSel.value = '40S';
          else if (m.includes('C40')) fgxrSel.value = 'C40';
          else if (m.includes('40')) fgxrSel.value = '40';
          syncFgxrOtherVisibility();
        }
      }
      const map = [
        ['GOPLUS', 'unit_goplus'],
        ['NANO', 'unit_nano'],
        ['SKANMOBILE', 'unit_skanmobile'],
        ['XAIR', 'unit_xair'],
        ['CROSS', 'unit_cross']
      ];
      map.forEach(([kw, field]) => {
        if (m.includes(kw)) {
          const cb = document.querySelector(`#tab-xray [data-field="${field}"]`);
          if (cb) cb.checked = true;
        }
      });
    }

    function collectXrayState() {
      const fields = {};
      document.querySelectorAll('#tab-xray [data-field]').forEach((el) => {
        const key = el.getAttribute('data-field');
        fields[key] = el.type === 'checkbox' ? el.checked : el.value;
      });
      const verdicts = {};
      document.querySelectorAll('#tab-xray input[data-group]:checked').forEach((el) => {
        const grp = el.getAttribute('data-group');
        verdicts[grp] = el.getAttribute('data-val');
      });
      const sigCanvas = document.getElementById('clientSigCanvas');
      return {
        template: 'FUJIFILM_XRAY_PMS_CHECKLIST',
        fields,
        verdicts,
        signatureDataUrl: sigCanvas ? sigCanvas.toDataURL('image/png') : ''
      };
    }

    function applyXrayState(state) {
      if (!state || typeof state !== 'object') return;
      if (state.fields) {
        document.querySelectorAll('#tab-xray [data-field]').forEach((el) => {
          const key = el.getAttribute('data-field');
          if (key in state.fields) {
            if (el.type === 'checkbox') el.checked = Boolean(state.fields[key]);
            else el.value = state.fields[key] ?? '';
          }
        });
      }
      document.querySelectorAll('#tab-xray input[data-group]').forEach((el) => {
        el.checked = false;
      });
      if (state.verdicts) {
        document.querySelectorAll('#tab-xray input[data-group]').forEach((el) => {
          const grp = el.getAttribute('data-group');
          const val = el.getAttribute('data-val');
          if (state.verdicts[grp] === val) el.checked = true;
        });
      }
      const canvas = document.getElementById('clientSigCanvas');
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (state.signatureDataUrl) {
          const img = new Image();
          img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          };
          img.src = state.signatureDataUrl;
        }
      }
      syncFgxrOtherVisibility();
    }

    function saveXrayLocalState() {
      try {
        localStorage.setItem(XRAY_STORAGE_KEY, JSON.stringify(collectXrayState()));
        setXrayStatus('Saved locally');
      } catch (e) {
        setXrayStatus('Unsaved');
      }
    }

    function loadXrayLocalState() {
      try {
        const raw = localStorage.getItem(XRAY_STORAGE_KEY);
        if (raw) {
          applyXrayState(JSON.parse(raw));
          setXrayStatus('Loaded saved draft');
        }
      } catch (e) {
        // Ignore storage restrictions
      }
    }

    function saveXrayRecord(silent = false) {
      const cust = (document.querySelector('#tab-xray [data-field="customer_name"]')?.value || '').trim() || 'Unknown Client';
      const dt = document.querySelector('#tab-xray [data-field="report_date"]')?.value || new Date().toISOString().slice(0, 10);
      const eng = (document.querySelector('#tab-xray [data-field="performed_by"]')?.value || '').trim() || 'Unassigned';
      const fsrNo = (document.getElementById('fsr-no-input')?.value || '').trim();
      const rec = {
        id: Date.now(),
        type: 'XRAY',
        ref: fsrNo ? `XRAY (${fsrNo})` : `XRAY-${dt}`,
        date: dt,
        client: cust,
        engineer: eng,
        savedAt: new Date().toLocaleString(),
        formState: collectXrayState()
      };
      historyList.unshift(rec);
      saveStore('fj_history_v1', historyList);
      renderHistoryTable();
      refreshSelects();
      saveXrayLocalState();
      if (!silent) showToast(`Saved ${rec.ref} to Saved tab.`);
      return rec;
    }

    function initXrayChecklistUI() {
      // Exclusive pass/fail checkboxes per group
      document.querySelectorAll('#tab-xray input[data-group]').forEach((chk) => {
        chk.addEventListener('change', function () {
          if (this.checked) {
            const grp = this.getAttribute('data-group');
            document.querySelectorAll(`#tab-xray input[data-group="${grp}"]`).forEach((other) => {
              if (other !== this) other.checked = false;
            });
          }
          saveXrayLocalState();
        });
      });

      document.querySelectorAll('#tab-xray [data-field]').forEach((el) => {
        el.addEventListener('input', saveXrayLocalState);
        el.addEventListener('change', saveXrayLocalState);
      });

      const fgxrModelEl = document.getElementById('unitFgxrModel');
      const fgxrChkEl = document.getElementById('unitFgxrChk');
      if (fgxrModelEl) {
        fgxrModelEl.addEventListener('change', function () {
          if (this.value && fgxrChkEl) fgxrChkEl.checked = true;
          syncFgxrOtherVisibility();
          saveXrayLocalState();
        });
      }

      // Signature canvas for X-Ray Checklist
      const sigCanvas = document.getElementById('clientSigCanvas');
      if (sigCanvas) {
        const sigCtx = sigCanvas.getContext('2d');
        sigCtx.lineWidth = 2;
        sigCtx.lineCap = 'round';
        sigCtx.lineJoin = 'round';
        sigCtx.strokeStyle = '#0f172a';
        let drawing = false;
        const getPos = (e) => {
          const rect = sigCanvas.getBoundingClientRect();
          const cx = e.touches ? e.touches[0].clientX : e.clientX;
          const cy = e.touches ? e.touches[0].clientY : e.clientY;
          return {
            x: (cx - rect.left) * (sigCanvas.width / rect.width),
            y: (cy - rect.top) * (sigCanvas.height / rect.height)
          };
        };
        const startDraw = (e) => {
          e.preventDefault();
          drawing = true;
          const p = getPos(e);
          sigCtx.beginPath();
          sigCtx.moveTo(p.x, p.y);
        };
        const moveDraw = (e) => {
          if (!drawing) return;
          e.preventDefault();
          const p = getPos(e);
          sigCtx.lineTo(p.x, p.y);
          sigCtx.stroke();
        };
        const endDraw = () => {
          if (!drawing) return;
          drawing = false;
          saveXrayLocalState();
        };
        sigCanvas.addEventListener('mousedown', startDraw);
        sigCanvas.addEventListener('mousemove', moveDraw);
        window.addEventListener('mouseup', endDraw);
        sigCanvas.addEventListener('touchstart', startDraw, { passive: false });
        sigCanvas.addEventListener('touchmove', moveDraw, { passive: false });
        sigCanvas.addEventListener('touchend', endDraw);

        document.getElementById('btnClearSig')?.addEventListener('click', () => {
          sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
          saveXrayLocalState();
        });
      }

      // Bidirectional sync for shared fields with FSR/PMS when Auto-Sync is enabled
      const xraySyncMap = [
        ['fsr-date', 'pms-date', 'report_date'],
        ['fsr-customer', 'pms-cust-name', 'customer_name'],
        ['fsr-address', 'pms-cust-addr', 'customer_address'],
        ['fsr-fse-sig', 'pms-reported-by', 'performed_by'],
        ['fsr-cust-sig', 'pms-ack-name', 'ack_keyperson']
      ];
      xraySyncMap.forEach(([fsrId, pmsId, xField]) => {
        const fsrEl = document.getElementById(fsrId);
        const pmsEl = document.getElementById(pmsId);
        const xEl = document.querySelector(`#tab-xray [data-field="${xField}"]`);
        if (!xEl) return;
        if (fsrEl) fsrEl.addEventListener('input', () => { if (isSyncEnabled()) { xEl.value = fsrEl.value; saveXrayLocalState(); } });
        if (pmsEl) pmsEl.addEventListener('input', () => { if (isSyncEnabled()) { xEl.value = pmsEl.value; saveXrayLocalState(); } });
        xEl.addEventListener('input', () => {
          if (isSyncEnabled()) {
            if (fsrEl) fsrEl.value = xEl.value;
            if (pmsEl) pmsEl.value = xEl.value;
          }
        });
      });

      // Action buttons
      document.getElementById('btn-xray-all-passed')?.addEventListener('click', () => {
        document.querySelectorAll('#tab-xray input[data-group][data-val="pass"]').forEach((el) => {
          el.checked = true;
        });
        document.querySelectorAll('#tab-xray input[data-group][data-val="fail"]').forEach((el) => {
          el.checked = false;
        });
        saveXrayLocalState();
        showToast('Marked all X-Ray checklist items as Passed.');
      });

      document.getElementById('btn-xray-save')?.addEventListener('click', () => saveXrayRecord(false));

      document.getElementById('btn-xray-email-save')?.addEventListener('click', () => {
        const rec = saveXrayRecord(true);
        const cliIdx = document.getElementById('xray-cli-select')?.value;
        const cli = cliIdx !== '' ? clients[parseInt(cliIdx, 10)] : null;
        const toEmail = document.querySelector('#tab-xray [data-field="ack_email"]')?.value || (cli && cli.email) || '';
        const subject = `Fujifilm X-Ray PMS Checklist - ${rec.ref} - ${rec.client}`;
        const body = [
          'Dear Valued Client,',
          '',
          'Please find attached the Fujifilm X-Ray Preventive Maintenance Checklist.',
          `Reference: ${rec.ref}`,
          `Date: ${rec.date || 'N/A'}`,
          `Customer: ${rec.client}`,
          `Performed By: ${rec.engineer}`,
          '',
          'Thank you,',
          'FUJIFILM Philippines Inc. — Medical Service'
        ].join('\n');
        openEmailClient(toEmail, subject, body);
        showToast('Saved X-Ray Checklist & opened email client.');
      });

      document.getElementById('btn-xray-print')?.addEventListener('click', () => {
        document.body.dataset.printTarget = 'xray';
        window.print();
        setTimeout(() => { delete document.body.dataset.printTarget; }, 500);
      });

      const resetBtn = document.getElementById('btn-xray-reset');
      if (resetBtn) {
        let confirmTimer = null;
        resetBtn.addEventListener('click', () => {
          if (resetBtn.dataset.armed !== '1') {
            resetBtn.dataset.armed = '1';
            resetBtn.textContent = 'Confirm Reset';
            clearTimeout(confirmTimer);
            confirmTimer = setTimeout(() => {
              resetBtn.dataset.armed = '';
              resetBtn.textContent = 'Reset';
            }, 3500);
            return;
          }
          resetBtn.dataset.armed = '';
          resetBtn.textContent = 'Reset';
          clearTimeout(confirmTimer);
          document.querySelectorAll('#tab-xray [data-field]').forEach((el) => {
            if (el.type === 'checkbox') el.checked = false;
            else el.value = '';
          });
          document.querySelectorAll('#tab-xray input[data-group]').forEach((el) => {
            el.checked = false;
          });
          const c = document.getElementById('clientSigCanvas');
          if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
          const xEng = document.getElementById('xray-eng-select');
          const xCli = document.getElementById('xray-cli-select');
          if (xEng) xEng.value = '';
          if (xCli) xCli.value = '';
          const today = new Date().toISOString().slice(0, 10);
          const rDate = document.querySelector('#tab-xray [data-field="report_date"]');
          if (rDate) rDate.value = today;
          syncFgxrOtherVisibility();
          try { localStorage.removeItem(XRAY_STORAGE_KEY); } catch (e) {}
          setXrayStatus('Cleared');
          showToast('X-Ray Checklist form reset.');
        });
      }

      loadXrayLocalState();
      const rDate = document.querySelector('#tab-xray [data-field="report_date"]');
      if (rDate && !rDate.value) rDate.value = new Date().toISOString().slice(0, 10);
      syncFgxrOtherVisibility();
    }

    // ==================== INSTALLATION REPORT MODULE ====================
    const INSTALL_STORAGE_KEY = 'ffph_install_report_v1';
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
    const INSTALL_CATEGORIES = [...new Set(INSTALL_MACHINE_DATA.map(m => m.category))];

    function setInstallStatus(text) {
      const el = document.getElementById('install-save-status');
      if (el) el.textContent = text;
    }

    function buildInstallEquipmentRow(initialData = null) {
      const tr = document.createElement('tr');

      const tdCat = document.createElement('td');
      const selCat = document.createElement('select');
      selCat.className = 'table-select cat-select';
      selCat.innerHTML = '<option value="">-- Select Category --</option>' +
        INSTALL_CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
      tdCat.appendChild(selCat);

      const tdUnit = document.createElement('td');
      const selUnit = document.createElement('select');
      selUnit.className = 'table-select unit-select';
      selUnit.innerHTML = '<option value="">-- Select Unit --</option>';
      tdUnit.appendChild(selUnit);

      const tdModel = document.createElement('td');
      const modelWrap = document.createElement('div');
      modelWrap.className = 'model-cell-wrap';

      const selModel = document.createElement('select');
      selModel.className = 'table-select model-select';
      selModel.innerHTML = '<option value="">-- Select Model --</option>';

      const customModelInput = document.createElement('input');
      customModelInput.type = 'text';
      customModelInput.className = 'cell-input custom-model-input';
      customModelInput.placeholder = 'Enter model...';
      customModelInput.style.display = 'none';

      modelWrap.appendChild(selModel);
      modelWrap.appendChild(customModelInput);
      tdModel.appendChild(modelWrap);

      const tdSerial = document.createElement('td');
      const inpSerial = document.createElement('input');
      inpSerial.type = 'text';
      inpSerial.className = 'cell-input install-serial-input';
      tdSerial.appendChild(inpSerial);

      const tdRem = document.createElement('td');
      const remWrap = document.createElement('div');
      remWrap.style.display = 'flex';
      remWrap.style.alignItems = 'center';

      const inpRem = document.createElement('input');
      inpRem.type = 'text';
      inpRem.className = 'cell-input install-rem-input';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'del-row-btn';
      delBtn.title = 'Remove row';
      delBtn.innerHTML = '&times;';
      delBtn.addEventListener('click', () => {
        if (document.querySelectorAll('#equipmentBody tr').length > 1) {
          tr.remove();
        } else {
          selCat.value = '';
          selCat.dispatchEvent(new Event('change'));
          inpSerial.value = '';
          inpRem.value = '';
        }
        saveInstallLocalState();
      });

      remWrap.appendChild(inpRem);
      remWrap.appendChild(delBtn);
      tdRem.appendChild(remWrap);

      selCat.addEventListener('change', () => {
        const chosenCat = selCat.value;
        selUnit.innerHTML = '<option value="">-- Select Unit --</option>';
        selModel.innerHTML = '<option value="">-- Select Model --</option>';
        selModel.style.display = 'block';
        customModelInput.style.display = 'none';
        customModelInput.value = '';

        if (chosenCat) {
          const units = [...new Set(INSTALL_MACHINE_DATA.filter(m => m.category === chosenCat).map(m => m.name))];
          units.forEach(u => {
            const opt = document.createElement('option');
            opt.value = u;
            opt.textContent = u;
            selUnit.appendChild(opt);
          });
        }
        saveInstallLocalState();
      });

      selUnit.addEventListener('change', () => {
        const chosenCat = selCat.value;
        const chosenUnit = selUnit.value;
        selModel.innerHTML = '<option value="">-- Select Model --</option>';
        customModelInput.value = '';

        if (chosenCat && chosenUnit) {
          const models = INSTALL_MACHINE_DATA
            .filter(m => m.category === chosenCat && m.name === chosenUnit)
            .map(m => m.model)
            .filter(mod => mod && mod.trim() !== '');

          if (models.length > 0) {
            selModel.style.display = 'block';
            customModelInput.style.display = 'none';
            models.forEach(mod => {
              const opt = document.createElement('option');
              opt.value = mod;
              opt.textContent = mod;
              selModel.appendChild(opt);
            });
            const customOpt = document.createElement('option');
            customOpt.value = '__CUSTOM__';
            customOpt.textContent = 'Other (Type model)...';
            selModel.appendChild(customOpt);
            if (models.length === 1) selModel.value = models[0];
          } else {
            selModel.style.display = 'none';
            customModelInput.style.display = 'block';
          }
        } else {
          selModel.style.display = 'block';
          customModelInput.style.display = 'none';
        }
        saveInstallLocalState();
      });

      selModel.addEventListener('change', () => {
        if (selModel.value === '__CUSTOM__') {
          selModel.style.display = 'none';
          customModelInput.style.display = 'block';
          customModelInput.focus();
        }
        saveInstallLocalState();
      });

      customModelInput.addEventListener('input', saveInstallLocalState);
      inpSerial.addEventListener('input', saveInstallLocalState);
      inpRem.addEventListener('input', saveInstallLocalState);

      tr.appendChild(tdCat);
      tr.appendChild(tdUnit);
      tr.appendChild(tdModel);
      tr.appendChild(tdSerial);
      tr.appendChild(tdRem);

      if (initialData) {
        if (initialData.category) {
          selCat.value = initialData.category;
          selCat.dispatchEvent(new Event('change'));
        }
        if (initialData.unit) {
          selUnit.value = initialData.unit;
          selUnit.dispatchEvent(new Event('change'));
        }
        if (initialData.customModel) {
          selModel.style.display = 'none';
          customModelInput.style.display = 'block';
          customModelInput.value = initialData.customModel;
        } else if (initialData.model) {
          selModel.value = initialData.model;
        }
        inpSerial.value = initialData.serial || '';
        inpRem.value = initialData.remarks || '';
      }

      return tr;
    }

    function addInstallEquipmentRow(initialData = null) {
      const tbody = document.getElementById('equipmentBody');
      if (tbody) tbody.appendChild(buildInstallEquipmentRow(initialData));
    }

    function collectInstallState() {
      const fields = {};
      document.querySelectorAll('#tab-install [data-install-field]').forEach((el) => {
        const key = el.getAttribute('data-install-field');
        fields[key] = el.type === 'checkbox' ? el.checked : el.value;
      });
      const rows = [];
      document.querySelectorAll('#equipmentBody tr').forEach((tr) => {
        const cat = tr.querySelector('.cat-select')?.value || '';
        const unit = tr.querySelector('.unit-select')?.value || '';
        const selModel = tr.querySelector('.model-select');
        const customInput = tr.querySelector('.custom-model-input');
        const isCustom = customInput && customInput.style.display !== 'none';
        rows.push({
          category: cat,
          unit,
          model: isCustom ? '' : (selModel?.value || ''),
          customModel: isCustom ? (customInput.value || '') : '',
          serial: tr.querySelector('.install-serial-input')?.value || '',
          remarks: tr.querySelector('.install-rem-input')?.value || ''
        });
      });
      return { template: 'FUJIFILM_INSTALLATION_REPORT', fields, rows };
    }

    function applyInstallState(state) {
      if (!state || typeof state !== 'object') return;
      if (state.fields) {
        document.querySelectorAll('#tab-install [data-install-field]').forEach((el) => {
          const key = el.getAttribute('data-install-field');
          if (key in state.fields) {
            if (el.type === 'checkbox') el.checked = Boolean(state.fields[key]);
            else el.value = state.fields[key] ?? '';
          }
        });
      }
      const tbody = document.getElementById('equipmentBody');
      if (tbody) {
        tbody.innerHTML = '';
        const rows = Array.isArray(state.rows) && state.rows.length ? state.rows : [null];
        rows.forEach(r => addInstallEquipmentRow(r));
      }
    }

    function saveInstallLocalState() {
      try {
        localStorage.setItem(INSTALL_STORAGE_KEY, JSON.stringify(collectInstallState()));
        setInstallStatus('Saved locally');
      } catch (e) {
        setInstallStatus('Unsaved');
      }
    }

    function loadInstallLocalState() {
      try {
        const raw = localStorage.getItem(INSTALL_STORAGE_KEY);
        if (raw) {
          applyInstallState(JSON.parse(raw));
          setInstallStatus('Loaded saved draft');
          return true;
        }
      } catch (e) {}
      return false;
    }

    function saveInstallRecord(silent = false) {
      const cust = (document.querySelector('#tab-install [data-install-field="customer_name"]')?.value || '').trim() || 'Unknown Client';
      const dt = (document.querySelector('#tab-install [data-install-field="report_date"]')?.value || '').trim() || new Date().toISOString().slice(0, 10);
      const eng = (document.querySelector('#tab-install [data-install-field="installed_by"]')?.value || '').trim() || 'Unassigned';
      const fsrNo = (document.getElementById('fsr-no-input')?.value || '').trim();
      const rec = {
        id: Date.now(),
        type: 'INSTALL',
        ref: fsrNo ? `INSTALL (${fsrNo})` : `INSTALL-${dt}`,
        date: dt,
        client: cust,
        engineer: eng,
        savedAt: new Date().toLocaleString(),
        formState: collectInstallState()
      };
      historyList.unshift(rec);
      saveStore('fj_history_v1', historyList);
      renderHistoryTable();
      refreshSelects();
      saveInstallLocalState();
      if (!silent) showToast(`Saved ${rec.ref} to Saved tab.`);
      return rec;
    }

    function initInstallReportUI() {
      document.getElementById('btn-install-add-row')?.addEventListener('click', () => {
        addInstallEquipmentRow();
        saveInstallLocalState();
      });

      document.querySelectorAll('#tab-install [data-install-field]').forEach((el) => {
        el.addEventListener('input', saveInstallLocalState);
        el.addEventListener('change', saveInstallLocalState);
      });

      const installSyncMap = [
        ['fsr-date', 'pms-date', 'report_date'],
        ['fsr-customer', 'pms-cust-name', 'customer_name'],
        ['fsr-address', 'pms-cust-addr', 'customer_address'],
        ['fsr-fse-sig', 'pms-reported-by', 'installed_by'],
        ['fsr-cust-sig', 'pms-ack-name', 'ack_keyperson']
      ];
      installSyncMap.forEach(([fsrId, pmsId, iField]) => {
        const fsrEl = document.getElementById(fsrId);
        const pmsEl = document.getElementById(pmsId);
        const iEl = document.querySelector(`#tab-install [data-install-field="${iField}"]`);
        if (!iEl) return;
        if (fsrEl) fsrEl.addEventListener('input', () => { if (isSyncEnabled()) { iEl.value = fsrEl.value; saveInstallLocalState(); } });
        if (pmsEl) pmsEl.addEventListener('input', () => { if (isSyncEnabled()) { iEl.value = pmsEl.value; saveInstallLocalState(); } });
        iEl.addEventListener('input', () => {
          if (isSyncEnabled()) {
            if (fsrEl) fsrEl.value = iEl.value;
            if (pmsEl) pmsEl.value = iEl.value;
          }
        });
      });

      document.getElementById('btn-install-save')?.addEventListener('click', () => saveInstallRecord(false));

      document.getElementById('btn-install-email-save')?.addEventListener('click', () => {
        const rec = saveInstallRecord(true);
        const cliIdx = document.getElementById('install-cli-select')?.value;
        const cli = cliIdx !== '' ? clients[parseInt(cliIdx, 10)] : null;
        const toEmail = document.querySelector('#tab-install [data-install-field="ack_email"]')?.value || (cli && cli.email) || '';
        const subject = `Fujifilm Installation Report - ${rec.ref} - ${rec.client}`;
        const body = [
          'Dear Valued Client,',
          '',
          'Please find attached the Fujifilm Installation Report.',
          `Reference: ${rec.ref}`,
          `Date: ${rec.date || 'N/A'}`,
          `Customer: ${rec.client}`,
          `Installed/Reported By: ${rec.engineer}`,
          '',
          'Thank you,',
          'FUJIFILM Philippines Inc. — Medical Service'
        ].join('\n');
        openEmailClient(toEmail, subject, body);
        showToast('Saved Installation Report & opened email client.');
      });

      document.getElementById('btn-install-print')?.addEventListener('click', () => {
        document.body.dataset.printTarget = 'install';
        window.print();
        setTimeout(() => { delete document.body.dataset.printTarget; }, 500);
      });

      const resetBtn = document.getElementById('btn-install-reset');
      if (resetBtn) {
        let confirmTimer = null;
        resetBtn.addEventListener('click', () => {
          if (resetBtn.dataset.armed !== '1') {
            resetBtn.dataset.armed = '1';
            resetBtn.textContent = 'Confirm Reset';
            clearTimeout(confirmTimer);
            confirmTimer = setTimeout(() => {
              resetBtn.dataset.armed = '';
              resetBtn.textContent = 'Reset';
            }, 3500);
            return;
          }
          resetBtn.dataset.armed = '';
          resetBtn.textContent = 'Reset';
          clearTimeout(confirmTimer);
          document.querySelectorAll('#tab-install [data-install-field]').forEach((el) => {
            if (el.type === 'checkbox') el.checked = false;
            else el.value = '';
          });
          const tbody = document.getElementById('equipmentBody');
          if (tbody) {
            tbody.innerHTML = '';
            addInstallEquipmentRow();
          }
          const iEng = document.getElementById('install-eng-select');
          const iCli = document.getElementById('install-cli-select');
          if (iEng) iEng.value = '';
          if (iCli) iCli.value = '';
          const rDate = document.querySelector('#tab-install [data-install-field="report_date"]');
          if (rDate) rDate.value = new Date().toISOString().slice(0, 10);
          try { localStorage.removeItem(INSTALL_STORAGE_KEY); } catch (e) {}
          setInstallStatus('Cleared');
          showToast('Installation Report form reset.');
        });
      }

      if (!loadInstallLocalState()) {
        addInstallEquipmentRow();
      }
      const rDate = document.querySelector('#tab-install [data-install-field="report_date"]');
      if (rDate && !rDate.value) rDate.value = new Date().toISOString().slice(0, 10);
    }

    // ==================== SUPABASE CLOUD SYNC ====================
    // Optional: paste your project URL & Anon Key here before uploading index.html to GitHub Pages
    const SUPABASE_DEFAULT_URL = '';
    const SUPABASE_DEFAULT_ANON_KEY = '';
    const SB_CFG_KEY = 'ff_sb_config_v1';

    let sbClient = null;
    let sbUser = null;
    let sbSuppressPush = false;
    const sbPushTimers = {};
    const sbSyncedIds = {
      ff_engineers: new Set(),
      ff_clients: new Set(),
      ff_machines: new Set(),
      ff_reports: new Set()
    };

    function getSbConfig() {
      try {
        const raw = localStorage.getItem(SB_CFG_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.url && parsed.anonKey) return parsed;
        }
      } catch (e) {}
      return { url: SUPABASE_DEFAULT_URL, anonKey: SUPABASE_DEFAULT_ANON_KEY };
    }

    function updateCloudBadge() {
      const btn = document.getElementById('btn-cloud-sync');
      const lbl = document.getElementById('cloud-sync-label');
      const banner = document.getElementById('sb-status-banner');
      const authActs = document.getElementById('sb-auth-actions');
      const signedActs = document.getElementById('sb-signedin-actions');
      if (!btn || !lbl) return;

      if (!sbClient) {
        lbl.textContent = 'Cloud: Local';
        btn.className = 'ml-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 px-2.5 py-1.5 rounded-lg transition';
        if (banner) banner.textContent = 'Not connected. Enter your Supabase Project URL and Anon Key below.';
        if (authActs) authActs.classList.remove('hidden');
        if (signedActs) signedActs.classList.add('hidden');
      } else if (!sbUser) {
        lbl.textContent = 'Cloud: Sign In';
        btn.className = 'ml-1 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1.5 rounded-lg transition';
        if (banner) banner.textContent = 'Connected to Supabase. Sign in to sync records across devices.';
        if (authActs) authActs.classList.remove('hidden');
        if (signedActs) signedActs.classList.add('hidden');
      } else {
        lbl.textContent = 'Cloud: Synced';
        btn.className = 'ml-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1.5 rounded-lg transition';
        if (banner) banner.textContent = `Signed in as ${sbUser.email}. Auto-syncing to Supabase.`;
        if (authActs) authActs.classList.add('hidden');
        if (signedActs) signedActs.classList.remove('hidden');
      }
    }

    function initSupabaseClient() {
      const cfg = getSbConfig();
      const urlEl = document.getElementById('sb-url');
      const anonEl = document.getElementById('sb-anon');
      if (urlEl && cfg.url) urlEl.value = cfg.url;
      if (anonEl && cfg.anonKey) anonEl.value = cfg.anonKey;

      if (cfg.url && cfg.anonKey && typeof window.supabase !== 'undefined') {
        try {
          sbClient = window.supabase.createClient(cfg.url, cfg.anonKey);
        } catch (e) {
          sbClient = null;
        }
      } else {
        sbClient = null;
      }
      updateCloudBadge();
    }

    function mapStoreKeyToTable(key) {
      if (key === 'fj_engineers_v1') return 'ff_engineers';
      if (key === 'fj_clients_v1') return 'ff_clients';
      if (key === 'fj_equipment_v1') return 'ff_machines';
      if (key === 'fj_history_v1') return 'ff_reports';
      return null;
    }

    function toSbRows(table, arr) {
      const now = new Date().toISOString();
      if (table === 'ff_engineers') {
        return (arr || []).map((e, idx) => ({
          id: String(e.id || `ENG-${idx}`),
          name: e.name || '',
          spec: e.spec || '',
          region: e.region || '',
          seq: Number.isFinite(Number(e.seq)) ? parseInt(e.seq, 10) : 1,
          updated_at: now
        }));
      }
      if (table === 'ff_clients') {
        return (arr || []).map((c, idx) => ({
          id: String(c.id || c.name || `CLI-${idx}`),
          name: c.name || '',
          address: c.address || '',
          machine: c.machine || '',
          serial: c.serial || '',
          tel: c.tel || '',
          install_date: c.installDate || '',
          keyperson: c.keyperson || '',
          email: c.email || '',
          updated_at: now
        }));
      }
      if (table === 'ff_machines') {
        return (arr || []).map((m, idx) => ({
          id: String(m.id || `eq-${idx}`),
          modality: m.modality || '',
          unit: m.unit || '',
          model: m.model || '',
          custom: Boolean(m.custom),
          updated_at: now
        }));
      }
      if (table === 'ff_reports') {
        return (arr || []).map((r) => ({
          id: Number(r.id) || Date.now(),
          type: r.type || 'FSR',
          ref: r.ref || '',
          date: r.date || '',
          client: r.client || '',
          engineer: r.engineer || '',
          saved_at: r.savedAt || '',
          form_state: r.formState || {},
          updated_at: now
        }));
      }
      return [];
    }

    async function pushStoreToSupabase(key, val) {
      if (!sbClient || !sbUser || sbSuppressPush) return;
      const table = mapStoreKeyToTable(key);
      if (!table) return;

      try {
        const rows = toSbRows(table, val);
        const currentIds = new Set(rows.map(r => String(r.id)));
        const deletedIds = Array.from(sbSyncedIds[table]).filter(id => !currentIds.has(id));

        if (deletedIds.length > 0) {
          const delVals = table === 'ff_reports' ? deletedIds.map(Number) : deletedIds;
          await sbClient.from(table).delete().in('id', delVals);
        }
        if (rows.length > 0) {
          const { error } = await sbClient.from(table).upsert(rows, { onConflict: 'id' });
          if (error) throw error;
        }
        sbSyncedIds[table] = currentIds;
      } catch (err) {
        console.warn('Supabase sync error:', err.message || err);
      }
    }

    function scheduleSupabasePush(key, val) {
      if (!sbClient || !sbUser || sbSuppressPush) return;
      if (!mapStoreKeyToTable(key)) return;
      clearTimeout(sbPushTimers[key]);
      sbPushTimers[key] = setTimeout(() => pushStoreToSupabase(key, val), 400);
    }

    async function syncFromSupabase() {
      if (!sbClient || !sbUser) return;
      try {
        const [engRes, cliRes, machRes, repRes] = await Promise.all([
          sbClient.from('ff_engineers').select('*').order('name'),
          sbClient.from('ff_clients').select('*').order('name'),
          sbClient.from('ff_machines').select('*').order('modality'),
          sbClient.from('ff_reports').select('*').order('id', { ascending: false })
        ]);
        if (engRes.error) throw engRes.error;
        if (cliRes.error) throw cliRes.error;
        if (machRes.error) throw machRes.error;
        if (repRes.error) throw repRes.error;

        sbSuppressPush = true;

        if (engRes.data && engRes.data.length > 0) {
          engineers = engRes.data.map(r => ({
            id: r.id, name: r.name, spec: r.spec, region: r.region, seq: r.seq || 1
          }));
          try { localStorage.setItem('fj_engineers_v1', JSON.stringify(engineers)); } catch (e) {}
          sbSyncedIds.ff_engineers = new Set(engineers.map(e => String(e.id)));
        } else if (engineers.length > 0) {
          sbSuppressPush = false;
          await pushStoreToSupabase('fj_engineers_v1', engineers);
          sbSuppressPush = true;
        }

        if (cliRes.data && cliRes.data.length > 0) {
          clients = cliRes.data.map(r => ({
            id: r.id, name: r.name, address: r.address, machine: r.machine,
            serial: r.serial, tel: r.tel, installDate: r.install_date,
            keyperson: r.keyperson, email: r.email
          }));
          try { localStorage.setItem('fj_clients_v1', JSON.stringify(clients)); } catch (e) {}
          sbSyncedIds.ff_clients = new Set(clients.map(c => String(c.id || c.name)));
        } else if (clients.length > 0) {
          sbSuppressPush = false;
          await pushStoreToSupabase('fj_clients_v1', clients);
          sbSuppressPush = true;
        }

        if (machRes.data && machRes.data.length > 0) {
          equipmentList = machRes.data.map(r => ({
            id: r.id, modality: r.modality, unit: r.unit, model: r.model, custom: Boolean(r.custom)
          }));
          try { localStorage.setItem('fj_equipment_v1', JSON.stringify(equipmentList)); } catch (e) {}
          sbSyncedIds.ff_machines = new Set(equipmentList.map(m => String(m.id)));
        } else if (equipmentList.length > 0) {
          sbSuppressPush = false;
          await pushStoreToSupabase('fj_equipment_v1', equipmentList);
          sbSuppressPush = true;
        }

        if (repRes.data && repRes.data.length > 0) {
          historyList = repRes.data.map(r => ({
            id: r.id, type: r.type, ref: r.ref, date: r.date,
            client: r.client, engineer: r.engineer, savedAt: r.saved_at,
            formState: r.form_state || {}
          }));
          try { localStorage.setItem('fj_history_v1', JSON.stringify(historyList)); } catch (e) {}
          sbSyncedIds.ff_reports = new Set(historyList.map(h => String(h.id)));
        } else if (historyList.length > 0) {
          sbSuppressPush = false;
          await pushStoreToSupabase('fj_history_v1', historyList);
          sbSuppressPush = true;
        }

        sbSuppressPush = false;
        refreshSelects();
        if (typeof syncEquipmentEverywhere === 'function') syncEquipmentEverywhere();
        renderEngineersTable();
        renderClientsTable();
        renderMachinesTable();
        renderHistoryTable();
        showToast('Synced database with Supabase.');
      } catch (err) {
        sbSuppressPush = false;
        showToast('Supabase sync failed: ' + (err.message || err), true);
      }
    }

    function initSupabaseUI() {
      initSupabaseClient();
      const modal = document.getElementById('modal-supabase');
      const openModal = () => modal && modal.classList.remove('hidden');
      const closeModal = () => modal && modal.classList.add('hidden');

      document.getElementById('btn-cloud-sync')?.addEventListener('click', openModal);
      document.getElementById('btn-close-sb-modal')?.addEventListener('click', closeModal);
      modal?.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });

      document.getElementById('btn-sb-save-cfg')?.addEventListener('click', () => {
        const url = (document.getElementById('sb-url')?.value || '').trim();
        const anonKey = (document.getElementById('sb-anon')?.value || '').trim();
        if (!url || !anonKey) {
          showToast('Please enter both Supabase URL and Anon Key.', true);
          return;
        }
        try { localStorage.setItem(SB_CFG_KEY, JSON.stringify({ url, anonKey })); } catch (e) {}
        initSupabaseClient();
        showToast('Supabase settings saved.');
      });

      document.getElementById('btn-sb-signin')?.addEventListener('click', async () => {
        if (!sbClient) { showToast('Save Supabase URL and Anon Key first.', true); return; }
        const email = (document.getElementById('sb-email')?.value || '').trim();
        const password = document.getElementById('sb-password')?.value || '';
        const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
        if (error) { showToast(error.message, true); return; }
        sbUser = data.user;
        updateCloudBadge();
        await syncFromSupabase();
        closeModal();
      });

      document.getElementById('btn-sb-signup')?.addEventListener('click', async () => {
        if (!sbClient) { showToast('Save Supabase URL and Anon Key first.', true); return; }
        const email = (document.getElementById('sb-email')?.value || '').trim();
        const password = document.getElementById('sb-password')?.value || '';
        const { data, error } = await sbClient.auth.signUp({ email, password });
        if (error) { showToast(error.message, true); return; }
        if (data.session) {
          sbUser = data.user;
          updateCloudBadge();
          await syncFromSupabase();
          closeModal();
        } else {
          showToast('Account created! Check your email to confirm, then Sign In.');
        }
      });

      document.getElementById('btn-sb-sync-now')?.addEventListener('click', async () => {
        await syncFromSupabase();
        await pushStoreToSupabase('fj_engineers_v1', engineers);
        await pushStoreToSupabase('fj_clients_v1', clients);
        await pushStoreToSupabase('fj_equipment_v1', equipmentList);
        await pushStoreToSupabase('fj_history_v1', historyList);
      });

      document.getElementById('btn-sb-signout')?.addEventListener('click', async () => {
        if (sbClient) await sbClient.auth.signOut();
        sbUser = null;
        updateCloudBadge();
        showToast('Signed out of Supabase.');
      });

      if (sbClient) {
        sbClient.auth.getSession().then(({ data }) => {
          if (data && data.session && data.session.user) {
            sbUser = data.session.user;
            updateCloudBadge();
            syncFromSupabase();
          }
        }).catch(() => {});
      }
    }

    // ==================== INIT ====================
    window.addEventListener('load', () => {
      initSigPad('sig-fsr-client', 'btn-clear-fsr-client');
      initSigPad('sig-fsr-eng', 'btn-clear-fsr-eng');
      initSigPad('sig-pms-client', 'btn-clear-pms-client');
      initSigPad('sig-pms-eng', 'btn-clear-pms-eng');
      if (typeof lucide !== 'undefined') lucide.createIcons();
      const today = new Date().toISOString().slice(0, 10);
      document.getElementById('fsr-date').value = today;
      document.getElementById('pms-date').value = today;
      buildPmsUI();
      initXrayChecklistUI();
      initInstallReportUI();
      initSupabaseUI();
      initEquipmentUI();
      refreshSelects();
      renderMachinesTable();
      renderEngineersTable();
      renderClientsTable();
      renderHistoryTable();
      renderFsrPreview();

      document.getElementById('fsr-template-select')?.addEventListener('change', (ev) => {
        const titleEl = document.getElementById('fsr-preview-title');
        if (titleEl) {
          titleEl.textContent = ev.target.value === 'original'
            ? 'Exact Template Preview (Medical FIELD SERVICE REPORT.pdf)'
            : 'Template Preview (Recreated Original Format FSR)';
        }
        renderFsrPreview();
      });
      document.getElementById('tab-fsr').addEventListener('input', scheduleFsrPreview);
      document.getElementById('tab-fsr').addEventListener('change', scheduleFsrPreview);
      document.getElementById('tab-pms').addEventListener('input', schedulePmsPreview);
      document.getElementById('tab-pms').addEventListener('change', schedulePmsPreview);
    });

    let _fsrTimer = null;
    function scheduleFsrPreview() {
      clearTimeout(_fsrTimer);
      _fsrTimer = setTimeout(renderFsrPreview, 350);
    }
    let _pmsTimer = null;
    function schedulePmsPreview() {
      clearTimeout(_pmsTimer);
      _pmsTimer = setTimeout(renderPmsPreview, 350);
    }
