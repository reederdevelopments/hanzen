// ============================================================================
// HANZEN LOSS ADJUSTERS — 10-THEME + 6-LAYOUT STUDIO, UNIFIED TABBED LOCATOR
// & LIVE OPENSTREETMAP / LEAFLET INTERACTIVE REGIONAL & PIN-DROP MAP
// ============================================================================

const HANZEN_THEMES = [
    { id: "sovereign-gold", name: "Sovereign Gold", desc: "WWLaw Reference: Midnight Navy & Gold", colors: ["#0d1828", "#c5a059", "#fcfaf5"], key: "1" },
    { id: "hanzen-cobalt", name: "Hanzen Cobalt", desc: "Original Brand Blue, Platinum & Outfit", colors: ["#091d36", "#2b8cbe", "#f4f8fb"], key: "2" },
    { id: "cape-emerald", name: "Cape Emerald", desc: "Private Wealth Green, Brass & Cormorant", colors: ["#07221b", "#c89d54", "#f7f6f0"], key: "3" },
    { id: "karoo-copper", name: "Karoo Copper", desc: "Warm Charcoal, Terracotta Bronze & Playfair", colors: ["#1c1917", "#c86d3b", "#faf7f2"], key: "4" },
    { id: "obsidian-cyber", name: "Obsidian Cyber", desc: "Full Dark Glassmorphic Cyan & Grotesk", colors: ["#060911", "#38bdf8", "#152036"], key: "5" },
    { id: "stellenbosch-bordeaux", name: "Stellenbosch Bordeaux", desc: "Winelands Burgundy, Rose Gold & Fraunces", colors: ["#280a14", "#d49b72", "#fdf8f8"], key: "6" },
    { id: "zurich-crimson", name: "Zurich Crimson", desc: "Swiss Reinsurance Slate, Red & Baskerville", colors: ["#121519", "#dc2626", "#f5f6f8"], key: "7" },
    { id: "atlantic-teal", name: "Atlantic Teal", desc: "Deep Ocean Teal, Amber Gold & DM Serif", colors: ["#062831", "#f59e0b", "#f3f9fa"], key: "8" },
    { id: "royal-amethyst", name: "Royal Amethyst", desc: "Executive Plum, Violet & Cinzel Classical", colors: ["#161026", "#a855f7", "#f8f7fc"], key: "9" },
    { id: "kalahari-nocturne", name: "Kalahari Nocturne", desc: "Dark Espresso, Molten Amber & Syne Display", colors: ["#0c0907", "#f59e0b", "#211a14"], key: "0" }
];

const HANZEN_LAYOUTS = [
    { id: "sovereign-classic", name: "Sovereign Classic", desc: "Balanced Centered Luxury & Wave Dividers", icon: "fa-crown", key: "Shift+1" },
    { id: "split-executive", name: "Split Executive", desc: "Asymmetric Two-Column Hero & Left Headers", icon: "fa-table-columns", key: "Shift+2" },
    { id: "bento-command", name: "Bento Command", desc: "Modular Multi-Span Bento Cards & Compact Grid", icon: "fa-grip", key: "Shift+3" },
    { id: "swiss-magazine", name: "Swiss Magazine", desc: "Sharp 0px Architectural Borders & Offset Shadows", icon: "fa-border-all", key: "Shift+4" },
    { id: "sidebar-dock", name: "Sidebar Dock", desc: "Fixed Left App Navigation Rail & Wide Workspace", icon: "fa-window-restore", key: "Shift+5" },
    { id: "panoramic-gallery", name: "Panoramic Gallery", desc: "1440px Ultra-Wide Cinema Showcase & Tall Cards", icon: "fa-panorama", key: "Shift+6" }
];

// 6 Regional Offices with GPS Coordinates for Live Map & Haversine Distance Calculation
const HANZEN_OFFICES_GPS = [
    {
        officeId: "worcester",
        branchId: "boland",
        name: "Worcester Head Office (Boland & West Coast)",
        city: "Worcester",
        lat: -33.6465,
        lng: 19.4485,
        responsible: "Andre Hanzen & Erich Hanzen",
        phone: "023 342 7770",
        email: "admin@hanzen.co.za",
        radiusKm: 185,
        color: "#2b8cbe"
    },
    {
        officeId: "upington",
        branchId: "northern-cape",
        name: "Upington Branch (Northern Cape & S. Namibia)",
        city: "Upington",
        lat: -28.4478,
        lng: 21.2561,
        responsible: "Rina / Gerrit Hough",
        phone: "054 331 3981",
        email: "rina@hanzen.co.za",
        radiusKm: 290,
        color: "#e68a2e"
    },
    {
        officeId: "capetown",
        branchId: "cape-peninsula",
        name: "Cape Town Branch (Cape Peninsula)",
        city: "Cape Town / Bellville",
        lat: -33.9050,
        lng: 18.6300,
        responsible: "Abrie Goosen & Andre Hanzen",
        phone: "021 981 9132",
        email: "abrieg@telkomsa.net",
        radiusKm: 75,
        color: "#22c55e"
    },
    {
        officeId: "bloemfontein",
        branchId: "free-state",
        name: "Bloemfontein Branch (Free State & N. Cape Motor)",
        city: "Bloemfontein",
        lat: -29.0852,
        lng: 26.1596,
        responsible: "Tony Drury",
        phone: "079 469 3614",
        email: "tonyla@vodamail.co.za",
        radiusKm: 250,
        color: "#9333ea"
    },
    {
        officeId: "george-mosselbay",
        branchId: "garden-route",
        name: "Garden Route Hub (Between George & Mossel Bay)",
        city: "George / Mossel Bay",
        lat: -34.0550,
        lng: 22.2800,
        responsible: "Louis van der Westhuizen & Neil Randall",
        phone: "044 696 5945",
        email: "louis@hanzen.co.za",
        radiusKm: 170,
        color: "#c5a059"
    },
    {
        officeId: "port-elizabeth",
        branchId: "garden-route",
        name: "Port Elizabeth / Gqeberha Branch (Eastern Cape)",
        city: "Port Elizabeth (Gqeberha)",
        lat: -33.9608,
        lng: 25.6022,
        responsible: "Neil Randall & Louis van der Westhuizen",
        phone: "044 696 5945",
        email: "louis@hanzen.co.za",
        radiusKm: 185,
        color: "#c5a059"
    }
];

// Coordinates for Major Towns across all 5 branches so selecting a town flies smoothly on the live map
const TOWN_GPS_LOOKUP = {
    "worcester": [-33.6465, 19.4485],
    "paarl": [-33.7342, 18.9621],
    "wellington": [-33.6398, 19.0112],
    "ceres": [-33.3689, 19.3110],
    "robertson": [-33.8034, 19.8836],
    "montagu": [-33.7866, 20.1214],
    "swellendam": [-34.0226, 20.4417],
    "hermanus": [-34.4187, 19.2345],
    "caledon": [-34.2300, 19.4285],
    "bredasdorp": [-34.5322, 20.0404],
    "malmesbury": [-33.4608, 18.7271],
    "vredenburg": [-32.9072, 17.9890],
    "saldanha": [-33.0117, 17.9442],
    "langebaan": [-33.0975, 18.0265],
    "piketberg": [-32.9032, 18.7570],
    "clanwilliam": [-32.1786, 18.8919],
    "vredendal": [-31.6683, 18.5012],
    "calvinia": [-31.4707, 19.7760],
    "sutherland": [-32.3976, 20.6606],
    "laingsburg": [-33.1950, 20.8586],
    "fraserburg": [-31.9144, 21.5133],
    "carnarvon": [-30.9681, 22.1330],
    "upington": [-28.4478, 21.2561],
    "springbok": [-29.6643, 17.8865],
    "port nolloth": [-29.2540, 16.8689],
    "alexander bay": [-28.5917, 16.4995],
    "pofadder": [-29.1286, 19.3947],
    "kakamas": [-28.7989, 20.6461],
    "keimoes": [-28.7097, 20.9760],
    "kathu": [-27.6956, 23.0497],
    "kuruman": [-27.4524, 23.4325],
    "postmasburg": [-28.3302, 23.0654],
    "prieska": [-29.6683, 22.7439],
    "kenhardt": [-29.3458, 21.1578],
    "oranjemund (s. namibia)": [-28.5500, 16.4333],
    "karasburg (s. namibia)": [-28.0167, 18.7500],
    "cape town city centre": [-33.9249, 18.4241],
    "bellville": [-33.9000, 18.6290],
    "durbanville": [-33.8316, 18.6475],
    "stellenbosch": [-33.9321, 18.8602],
    "somerset west": [-34.0757, 18.8433],
    "strand": [-34.1135, 18.8287],
    "gordons bay": [-34.1628, 18.8669],
    "table view": [-33.8266, 18.4900],
    "melkbosstrand": [-33.7276, 18.4465],
    "atlantis": [-33.5667, 18.4833],
    "simon's town": [-34.1932, 18.4353],
    "hout bay": [-34.0436, 18.3490],
    "muizenberg": [-34.1045, 18.4712],
    "bloemfontein": [-29.0852, 26.1596],
    "welkom": [-27.9774, 26.7351],
    "kroonstad": [-27.6504, 27.2349],
    "bethlehem": [-28.2308, 28.3071],
    "ladybrand": [-29.1945, 27.4573],
    "ficksburg": [-28.8740, 27.8780],
    "parys": [-26.9033, 27.4573],
    "kimberley": [-28.7282, 24.7499],
    "colesberg": [-30.7200, 25.0972],
    "aliwal north": [-30.6937, 26.7114],
    "gariepdam": [-30.6122, 25.5067],
    "george": [-33.9630, 22.4617],
    "mossel bay": [-34.1831, 22.1461],
    "knysna": [-34.0363, 23.0471],
    "plettenberg bay": [-34.0527, 23.3716],
    "oudtshoorn": [-33.5906, 22.2014],
    "beaufort west": [-32.3567, 22.5830],
    "graaff-reinet": [-32.2521, 24.5308],
    "cradock": [-32.1642, 25.6192],
    "jeffreys bay": [-34.0507, 24.9102],
    "port elizabeth": [-33.9608, 25.6022],
    "gqeberha (port elizabeth)": [-33.9608, 25.6022],
    "uitenhage": [-33.7674, 25.3971],
    "grahamstown (makhanda)": [-33.3102, 26.5256],
    "port alfred": [-33.5906, 26.8910]
};

const HANZEN_BRANCHES = {
    "boland": {
        id: "boland",
        title: "Boland & West Coast",
        tag: "WORCESTER BRANCH • BOLAND, OVERBERG, KAROO & WEST COAST",
        responsible: "Andre Hanzen",
        subtitle: "Chief Executive Officer & Worcester Branch Principal (Regional Adjuster: Erich Hanzen)",
        initials: "AH",
        phone: "023 342 7770",
        phoneTel: "0233427770",
        mobile: "082 411 9694 / 083 414 7476",
        email: "admin@hanzen.co.za",
        hub: "Worcester Head Office (Serving up to Vredendal & Calvinia)",
        mapTitle: "Boland, Overberg & West Coast Live Map",
        centerLat: -33.15,
        centerLng: 19.35,
        zoom: 7,
        perils: [
            "Vehicles up to 3.5 ton: All insured perils",
            "Householders: All insured perils & risk assessments",
            "House Owners: All insured perils & risk assessments",
            "Commercial: All perils except GIT, BI & Liability"
        ],
        routeNote: "<strong>Route Schedule:</strong> The Boland, Karoo, Overberg, Hessequa, West Coast and Namaqualand are served up to Vredendal and Calvinia. <strong>Vredenburg / West Coast is serviced every Tuesday and Thursday.</strong>",
        corridors: [
            { route: "N1 & Breede Valley", towns: "Paarl, Wellington, Worcester, Touwsrivier, Laingsburg, Sutherland, Fraserburg" },
            { route: "N7 & West Coast (Tue/Thu)", towns: "Malmesbury, Moorreesburg, Vredenburg, Saldanha, Piketberg, Citrusdal, Vredendal, Calvinia" },
            { route: "N2 & Overberg Coast", towns: "Grabouw, Caledon, Hermanus, Gansbaai, Bredasdorp, Agulhas, Swellendam, Riversdale, Stilbaai" }
        ],
        towns: [
            "Agulhas", "Arniston", "Ashton", "Betties Bay", "Bitterfontein", "Bonnievale", "Botrivier",
            "Bredasdorp", "Breërivier", "Caledon", "Calvinia", "Carnarvon", "Ceres", "Citrusdal",
            "Clanwilliam", "Darling", "De Doorns", "Doringbaai", "Dwarskersbos", "Eendekuil", "Elandsbaai",
            "Franschhoek", "Franskraal", "Fraserburg", "Gansbaai", "Genadendal", "Gouda", "Goudini",
            "Graafwater", "Grabouw", "Greyton", "Heidelberg", "Hermanus", "Hermon", "Hopefield", "Infanta",
            "Jacobsbaai", "Klawer", "Kleinmond", "Koekenaap", "Koringberg", "L'Agulhas", "Laingsburg",
            "Laingville", "Lamberts Bay", "Langebaan", "Lutzville", "Malgas", "Malmesbury", "McGregor",
            "Merweville", "Montagu", "Moorreesburg", "Napier", "Nieuwoudtville", "Paarl", "Paternoster",
            "Pearly Beach", "Piketberg", "Porterville", "Prince Alfred Hamlet", "Rawsonville", "Redelinghuys",
            "Riebeek Kasteel", "Riebeek West", "Riversdale", "Riviersonderend", "Robertson", "Saldanha",
            "Saron", "St Helena Bay", "Stanford", "Stilbaai", "Strandfontein", "Struisbaai", "Sutherland",
            "Suurbraak", "Swellendam", "Touwsrivier", "Tulbagh", "Vanrhynsdorp", "Velddrif", "Villiersdorp",
            "Vredenburg", "Vredendal", "Waenhuiskrans", "Wellington", "Williston", "Wolseley", "Worcester",
            "Yzerfontein"
        ]
    },
    "northern-cape": {
        id: "northern-cape",
        title: "Northern Cape & S. Namibia",
        tag: "UPINGTON BRANCH • NORTHERN CAPE & SOUTHERN NAMIBIA",
        responsible: "Rina / Gerrit Hough (Upington Branch)",
        subtitle: "Upington Regional Office • Northern Cape, Namaqualand & Southern Namibia",
        initials: "UP",
        phone: "054 331 3981",
        phoneTel: "0543313981",
        mobile: "083 234 4078 (Field Adjuster)",
        email: "rina@hanzen.co.za",
        hub: "Upington Regional Office (Serving Northern Cape & Southern Namibia)",
        mapTitle: "Northern Cape & Southern Namibia Live Map",
        centerLat: -28.85,
        centerLng: 20.45,
        zoom: 6,
        perils: [
            "Vehicles up to 10 ton: All insured perils",
            "Householders: Burglary, theft & fire",
            "House Owners: Storm & fire damage",
            "Southern Namibia Cross-Border Assessments"
        ],
        routeNote: "<strong>Regional Coverage:</strong> Northern Cape, Namaqualand, Kalahari mining corridor (Kathu, Sishen, Kuruman, Postmasburg) and <strong>Southern Namibia</strong> (Oranjemund, Karasburg, Noordoewer) are served directly from Upington.",
        corridors: [
            { route: "N14 Western & Namaqualand", towns: "Upington, Keimoes, Kakamas, Augrabies, Pofadder, Aggeneys, Springbok, Steinkopf, Port Nolloth" },
            { route: "N14 Mining & Kalahari", towns: "Olifantshoek, Kathu, Sishen, Kuruman, Postmasburg, Danielskuil, Lime Acres, Hotazel" },
            { route: "N10 & Southern Namibia", towns: "Groblershoop, Marydale, Prieska, Kenhardt, Brandvlei, Alexander Bay, Oranjemund, Noordoewer" }
        ],
        towns: [
            "Aggeneys", "Alexander Bay", "Augrabies", "Brandvlei", "Carolusberg", "Concordia", "Copperton",
            "Danielskuil", "Griekwastad", "Groblershoop", "Grootdrink", "Hotazel", "Kakamas", "Karasburg (S. Namibia)",
            "Kathu", "Keimoes", "Kenhardt", "Kuruman", "Lime Acres", "Loeriesfontein", "Lutzputs", "Marydale",
            "Nababeep", "Niekerkshoop", "Noordoewer (S. Namibia)", "Okiep", "Olifantshoek", "Oranjemund (S. Namibia)",
            "Pofadder", "Port Nolloth", "Postmasburg", "Prieska", "Sishen", "Southern Namibia", "Springbok",
            "Steinkopf", "Ulco", "Upington", "Van Wyksvlei", "Vosburg"
        ]
    },
    "cape-peninsula": {
        id: "cape-peninsula",
        title: "Cape Peninsula",
        tag: "CAPE TOWN BRANCH • CAPE PENINSULA & SURROUNDING SUBURBS",
        responsible: "Abrie Goosen",
        subtitle: "Cape Town Branch Principal (With CEO Andre Hanzen)",
        initials: "AG",
        phone: "021 981 9132",
        phoneTel: "0219819132",
        mobile: "082 411 9694",
        email: "abrieg@telkomsa.net",
        hub: "Cape Town Regional Office (Full Peninsula & Helderberg)",
        mapTitle: "Cape Peninsula & Metropolitan Suburbs Live Map",
        centerLat: -33.96,
        centerLng: 18.58,
        zoom: 9,
        perils: [
            "Vehicles up to 3.5 ton: All insured perils",
            "Householders: All insured perils & risk assessments",
            "House Owners: All insured perils & risk assessments",
            "Commercial: All perils except GIT, BI & Liability"
        ],
        routeNote: "<strong>Metropolitan Coverage:</strong> The entire Cape Peninsula, Northern Suburbs, Southern Suburbs, Atlantic Seaboard, West Coast corridor (Atlantis, Melkbosstrand, Table View) and Helderberg (Somerset West, Strand, Gordons Bay) are served daily.",
        corridors: [
            { route: "CBD, Atlantic & South Peninsula", towns: "Cape Town CBD, Sea Point, Camps Bay, Hout Bay, Claremont, Wynberg, Muizenberg, Fish Hoek, Simon's Town" },
            { route: "N1 Northern Suburbs & Winelands", towns: "Bellville, Durbanville, Parow, Goodwood, Brackenfell, Kraaifontein, Kuils River, Stellenbosch" },
            { route: "R27 West Coast & N2 Helderberg", towns: "Milnerton, Table View, Bloubergstrand, Melkbosstrand, Atlantis, Somerset West, Strand, Gordons Bay" }
        ],
        towns: [
            "Athlone", "Atlantis", "Bellville", "Bergvliet", "Blackheath", "Bloubergstrand", "Boston",
            "Bothasig", "Brackenfell", "Brooklyn", "Camps Bay", "Cape Town City Centre", "Claremont",
            "Constantia", "Delft", "Diep River", "Durbanville", "Duynefontein", "Edgemead", "Eerste River",
            "Epping", "Fish Hoek", "Goodwood", "Gordons Bay", "Grassy Park", "Green Point", "Gugulethu",
            "Hout Bay", "Khayelitsha", "Kommetjie", "Kraaifontein", "Kuils River", "Lansdowne", "Macassar",
            "Maitland", "Melkbosstrand", "Milnerton", "Mitchells Plain", "Montagu Gardens", "Muizenberg",
            "Newlands", "Noordhoek", "Observatory", "Ocean View", "Parklands", "Parow", "Philippi",
            "Pinelands", "Plumstead", "Pringle Bay", "Retreat", "Rondebosch", "Rooi Els", "Rosebank",
            "Ruiterwacht", "Schaapkraal", "Sea Point", "Simon's Town", "Somerset West", "Stellenbosch",
            "Strand", "Table View", "Tamboerskloof", "Tokai", "Vierlanden", "Vredehoek", "Welgemoed",
            "Woodstock", "Wynberg", "Zonnebloem"
        ]
    },
    "free-state": {
        id: "free-state",
        title: "Free State",
        tag: "BLOEMFONTEIN BRANCH • FREE STATE & NORTHERN CAPE BORDER",
        responsible: "Tony Drury",
        subtitle: "Bloemfontein Branch Principal • Motor Claims Specialist",
        initials: "TD",
        phone: "079 469 3614",
        phoneTel: "0794693614",
        mobile: "079 469 3614 / 082 411 9694",
        email: "tonyla@vodamail.co.za",
        hub: "Bloemfontein Regional Office (Free State & Kimberley Corridor)",
        mapTitle: "Free State & Kimberley Corridor Live Map",
        centerLat: -28.85,
        centerLng: 26.25,
        zoom: 7,
        perils: [
            "Vehicles up to 3.5 ton: All insured perils (Motor Claims Specialist)",
            "Digital Photographic & Audatex Quoting",
            "2-Day Post-Inspection Motor Report Turnaround",
            "N1 Corridor, Goldfields & Eastern Free State Coverage"
        ],
        routeNote: "<strong>Branch Scope Note:</strong> Bloemfontein and the surrounding area, the whole of the Free State, and the eastern part of the Northern Cape (Kimberley, Barkly West, Warrenton, Hartswater, Colesberg) are served for <strong>motor claims only</strong>.",
        corridors: [
            { route: "N1 Central & Southern Corridor", towns: "Colesberg, Gariepdam, Springfontein, Trompsburg, Edenburg, Reddersburg, Bloemfontein, Brandfort, Winburg, Kroonstad" },
            { route: "Goldfields & Kimberley Border", towns: "Welkom, Virginia, Odendaalsrus, Hennenman, Bothaville, Hoopstad, Bultfontein, Kimberley, Barkly West, Warrenton" },
            { route: "Eastern Free State & Lesotho", towns: "Thaba Nchu, Ladybrand, Clocolan, Ficksburg, Senekal, Bethlehem, Frankfort, Wepener, Smithfield, Aliwal North" }
        ],
        towns: [
            "Aliwal North", "Barkly West", "Bethlehem", "Bethulie", "Bloemfontein", "Bloemhof", "Boshof",
            "Bothaville", "Brandfort", "Bultfontein", "Christiana", "Clocolan", "Colesberg", "De Aar",
            "Dealsville", "Dewetsdorp", "Edenburg", "Excelsior", "Fauresmith", "Ficksburg", "Frankfort",
            "Gariepdam", "Harrismith", "Hartswater", "Hennenman", "Hertzogville", "Hobhouse", "Hoopstad",
            "Jacobsdal", "Jagersfontein", "Jan Kempdorp", "Kimberley", "Koffiefontein", "Kroonstad",
            "Ladybrand", "Lindley", "Luckhoff", "Marquard", "Maseru Border", "Odendaalsrus", "Parys",
            "Petrusburg", "Petrusville", "Philippolis", "Philipstown", "Reddersburg", "Reitz", "Ritchie",
            "Rouxville", "Sasolburg", "Schweizer-Reneke", "Senekal", "Smithfield", "Springfontein",
            "Thaba Nchu", "Theunissen", "Trompsburg", "Ventersburg", "Viljoenskroon", "Virginia", "Vrede",
            "Vryburg", "Warden", "Warrenton", "Welkom", "Wepener", "Wesselsbron", "Winburg", "Zastron"
        ]
    },
    "garden-route": {
        id: "garden-route",
        title: "Garden Route & Eastern Cape",
        tag: "GEORGE / MOSSEL BAY & PORT ELIZABETH BRANCHES",
        responsible: "Louis van der Westhuizen & Neil Randall",
        subtitle: "Regional Branch Principals (With Heavy Commercial & Marine Specialist Leon Swart)",
        initials: "LR",
        phone: "044 696 5945",
        phoneTel: "0446965945",
        mobile: "044 696 5945 / 072 312 9993",
        email: "louis@hanzen.co.za",
        hub: "George / Mossel Bay Hub & Port Elizabeth (Gqeberha) Branch",
        mapTitle: "Garden Route, Karoo & Eastern Cape Live Map",
        centerLat: -33.45,
        centerLng: 23.95,
        zoom: 7,
        perils: [
            "Heavy Commercial Vehicles & Passenger Motor: All perils",
            "Householders: Burglary, theft & fire",
            "House Owners: Faulty workmanship, structural & all perils",
            "Commercial Claims & Small Marine Craft"
        ],
        routeNote: "<strong>Zero Travelling Fee Advantage:</strong> The Garden Route is served from our hub situated directly between <strong>George and Mossel Bay</strong> (thus we do not charge travelling fees to either town), supported by our full branch in <strong>Port Elizabeth (Gqeberha)</strong>.",
        corridors: [
            { route: "N2 Garden Route (Zero George/MB Fee)", towns: "Albertinia, Mossel Bay, Hartenbos, Great Brak River, George, Wilderness, Sedgefield, Knysna, Plettenberg Bay" },
            { route: "N12 Klein Karoo & Great Karoo", towns: "Oudtshoorn, Calitzdorp, De Rust, Ladismith, Prince Albert, Beaufort West, Uniondale, Willowmore" },
            { route: "N2 / N10 Eastern Cape & PE Hub", towns: "Joubertina, Kareedouw, Humansdorp, Jeffreys Bay, St Francis, Port Elizabeth, Uitenhage, Graaff-Reinet, Cradock, Grahamstown, Port Alfred" }
        ],
        towns: [
            "Addo", "Adelaide", "Albertinia", "Alexandria", "Beaufort West", "Bedford", "Boesmansriviermond",
            "Calitzdorp", "Cookhouse", "Cradock", "Dana Bay", "De Rust", "Despatch (Kariega)", "Dysselsdorp",
            "Fort Beaufort", "George", "Gouritsmond", "Graaff-Reinet", "Grahamstown (Makhanda)", "Great Brak River",
            "Gqeberha (Port Elizabeth)", "Hankey", "Hartenbos", "Herolds Bay", "Humansdorp", "Jansenville",
            "Jeffreys Bay", "Joubertina", "Kareedouw", "Kariega (Uitenhage)", "Kenton-on-Sea", "Kirkwood",
            "Klaarstroom", "Kleinbrak River", "Knysna", "Kragga Kamma", "Ladismith (Cape)", "Makhanda (Grahamstown)",
            "Mossel Bay", "Murraysburg", "Nieu-Bethesda", "Oudtshoorn", "Patensie", "Pearston", "Plettenberg Bay",
            "Port Alfred", "Port Elizabeth", "Prince Albert", "Sedgefield", "Somerset East", "St Francis Bay",
            "Steytlerville", "Stormsrivier", "Uitenhage", "Uniondale", "Victoria Bay", "Wilderness", "Willowmore",
            "Zoar"
        ]
    }
};

const HANZEN_CLIENTS = [
    "ABSA Insurance Co.",
    "African Rand Underwriting Managers",
    "Alexander Forbes Insurance",
    "Auto & General Insurance",
    "Bidvest Insurance",
    "BnBSure (Pty) Ltd",
    "Brolink Administrators",
    "Bryte SA",
    "BSG Short Term (Pty) Ltd",
    "Centriq Insurance",
    "Claredon Transport Underwriters (CTU)",
    "Commercial & Industrial Acceptances (CIA)",
    "Compass Insurance Co. Ltd",
    "Dialdirect Insurance",
    "Discovery Insure",
    "Eqstra Corporation (Pty) Ltd",
    "First For Women",
    "Frontline Underwriters",
    "Glenrand MIB",
    "Guardrisk Insurance",
    "Hamford (Pty) Ltd",
    "HCV Underwriting Managers",
    "Hollard Insurance Co. Ltd",
    "Indwe Risk Services",
    "iWyze (Old Mutual)",
    "Kiln South Africa (Pty) Ltd",
    "King Price Insurance",
    "Landmark Underwriting Agency (Pty) Ltd",
    "Legacy Underwriting Managers",
    "Lion of Africa / Admiral Underwriting",
    "MiWay Insurance",
    "Momentum Short Term Insurance",
    "MUA Insurance Acceptances",
    "Multiline Insurance Administrators",
    "Mutual & Federal / Old Mutual Insure",
    "Nedbank Insurance",
    "One Commercial Investment Holdings (Pty) Ltd",
    "Paladin Underwriting Managers",
    "Phakisaworld Fleet Solutions",
    "PSG Short-Term Insurance",
    "Renasa Insurance Company",
    "Riscor Underwriting Managers",
    "Santam Ltd",
    "Senate Transit Underwriters (Pty) Ltd",
    "Standard Insurance Limited",
    "Thebe Risk Services (Pty) Ltd",
    "Vitrus Agriculture Underwriters",
    "Western National Insurance Company Ltd",
    "Woodworking Risk Acceptances (Pty) Ltd",
    "Zenith Insurance Ltd"
];

// Build Flattened Search Index for Predictive Autocomplete
const LOCATION_INDEX = [];
Object.values(HANZEN_BRANCHES).forEach((branch) => {
    branch.towns.forEach((town) => {
        LOCATION_INDEX.push({
            town,
            townLower: town.toLowerCase(),
            branchId: branch.id,
            branchTitle: branch.title,
            responsible: branch.responsible,
            phone: branch.phone,
            email: branch.email
        });
    });
});

// Haversine Great-Circle Distance Formula (km)
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
}

document.addEventListener("DOMContentLoaded", () => {
    // ========================================================================
    // 1. SCROLL PROGRESS BAR, CURSOR GLOW & BACK-TO-TOP
    // ========================================================================
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    document.body.prepend(progressBar);

    const cursorGlow = document.createElement("div");
    cursorGlow.className = "cursor-glow";
    document.body.appendChild(cursorGlow);

    const backToTop = document.createElement("button");
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const reveals = document.querySelectorAll(".reveal");
    const header = document.querySelector("header");

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrollPercent}%`;

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 40);
        }

        backToTop.classList.toggle("visible", scrollTop > 420);

        const windowHeight = window.innerHeight;
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - 60) {
                reveal.classList.add("active");
            }
        });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    window.addEventListener("mousemove", (e) => {
        cursorGlow.classList.add("active");
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    // ========================================================================
    // 2. DUAL TOP-RIGHT SWITCHERS: 10 THEMES + 6 ARCHITECTURAL LAYOUTS
    // ========================================================================
    const themeOptionsContainer = document.getElementById("theme-options-list");
    const layoutOptionsContainer = document.getElementById("layout-options-list");
    const activeThemeLabel = document.getElementById("active-theme-label");
    const activeLayoutLabel = document.getElementById("active-layout-label");
    const themeTriggerBtn = document.getElementById("theme-trigger-btn");
    const layoutTriggerBtn = document.getElementById("layout-trigger-btn");
    const themePopover = document.getElementById("theme-studio-popover");
    const layoutPopover = document.getElementById("layout-studio-popover");

    if (themeOptionsContainer) {
        themeOptionsContainer.innerHTML = HANZEN_THEMES.map((t) => `
            <button type="button" class="studio-option-card" data-theme-id="${t.id}" data-theme-name="${t.name}">
                <div class="studio-option-left">
                    <div class="theme-swatches">
                        <span style="background: ${t.colors[0]};"></span>
                        <span style="background: ${t.colors[1]};"></span>
                        <span style="background: ${t.colors[2]};"></span>
                    </div>
                    <div class="studio-meta">
                        <strong>${t.name}</strong>
                        <small>${t.desc}</small>
                    </div>
                </div>
                <span class="studio-key-badge">Key ${t.key}</span>
            </button>
        `).join("");
    }

    if (layoutOptionsContainer) {
        layoutOptionsContainer.innerHTML = HANZEN_LAYOUTS.map((l) => `
            <button type="button" class="studio-option-card" data-layout-id="${l.id}" data-layout-name="${l.name}">
                <div class="studio-option-left">
                    <div class="layout-icon-box"><i class="fa-solid ${l.icon}"></i></div>
                    <div class="studio-meta">
                        <strong>${l.name}</strong>
                        <small>${l.desc}</small>
                    </div>
                </div>
                <span class="studio-key-badge">${l.key}</span>
            </button>
        `).join("");
    }

    const applyTheme = (themeId, themeName) => {
        document.documentElement.setAttribute("data-theme", themeId);
        if (activeThemeLabel) activeThemeLabel.textContent = `Theme: ${themeName}`;
        document.querySelectorAll("[data-theme-id]").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-theme-id") === themeId);
        });
        try {
            localStorage.setItem("hanzen_selected_theme", JSON.stringify({ id: themeId, name: themeName }));
        } catch (err) {}
    };

    const applyLayout = (layoutId, layoutName) => {
        document.documentElement.setAttribute("data-layout", layoutId);
        if (activeLayoutLabel) activeLayoutLabel.textContent = `Layout: ${layoutName}`;
        document.querySelectorAll("[data-layout-id]").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-layout-id") === layoutId);
        });
        try {
            localStorage.setItem("hanzen_selected_layout", JSON.stringify({ id: layoutId, name: layoutName }));
        } catch (err) {}
        if (window.hanzenLeafletMap) {
            setTimeout(() => window.hanzenLeafletMap.invalidateSize(), 350);
        }
    };

    try {
        const storedTheme = JSON.parse(localStorage.getItem("hanzen_selected_theme") || "null");
        if (storedTheme && storedTheme.id) {
            applyTheme(storedTheme.id, storedTheme.name);
        } else {
            applyTheme("sovereign-gold", "Sovereign Gold");
        }
        const storedLayout = JSON.parse(localStorage.getItem("hanzen_selected_layout") || "null");
        if (storedLayout && storedLayout.id) {
            applyLayout(storedLayout.id, storedLayout.name);
        } else {
            applyLayout("sovereign-classic", "Sovereign Classic");
        }
    } catch (err) {
        applyTheme("sovereign-gold", "Sovereign Gold");
        applyLayout("sovereign-classic", "Sovereign Classic");
    }

    document.querySelectorAll("[data-theme-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            applyTheme(btn.getAttribute("data-theme-id"), btn.getAttribute("data-theme-name"));
        });
    });

    document.querySelectorAll("[data-layout-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            applyLayout(btn.getAttribute("data-layout-id"), btn.getAttribute("data-layout-name"));
        });
    });

    const closeAllPopovers = () => {
        if (themePopover) themePopover.classList.remove("open");
        if (layoutPopover) layoutPopover.classList.remove("open");
        if (themeTriggerBtn) themeTriggerBtn.classList.remove("active");
        if (layoutTriggerBtn) layoutTriggerBtn.classList.remove("active");
    };

    if (themeTriggerBtn && themePopover) {
        themeTriggerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const wasOpen = themePopover.classList.contains("open");
            closeAllPopovers();
            if (!wasOpen) {
                themePopover.classList.add("open");
                themeTriggerBtn.classList.add("active");
            }
        });
    }

    if (layoutTriggerBtn && layoutPopover) {
        layoutTriggerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const wasOpen = layoutPopover.classList.contains("open");
            closeAllPopovers();
            if (!wasOpen) {
                layoutPopover.classList.add("open");
                layoutTriggerBtn.classList.add("active");
            }
        });
    }

    document.querySelectorAll(".studio-close").forEach((btn) => {
        btn.addEventListener("click", closeAllPopovers);
    });

    document.addEventListener("click", (e) => {
        if (
            (!themePopover || !themePopover.contains(e.target)) &&
            (!layoutPopover || !layoutPopover.contains(e.target))
        ) {
            closeAllPopovers();
        }
    });

    const SHIFT_LAYOUT_MAP = { "!": 0, "@": 1, "#": 2, "$": 3, "%": 4, "^": 5 };
    document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select") return;

        if (e.shiftKey && SHIFT_LAYOUT_MAP[e.key] !== undefined) {
            const layout = HANZEN_LAYOUTS[SHIFT_LAYOUT_MAP[e.key]];
            if (layout) applyLayout(layout.id, layout.name);
            return;
        }

        const matchedTheme = HANZEN_THEMES.find((t) => t.key === e.key);
        if (matchedTheme && !e.shiftKey && !e.ctrlKey && !e.altKey) {
            applyTheme(matchedTheme.id, matchedTheme.name);
        }
    });

    // ========================================================================
    // 3. UNIFIED TABBED LOCATOR (TAB 1: TOWN SEARCH | TAB 2: DROP A PIN)
    //    + LIVE OPENSTREETMAP / LEAFLET INTERACTIVE REGIONAL & NATIONAL MAP
    // ========================================================================
    const modeTabs = document.querySelectorAll(".locator-mode-tab");
    const tabPanels = document.querySelectorAll(".locator-tab-panel");

    const searchInput = document.getElementById("location-search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    const dropdown = document.getElementById("predictive-dropdown");
    const branchTabBtns = document.querySelectorAll(".branch-tab-btn");
    const quickTownChips = document.querySelectorAll(".quick-town-chip");

    const bannerStatusLabel = document.getElementById("banner-status-label");
    const selectedTownDisplay = document.getElementById("selected-town-display");
    const adjusterBranchTag = document.getElementById("adjuster-branch-tag");
    const adjusterName = document.getElementById("adjuster-name");
    const adjusterRoleSubtitle = document.getElementById("adjuster-role-subtitle");
    const adjusterInitials = document.getElementById("adjuster-initials");
    const adjusterPhone = document.getElementById("adjuster-phone");
    const adjusterEmail = document.getElementById("adjuster-email");
    const adjusterMobile = document.getElementById("adjuster-mobile");
    const adjusterHub = document.getElementById("adjuster-hub");
    const adjusterPerils = document.getElementById("adjuster-perils");
    const adjusterRouteNote = document.getElementById("adjuster-route-note");
    const instructBranchBtn = document.getElementById("instruct-branch-btn");
    const callBranchBtn = document.getElementById("call-branch-btn");

    const mapCardTitle = document.getElementById("map-card-title");
    const btnRegionalMap = document.getElementById("btn-regional-map");
    const btnNationalMap = document.getElementById("btn-national-map");
    const btnUseMyGps = document.getElementById("btn-use-my-gps");
    const corridorCardsList = document.getElementById("corridor-cards-list");
    const townCountBadge = document.getElementById("town-count-badge");
    const branchTownPills = document.getElementById("branch-town-pills");
    const pinCoordsText = document.getElementById("pin-coords-text");
    const nearestOfficeDistancePill = document.getElementById("nearest-office-distance");

    let currentActiveBranchId = "boland";
    let highlightedDropdownIndex = -1;
    let currentPredictions = [];

    // Initialize Live OpenStreetMap / Leaflet Map inside the Right Card
    let map = null;
    let userPinMarker = null;
    let geodesicLine = null;
    let selectedTownMarker = null;

    const mapContainer = document.getElementById("hanzen-live-map");
    if (mapContainer && typeof L !== "undefined") {
        map = L.map("hanzen-live-map", {
            center: [-33.15, 19.35],
            zoom: 7,
            scrollWheelZoom: false
        });
        window.hanzenLeafletMap = map;

        L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
            maxZoom: 18
        }).addTo(map);

        // Plot all 6 Hanzen regional offices + coverage circles on the live map
        HANZEN_OFFICES_GPS.forEach((office) => {
            L.circle([office.lat, office.lng], {
                color: office.color,
                fillColor: office.color,
                fillOpacity: 0.12,
                weight: 2,
                radius: office.radiusKm * 1000
            }).addTo(map);

            const officeIcon = L.divIcon({
                className: "hanzen-office-marker",
                html: `<div style="width:32px;height:32px;border-radius:50%;background:#0d1828;border:2.5px solid #c5a059;color:#c5a059;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.5);font-size:13px;" title="${office.name}"><i class="fa-solid fa-building-shield"></i></div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            const marker = L.marker([office.lat, office.lng], { icon: officeIcon }).addTo(map);
            marker.bindPopup(`
                <div style="font-family:sans-serif;min-width:210px;">
                    <strong style="color:#0d1828;font-size:13.5px;">${office.name}</strong><br>
                    <span style="color:#525d6d;font-size:12px;">Responsible: <b>${office.responsible}</b></span><br>
                    <a href="tel:${office.phone.replace(/\s+/g, '')}" style="color:#b08b47;font-weight:700;font-size:12px;">${office.phone}</a> •
                    <a href="mailto:${office.email}" style="color:#b08b47;font-size:12px;">${office.email}</a>
                </div>
            `);
            marker.on("click", () => {
                renderBranchShowcase(office.branchId, office.city, false);
            });
        });
    }

    // Mode Tab Switching (Tab 1: Town Search vs Tab 2: Drop a Pin on Map)
    modeTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetMode = tab.getAttribute("data-locator-mode");
            modeTabs.forEach((t) => t.classList.toggle("active", t === tab));
            tabPanels.forEach((panel) => {
                panel.classList.toggle("active", panel.getAttribute("data-panel-mode") === targetMode);
            });

            if (targetMode === "pin-mode" && map) {
                map.setView([-31.4, 21.8], 6);
                if (btnNationalMap && btnRegionalMap) {
                    btnNationalMap.classList.add("active");
                    btnRegionalMap.classList.remove("active");
                }
            } else if (targetMode === "search-mode" && searchInput) {
                searchInput.focus();
            }
        });
    });

    const renderBranchShowcase = (branchId, selectedTown = null, flyMap = true) => {
        const branch = HANZEN_BRANCHES[branchId];
        if (!branch || !selectedTownDisplay) return;

        currentActiveBranchId = branchId;

        branchTabBtns.forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-branch") === branchId);
        });

        quickTownChips.forEach((chip) => {
            chip.classList.toggle(
                "active",
                Boolean(selectedTown && chip.getAttribute("data-town").toLowerCase() === selectedTown.toLowerCase())
            );
        });

        if (selectedTown) {
            bannerStatusLabel.textContent = `Selected Location • ${branch.title}`;
            selectedTownDisplay.textContent = `${selectedTown} (${branch.title})`;
        } else {
            bannerStatusLabel.textContent = "Regional Branch Overview";
            selectedTownDisplay.textContent = `${branch.title} Region`;
        }

        adjusterBranchTag.textContent = branch.tag;
        adjusterName.textContent = branch.responsible;
        adjusterRoleSubtitle.textContent = branch.subtitle;
        adjusterInitials.textContent = branch.initials;

        adjusterPhone.textContent = branch.phone;
        adjusterPhone.setAttribute("href", `tel:${branch.phoneTel}`);

        adjusterEmail.textContent = branch.email;
        adjusterEmail.setAttribute("href", `mailto:${branch.email}`);

        adjusterMobile.textContent = branch.mobile;
        adjusterHub.textContent = branch.hub;

        adjusterPerils.innerHTML = branch.perils
            .map((p) => `<span class="peril-badge"><i class="fa-solid fa-check"></i> ${p}</span>`)
            .join("");

        adjusterRouteNote.innerHTML = branch.routeNote;

        callBranchBtn.setAttribute("href", `tel:${branch.phoneTel}`);
        callBranchBtn.innerHTML = `<i class="fa-solid fa-phone"></i> Call ${branch.phone}`;

        const subjectLabel = selectedTown
            ? `Claim Assessment Instruction — ${selectedTown} (${branch.title})`
            : `Claim Assessment Instruction — ${branch.title}`;
        instructBranchBtn.setAttribute(
            "href",
            `mailto:${branch.email}?subject=${encodeURIComponent(subjectLabel)}`
        );
        instructBranchBtn.innerHTML = `<i class="fa-solid fa-envelope"></i> Email ${branch.email}`;

        if (mapCardTitle) mapCardTitle.textContent = branch.mapTitle;

        // Render Interactive Highway & Route Corridors (replaces static scanned map text)
        if (corridorCardsList && branch.corridors) {
            corridorCardsList.innerHTML = branch.corridors
                .map(
                    (c) => `
                    <div class="corridor-card">
                        <strong><i class="fa-solid fa-route" style="margin-right:4px;"></i>${c.route}</strong>
                        <span>${c.towns}</span>
                    </div>
                `
                )
                .join("");
        }

        // Update Town Pills
        townCountBadge.textContent = `${branch.towns.length} Towns & Suburbs`;
        branchTownPills.innerHTML = branch.towns
            .map((t) => {
                const isSelected = selectedTown && t.toLowerCase() === selectedTown.toLowerCase();
                return `<button type="button" class="town-pill ${isSelected ? "selected-town" : ""}" data-pill-town="${t}">${t}</button>`;
            })
            .join("");

        if (selectedTown) {
            const activePill = branchTownPills.querySelector(".town-pill.selected-town");
            if (activePill) {
                activePill.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }

        branchTownPills.querySelectorAll(".town-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
                const townName = pill.getAttribute("data-pill-town");
                if (searchInput) searchInput.value = townName;
                if (clearBtn) clearBtn.classList.add("visible");
                if (dropdown) dropdown.classList.remove("open");
                renderBranchShowcase(branchId, townName, true);
            });
        });

        // Fly Live Map to the selected town or regional branch center
        if (map && flyMap) {
            if (selectedTownMarker) {
                map.removeLayer(selectedTownMarker);
                selectedTownMarker = null;
            }

            const townKey = selectedTown ? selectedTown.toLowerCase() : "";
            const coords = TOWN_GPS_LOOKUP[townKey];

            if (coords) {
                map.setView(coords, 9, { animate: true });
                const townIcon = L.divIcon({
                    className: "hanzen-town-pin",
                    html: `<div style="width:32px;height:32px;border-radius:50%;background:#c5a059;border:2.5px solid #0d1828;color:#0d1828;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,0.45);font-size:14px;"><i class="fa-solid fa-location-dot"></i></div>`,
                    iconSize: [32, 32],
                    iconAnchor: [16, 16]
                });
                selectedTownMarker = L.marker(coords, { icon: townIcon })
                    .addTo(map)
                    .bindPopup(`<strong>${selectedTown}</strong><br>Served by: ${branch.responsible} (${branch.phone})`)
                    .openPopup();

                if (pinCoordsText) {
                    pinCoordsText.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${selectedTown}: ${coords[0].toFixed(3)}°S, ${coords[1].toFixed(3)}°E`;
                }
                if (nearestOfficeDistancePill) {
                    nearestOfficeDistancePill.textContent = `${branch.title} Hub`;
                }
            } else {
                map.setView([branch.centerLat, branch.centerLng], branch.zoom, { animate: true });
                if (pinCoordsText) {
                    pinCoordsText.innerHTML = `<i class="fa-solid fa-compass"></i> ${branch.title} Jurisdiction`;
                }
                if (nearestOfficeDistancePill) {
                    nearestOfficeDistancePill.textContent = `${branch.responsible} (${branch.phone})`;
                }
            }

            if (btnRegionalMap && btnNationalMap) {
                btnRegionalMap.classList.add("active");
                btnNationalMap.classList.remove("active");
            }
        }
    };

    // Pin Drop Evaluation on the Live Map
    const evaluatePinDropOnMap = (lat, lng, labelPrefix = "Dropped Pin") => {
        if (!map) return;

        if (userPinMarker) map.removeLayer(userPinMarker);
        if (geodesicLine) map.removeLayer(geodesicLine);
        if (selectedTownMarker) {
            map.removeLayer(selectedTownMarker);
            selectedTownMarker = null;
        }

        const droppedPinIcon = L.divIcon({
            className: "hanzen-dropped-pin",
            html: `<div style="width:36px;height:36px;border-radius:50%;background:#dc2626;border:3px solid #ffffff;color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(220,38,38,0.65);font-size:15px;"><i class="fa-solid fa-location-pin"></i></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 18]
        });

        userPinMarker = L.marker([lat, lng], { icon: droppedPinIcon, draggable: true }).addTo(map);
        userPinMarker.on("dragend", (ev) => {
            const pos = ev.target.getLatLng();
            evaluatePinDropOnMap(pos.lat, pos.lng, "Dragged Pin");
        });

        const ranked = HANZEN_OFFICES_GPS.map((off) => ({
            ...off,
            distanceKm: calculateDistanceKm(lat, lng, off.lat, off.lng)
        })).sort((a, b) => a.distanceKm - b.distanceKm);

        const closest = ranked[0];

        geodesicLine = L.polyline(
            [
                [lat, lng],
                [closest.lat, closest.lng]
            ],
            {
                color: "#c5a059",
                weight: 3,
                dashArray: "8, 8"
            }
        ).addTo(map);

        userPinMarker
            .bindPopup(
                `<div style="font-family:sans-serif;">
                    <strong>Nearest Office: ${closest.city} (${closest.distanceKm} km)</strong><br>
                    <span>Responsible: <b>${closest.responsible}</b></span><br>
                    <a href="tel:${closest.phone.replace(/\s+/g, '')}" style="font-weight:700;color:#b08b47;">${closest.phone}</a>
                </div>`
            )
            .openPopup();

        if (pinCoordsText) {
            pinCoordsText.innerHTML = `<i class="fa-solid fa-location-pin" style="color:#f87171;"></i> ${labelPrefix}: ${lat.toFixed(3)}°S, ${lng.toFixed(3)}°E`;
        }
        if (nearestOfficeDistancePill) {
            nearestOfficeDistancePill.innerHTML = `<i class="fa-solid fa-route"></i> Closest: ${closest.city} (${closest.distanceKm} km)`;
        }

        // Update the Left Responsible Adjuster Card to the closest office without resetting map zoom
        renderBranchShowcase(closest.branchId, `Pin ${closest.distanceKm} km from ${closest.city} Hub`, false);
    };

    if (map) {
        map.on("click", (e) => {
            evaluatePinDropOnMap(e.latlng.lat, e.latlng.lng, "Dropped Pin");
        });
    }

    if (btnRegionalMap && btnNationalMap && map) {
        btnRegionalMap.addEventListener("click", () => {
            const branch = HANZEN_BRANCHES[currentActiveBranchId];
            if (branch) {
                map.setView([branch.centerLat, branch.centerLng], branch.zoom, { animate: true });
                btnRegionalMap.classList.add("active");
                btnNationalMap.classList.remove("active");
            }
        });

        btnNationalMap.addEventListener("click", () => {
            map.setView([-31.4, 21.8], 6, { animate: true });
            btnNationalMap.classList.add("active");
            btnRegionalMap.classList.remove("active");
        });
    }

    if (btnUseMyGps && map) {
        btnUseMyGps.addEventListener("click", () => {
            if (!navigator.geolocation) return;
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    map.setView([latitude, longitude], 8);
                    evaluatePinDropOnMap(latitude, longitude, "Your GPS Location");
                },
                () => {
                    map.setView([-33.6465, 19.4485], 8);
                    evaluatePinDropOnMap(-33.6465, 19.4485, "Worcester HQ");
                }
            );
        });
    }

    const highlightMatch = (text, query) => {
        if (!query) return text;
        const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(${escaped})`, "ig");
        return text.replace(regex, "<mark>$1</mark>");
    };

    const selectPrediction = (prediction) => {
        if (searchInput) searchInput.value = prediction.town;
        if (clearBtn) clearBtn.classList.add("visible");
        if (dropdown) dropdown.classList.remove("open");
        renderBranchShowcase(prediction.branchId, prediction.town, true);
    };

    const updatePredictions = (rawQuery) => {
        if (!dropdown) return;
        const query = rawQuery.trim().toLowerCase();
        if (clearBtn) clearBtn.classList.toggle("visible", rawQuery.length > 0);

        if (!query) {
            dropdown.classList.remove("open");
            currentPredictions = [];
            highlightedDropdownIndex = -1;
            return;
        }

        const startsWithMatches = [];
        const includesMatches = [];

        LOCATION_INDEX.forEach((item) => {
            if (item.townLower.startsWith(query)) {
                startsWithMatches.push(item);
            } else if (
                item.townLower.includes(query) ||
                item.branchTitle.toLowerCase().includes(query) ||
                item.responsible.toLowerCase().includes(query)
            ) {
                includesMatches.push(item);
            }
        });

        currentPredictions = [...startsWithMatches, ...includesMatches].slice(0, 10);
        highlightedDropdownIndex = currentPredictions.length > 0 ? 0 : -1;

        if (currentPredictions.length === 0) {
            dropdown.innerHTML = `
                <div class="predictive-item" style="cursor: default;">
                    <div class="predictive-item-left">
                        <i class="fa-solid fa-location-crosshairs"></i>
                        <div>
                            <div class="predictive-town-name">No exact town match for "${rawQuery}"</div>
                            <small style="color: rgba(252,250,245,0.75);">Switch to the <strong>Drop a Pin on Map</strong> tab or click anywhere on the live map to calculate the closest Hanzen office automatically!</small>
                        </div>
                    </div>
                </div>
            `;
            dropdown.classList.add("open");
            return;
        }

        dropdown.innerHTML = currentPredictions
            .map((item, idx) => `
                <div class="predictive-item ${idx === 0 ? "highlighted" : ""}" role="option" data-pred-idx="${idx}">
                    <div class="predictive-item-left">
                        <i class="fa-solid fa-location-dot"></i>
                        <div>
                            <div class="predictive-town-name">${highlightMatch(item.town, rawQuery.trim())}</div>
                            <span class="predictive-person-tag"><i class="fa-solid fa-user-tie" style="color: var(--gold); margin-right: 4px;"></i> Responsible: <strong>${item.responsible}</strong> (${item.phone})</span>
                        </div>
                    </div>
                    <div class="predictive-item-right">
                        <span class="predictive-branch-tag">${item.branchTitle}</span>
                    </div>
                </div>
            `)
            .join("");

        dropdown.classList.add("open");

        dropdown.querySelectorAll(".predictive-item[data-pred-idx]").forEach((el) => {
            el.addEventListener("click", () => {
                const idx = parseInt(el.getAttribute("data-pred-idx"), 10);
                if (currentPredictions[idx]) selectPrediction(currentPredictions[idx]);
            });
        });
    };

    if (searchInput) {
        searchInput.addEventListener("input", (e) => updatePredictions(e.target.value));
        searchInput.addEventListener("focus", () => {
            if (searchInput.value.trim().length > 0) updatePredictions(searchInput.value);
        });
        searchInput.addEventListener("keydown", (e) => {
            if (!dropdown || !dropdown.classList.contains("open") || currentPredictions.length === 0) return;
            const items = dropdown.querySelectorAll(".predictive-item[data-pred-idx]");
            if (e.key === "ArrowDown") {
                e.preventDefault();
                highlightedDropdownIndex = (highlightedDropdownIndex + 1) % currentPredictions.length;
                items.forEach((el, i) => el.classList.toggle("highlighted", i === highlightedDropdownIndex));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                highlightedDropdownIndex = (highlightedDropdownIndex - 1 + currentPredictions.length) % currentPredictions.length;
                items.forEach((el, i) => el.classList.toggle("highlighted", i === highlightedDropdownIndex));
            } else if (e.key === "Enter") {
                e.preventDefault();
                if (highlightedDropdownIndex >= 0 && currentPredictions[highlightedDropdownIndex]) {
                    selectPrediction(currentPredictions[highlightedDropdownIndex]);
                }
            } else if (e.key === "Escape") {
                dropdown.classList.remove("open");
            }
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            searchInput.value = "";
            clearBtn.classList.remove("visible");
            dropdown.classList.remove("open");
            renderBranchShowcase(currentActiveBranchId, null, true);
            searchInput.focus();
        });
    }

    branchTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const branchId = btn.getAttribute("data-branch");
            if (searchInput) searchInput.value = "";
            if (clearBtn) clearBtn.classList.remove("visible");
            if (dropdown) dropdown.classList.remove("open");
            renderBranchShowcase(branchId, null, true);
        });
    });

    quickTownChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const townName = chip.getAttribute("data-town");
            const found = LOCATION_INDEX.find((item) => item.townLower === townName.toLowerCase());
            if (found) selectPrediction(found);
        });
    });

    document.querySelectorAll("[data-jump-branch]").forEach((node) => {
        node.addEventListener("click", () => {
            const bId = node.getAttribute("data-jump-branch");
            renderBranchShowcase(bId, null, true);
            const serviceAreaSec = document.getElementById("service-area");
            if (serviceAreaSec) serviceAreaSec.scrollIntoView({ behavior: "smooth" });
        });
    });

    if (selectedTownDisplay) {
        renderBranchShowcase("boland", "Worcester", true);
    }

    // ========================================================================
    // 4. LIGHTBOX FOR INTERACTIVE FIELD PHOTOGRAPHY CARDS
    // ========================================================================
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");

    document.querySelectorAll(".inspection-photo-card").forEach((card) => {
        card.addEventListener("click", () => {
            const img = card.querySelector("img");
            if (img && lightboxModal && lightboxImg) {
                lightboxImg.src = img.src;
                lightboxModal.classList.add("open");
            }
        });
    });

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener("click", () => lightboxModal.classList.remove("open"));
        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) lightboxModal.classList.remove("open");
        });
    }

    // ========================================================================
    // 5. SERVICES FILTER, CLIENTS DIRECTORY & GEO FAQ ACCORDION
    // ========================================================================
    const filterBtns = document.querySelectorAll(".filter-btn");
    const serviceItems = document.querySelectorAll(".icon-list li[data-category]");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const category = btn.getAttribute("data-filter");

            serviceItems.forEach((item) => {
                const itemCat = item.getAttribute("data-category");
                item.style.display = category === "all" || itemCat === category ? "flex" : "none";
            });
        });
    });

    const clientsGrid = document.getElementById("clients-grid");
    const clientFilterInput = document.getElementById("client-filter-input");

    const renderClients = (filterText = "") => {
        if (!clientsGrid) return;
        const q = filterText.trim().toLowerCase();
        const filtered = HANZEN_CLIENTS.filter((c) => c.toLowerCase().includes(q));
        clientsGrid.innerHTML = filtered
            .map(
                (client) => `
                <div class="client-card">
                    <i class="fa-solid fa-building-shield"></i>
                    <span>${client}</span>
                </div>
            `
            )
            .join("");
    };

    renderClients();
    if (clientFilterInput) {
        clientFilterInput.addEventListener("input", (e) => renderClients(e.target.value));
    }

    document.querySelectorAll(".faq-question").forEach((btn) => {
        btn.addEventListener("click", () => {
            const item = btn.closest(".faq-item");
            if (item) item.classList.toggle("open");
        });
    });

    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.getElementById("main-nav");

    if (mobileToggle && nav) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("mobile-active");
            const icon = mobileToggle.querySelector("i");
            if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        });
    }

    // ========================================================================
    // 6. AMBIENT PARTICLE CANVAS IN HERO
    // ========================================================================
    const canvas = document.getElementById("hero-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        window.addEventListener("resize", () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        });

        const particles = Array.from({ length: 38 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2 + 0.6,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -Math.random() * 0.35 - 0.1,
            alpha: Math.random() * 0.55 + 0.15
        }));

        const getActiveAccentRgb = () => {
            const val = getComputedStyle(document.documentElement).getPropertyValue("--gold-rgb").trim();
            return val || "197, 160, 89";
        };

        const animateParticles = () => {
            ctx.clearRect(0, 0, width, height);
            const rgb = getActiveAccentRgb();
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < 0) p.y = height;
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
                ctx.fill();
            });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }
});
