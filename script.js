// ============================================================================
// HANZEN LOSS ADJUSTERS — 10-THEME + 6-LAYOUT STUDIO, PREDICTIVE AREA ENGINE
// & INTERACTIVE DROP-A-PIN GPS NEAREST OFFICE LOCATOR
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
    { id: "sidebar-dock", name: "Sidebar Dock", desc: "Fixed Left App Navigation Rail & Wide Workspace", icon: "fa-Window-restore", key: "Shift+5" },
    { id: "panoramic-gallery", name: "Panoramic Gallery", desc: "1440px Ultra-Wide Cinema Showcase & Tall Cards", icon: "fa-panorama", key: "Shift+6" }
];

// 6 Regional Offices with GPS Coordinates for Drop-a-Pin Haversine Distance Calculation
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
        radiusKm: 185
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
        radiusKm: 290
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
        radiusKm: 75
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
        radiusKm: 250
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
        radiusKm: 170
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
        radiusKm: 185
    }
];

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
        mapImage: "assets/maps/boland-west-coast.jpg",
        mapTitle: "Boland, Overberg & West Coast Route Map",
        perils: [
            "Vehicles up to 3.5 ton: All insured perils",
            "Householders: All insured perils & risk assessments",
            "House Owners: All insured perils & risk assessments",
            "Commercial: All perils except GIT, BI & Liability"
        ],
        routeNote: "<strong>Route Schedule:</strong> The Boland, Karoo, Overberg, Hessequa, West Coast and Namaqualand are served up to Vredendal and Calvinia. <strong>Vredenburg / West Coast is serviced every Tuesday and Thursday.</strong>",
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
        mapImage: "assets/maps/northern-cape.jpg",
        mapTitle: "Northern Cape & Southern Namibia Route Map",
        perils: [
            "Vehicles up to 10 ton: All insured perils",
            "Householders: Burglary, theft & fire",
            "House Owners: Storm & fire damage",
            "Southern Namibia Cross-Border Assessments"
        ],
        routeNote: "<strong>Regional Coverage:</strong> Northern Cape, Namaqualand, Kalahari mining corridor (Kathu, Sishen, Kuruman, Postmasburg) and <strong>Southern Namibia</strong> (Oranjemund, Karasburg, Noordoewer) are served directly from Upington.",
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
        mapImage: "assets/maps/cape-peninsula.jpg",
        mapTitle: "Cape Peninsula & Metropolitan Suburbs Map",
        perils: [
            "Vehicles up to 3.5 ton: All insured perils",
            "Householders: All insured perils & risk assessments",
            "House Owners: All insured perils & risk assessments",
            "Commercial: All perils except GIT, BI & Liability"
        ],
        routeNote: "<strong>Metropolitan Coverage:</strong> The entire Cape Peninsula, Northern Suburbs, Southern Suburbs, Atlantic Seaboard, West Coast corridor (Atlantis, Melkbosstrand, Table View) and Helderberg (Somerset West, Strand, Gordons Bay) are served daily.",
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
        mapImage: "assets/maps/free-state.jpg",
        mapTitle: "Free State & Northern Cape Border Route Map",
        perils: [
            "Vehicles up to 3.5 ton: All insured perils (Motor Claims Specialist)",
            "Digital Photographic & Audatex Quoting",
            "2-Day Post-Inspection Motor Report Turnaround",
            "N1 Corridor, Goldfields & Eastern Free State Coverage"
        ],
        routeNote: "<strong>Branch Scope Note:</strong> Bloemfontein and the surrounding area, the whole of the Free State, and the eastern part of the Northern Cape (Kimberley, Barkly West, Warrenton, Hartswater, Colesberg) are served for <strong>motor claims only</strong>.",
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
        mapImage: "assets/maps/garden-route-eastern-cape.jpg",
        mapTitle: "Garden Route, Karoo & Eastern Cape Route Map",
        perils: [
            "Heavy Commercial Vehicles & Passenger Motor: All perils",
            "Householders: Burglary, theft & fire",
            "House Owners: Faulty workmanship, structural & all perils",
            "Commercial Claims & Small Marine Craft"
        ],
        routeNote: "<strong>Zero Travelling Fee Advantage:</strong> The Garden Route is served from our hub situated directly between <strong>George and Mossel Bay</strong> (thus we do not charge travelling fees to either town), supported by our full branch in <strong>Port Elizabeth (Gqeberha)</strong>.",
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

    // Populate 10 Themes dynamically so every page shares identical list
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

    // Populate 6 Layouts dynamically so every page shares identical list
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
        // Trigger map resize if Leaflet is mounted
        if (window.hanzenLeafletMap) {
            setTimeout(() => window.hanzenLeafletMap.invalidateSize(), 350);
        }
    };

    // Restore persisted theme & layout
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

    // Bind Option Clicks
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

    // Toggle Popovers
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

    // Keyboard shortcuts: 1-0 for 10 Themes, Shift+1..6 for 6 Layouts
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
    // 3. PREDICTIVE SERVICE AREA & RESPONSIBLE ADJUSTER ENGINE
    // ========================================================================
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
    const activeAreaMapImg = document.getElementById("active-area-map-img");
    const btnRegionalMap = document.getElementById("btn-regional-map");
    const btnNationalMap = document.getElementById("btn-national-map");
    const townCountBadge = document.getElementById("town-count-badge");
    const branchTownPills = document.getElementById("branch-town-pills");

    const targetBranchSelect = document.getElementById("target-branch-select");
    const claimTownInput = document.getElementById("claim-town-input");
    const claimSubjectInput = document.getElementById("claim-subject-input");

    let currentActiveBranchId = "boland";
    let highlightedDropdownIndex = -1;
    let currentPredictions = [];

    const renderBranchShowcase = (branchId, selectedTown = null) => {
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
            bannerStatusLabel.textContent = `Selected Location Match • ${branch.title}`;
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

        instructBranchBtn.onclick = () => {
            if (targetBranchSelect) targetBranchSelect.value = branch.email;
            if (claimTownInput) claimTownInput.value = selectedTown || branch.title;
            if (claimSubjectInput && selectedTown) {
                claimSubjectInput.value = `New Claim Assessment — ${selectedTown} (${branch.title})`;
            }
        };

        mapCardTitle.textContent = branch.mapTitle;
        activeAreaMapImg.src = branch.mapImage;
        if (btnRegionalMap && btnNationalMap) {
            btnRegionalMap.classList.add("active");
            btnNationalMap.classList.remove("active");
        }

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
                renderBranchShowcase(branchId, townName);
            });
        });
    };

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
        renderBranchShowcase(prediction.branchId, prediction.town);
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
                            <small style="color: rgba(252,250,245,0.7);">Use the interactive <strong>Drop-a-Pin Map</strong> below to click the exact rural location and calculate the closest Hanzen office automatically!</small>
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
            renderBranchShowcase(currentActiveBranchId, null);
            searchInput.focus();
        });
    }

    branchTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const branchId = btn.getAttribute("data-branch");
            if (searchInput) searchInput.value = "";
            if (clearBtn) clearBtn.classList.remove("visible");
            if (dropdown) dropdown.classList.remove("open");
            renderBranchShowcase(branchId, null);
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
            renderBranchShowcase(bId, null);
            const serviceAreaSec = document.getElementById("service-area");
            if (serviceAreaSec) serviceAreaSec.scrollIntoView({ behavior: "smooth" });
        });
    });

    if (btnRegionalMap && btnNationalMap) {
        btnRegionalMap.addEventListener("click", () => {
            const branch = HANZEN_BRANCHES[currentActiveBranchId];
            if (branch) {
                activeAreaMapImg.src = branch.mapImage;
                mapCardTitle.textContent = branch.mapTitle;
                btnRegionalMap.classList.add("active");
                btnNationalMap.classList.remove("active");
            }
        });

        btnNationalMap.addEventListener("click", () => {
            activeAreaMapImg.src = "assets/maps/national-overview-map.jpg";
            mapCardTitle.textContent = "Hanzen National 6-Branch Coverage Overview Map";
            btnNationalMap.classList.add("active");
            btnRegionalMap.classList.remove("active");
        });
    }

    if (selectedTownDisplay) {
        renderBranchShowcase("boland", "Worcester");
    }

    // ========================================================================
    // 4. INTERACTIVE DROP-A-PIN GPS MAP (LEAFLET + HAVERSINE NEAREST OFFICE)
    // ========================================================================
    const mapContainer = document.getElementById("hanzen-pin-map");
    if (mapContainer && typeof L !== "undefined") {
        const map = L.map("hanzen-pin-map", {
            center: [-31.5, 22.0],
            zoom: 6,
            scrollWheelZoom: false
        });
        window.hanzenLeafletMap = map;

        L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            maxZoom: 18
        }).addTo(map);

        const officeIcon = L.divIcon({
            className: "hanzen-office-marker",
            html: `<div style="width:30px;height:30px;border-radius:50%;background:#0d1828;border:2.5px solid #c5a059;color:#c5a059;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.45);font-size:13px;"><i class="fa-solid fa-building-shield"></i></div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        const droppedPinIcon = L.divIcon({
            className: "hanzen-dropped-pin",
            html: `<div style="width:36px;height:36px;border-radius:50%;background:#dc2626;border:3px solid #ffffff;color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(220,38,38,0.6);font-size:15px;"><i class="fa-solid fa-location-pin"></i></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 18]
        });

        // Plot all 6 Hanzen regional offices + coverage circles
        HANZEN_OFFICES_GPS.forEach((office) => {
            L.circle([office.lat, office.lng], {
                color: "#c5a059",
                fillColor: "#c5a059",
                fillOpacity: 0.08,
                weight: 1.5,
                radius: office.radiusKm * 1000
            }).addTo(map);

            const marker = L.marker([office.lat, office.lng], { icon: officeIcon }).addTo(map);
            marker.bindPopup(`
                <div style="font-family:sans-serif;min-width:200px;">
                    <strong style="color:#0d1828;font-size:14px;">${office.name}</strong><br>
                    <span style="color:#525d6d;font-size:12px;">Responsible: <b>${office.responsible}</b></span><br>
                    <a href="tel:${office.phone.replace(/\s+/g, '')}" style="color:#b08b47;font-weight:700;font-size:12px;">${office.phone}</a> •
                    <a href="mailto:${office.email}" style="color:#b08b47;font-size:12px;">${office.email}</a>
                </div>
            `);
        });

        let userMarker = null;
        let connectorLine = null;

        const pinCoordsText = document.getElementById("pin-coords-text");
        const nearestOfficeName = document.getElementById("nearest-office-name");
        const nearestOfficePerson = document.getElementById("nearest-office-person");
        const nearestOfficeDistance = document.getElementById("nearest-office-distance");
        const nearestOfficePhone = document.getElementById("nearest-office-phone");
        const nearestOfficeEmail = document.getElementById("nearest-office-email");
        const officeRankingList = document.getElementById("office-ranking-list");

        const evaluatePinDrop = (lat, lng, labelPrefix = "Dropped Pin") => {
            if (userMarker) map.removeLayer(userMarker);
            if (connectorLine) map.removeLayer(connectorLine);

            userMarker = L.marker([lat, lng], { icon: droppedPinIcon, draggable: true }).addTo(map);
            userMarker.on("dragend", (ev) => {
                const pos = ev.target.getLatLng();
                evaluatePinDrop(pos.lat, pos.lng, "Dragged Pin");
            });

            // Compute distance to all 6 offices & sort ascending
            const ranked = HANZEN_OFFICES_GPS.map((off) => ({
                ...off,
                distanceKm: calculateDistanceKm(lat, lng, off.lat, off.lng)
            })).sort((a, b) => a.distanceKm - b.distanceKm);

            const closest = ranked[0];

            // Draw dashed geodesic line between dropped pin and closest Hanzen office
            connectorLine = L.polyline(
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

            if (pinCoordsText) {
                pinCoordsText.textContent = `${labelPrefix}: ${lat.toFixed(4)}°S, ${lng.toFixed(4)}°E`;
            }
            if (nearestOfficeName) nearestOfficeName.textContent = closest.name;
            if (nearestOfficePerson) nearestOfficePerson.textContent = `Responsible: ${closest.responsible}`;
            if (nearestOfficeDistance) nearestOfficeDistance.textContent = `${closest.distanceKm} km`;
            if (nearestOfficePhone) {
                nearestOfficePhone.textContent = closest.phone;
                nearestOfficePhone.setAttribute("href", `tel:${closest.phone.replace(/\s+/g, "")}`);
            }
            if (nearestOfficeEmail) {
                nearestOfficeEmail.textContent = closest.email;
                nearestOfficeEmail.setAttribute("href", `mailto:${closest.email}`);
            }

            if (officeRankingList) {
                officeRankingList.innerHTML = ranked
                    .map(
                        (r, i) => `
                        <li class="${i === 0 ? "nearest-highlight" : ""}" data-office-lat="${r.lat}" data-office-lng="${r.lng}" data-office-branch="${r.branchId}" data-office-city="${r.city}">
                            <span>${i === 0 ? '<i class="fa-solid fa-trophy"></i> ' : ""}${r.city} (${r.responsible.split("&")[0].trim()})</span>
                            <strong>${r.distanceKm} km</strong>
                        </li>
                    `
                    )
                    .join("");

                officeRankingList.querySelectorAll("li").forEach((li) => {
                    li.addEventListener("click", () => {
                        const bId = li.getAttribute("data-office-branch");
                        const city = li.getAttribute("data-office-city");
                        renderBranchShowcase(bId, city);
                    });
                });
            }

            // Also sync the main Responsible Adjuster card above
            renderBranchShowcase(closest.branchId, `Pin near ${closest.city} (${closest.distanceKm} km)`);
        };

        map.on("click", (e) => {
            evaluatePinDrop(e.latlng.lat, e.latlng.lng, "Dropped Pin");
        });

        // Default initial pin drop at Beaufort West (Central Karoo) to demonstrate live calculation
        evaluatePinDrop(-32.3567, 22.5830, "Sample Pin (Beaufort West)");

        // Reset View & Use My GPS Location buttons
        const btnResetMap = document.getElementById("btn-reset-pin-map");
        if (btnResetMap) {
            btnResetMap.addEventListener("click", () => {
                map.setView([-31.5, 22.0], 6);
            });
        }

        const btnMyGps = document.getElementById("btn-use-my-gps");
        if (btnMyGps) {
            btnMyGps.addEventListener("click", () => {
                if (!navigator.geolocation) return;
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        const { latitude, longitude } = pos.coords;
                        map.setView([latitude, longitude], 9);
                        evaluatePinDrop(latitude, longitude, "Your GPS Location");
                    },
                    () => {
                        // Fallback to Worcester HQ if geolocation declined
                        map.setView([-33.6465, 19.4485], 8);
                        evaluatePinDrop(-33.6465, 19.4485, "Worcester HQ");
                    }
                );
            });
        }
    }

    // ========================================================================
    // 5. LIGHTBOX FOR ROUTE MAPS & INTERACTIVE PHOTOGRAPHY CARDS
    // ========================================================================
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");

    const openLightbox = (src) => {
        if (lightboxModal && lightboxImg && src) {
            lightboxImg.src = src;
            lightboxModal.classList.add("open");
        }
    };

    const mapLightboxTrigger = document.getElementById("map-lightbox-trigger");
    if (mapLightboxTrigger && activeAreaMapImg) {
        mapLightboxTrigger.addEventListener("click", () => openLightbox(activeAreaMapImg.src));
    }

    document.querySelectorAll(".inspection-photo-card").forEach((card) => {
        card.addEventListener("click", () => {
            const img = card.querySelector("img");
            if (img) openLightbox(img.src);
        });
    });

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener("click", () => lightboxModal.classList.remove("open"));
        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) lightboxModal.classList.remove("open");
        });
    }

    // ========================================================================
    // 6. SERVICES FILTER, CLIENTS DIRECTORY & GEO FAQ ACCORDION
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

    // FAQ Accordion
    document.querySelectorAll(".faq-question").forEach((btn) => {
        btn.addEventListener("click", () => {
            const item = btn.closest(".faq-item");
            if (item) item.classList.toggle("open");
        });
    });

    // ========================================================================
    // 7. MOBILE MENU & CLAIM FORM DISPATCH
    // ========================================================================
    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.getElementById("main-nav");

    if (mobileToggle && nav) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("mobile-active");
            const icon = mobileToggle.querySelector("i");
            if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        });
    }

    const inquiryPills = document.querySelectorAll(".inquiry-pill");
    inquiryPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            inquiryPills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            const mode = pill.getAttribute("data-mode");
            if (claimSubjectInput) {
                if (mode === "certificate") {
                    claimSubjectInput.value = "Request for R3,000,000 PI Cover & Level 4 BEE Certificates";
                } else if (claimSubjectInput.value.includes("Request for R3,000,000")) {
                    claimSubjectInput.value = "";
                }
            }
        });
    });

    const claimForm = document.getElementById("claim-dispatch-form");
    if (claimForm) {
        claimForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const formData = new FormData(claimForm);
            const insurer = formData.get("name") || "Insurer";
            const email = formData.get("email") || "";
            const branchEmail = formData.get("branch") || "admin@hanzen.co.za";
            const town = formData.get("town") || "Regional Area";
            const subject = formData.get("subject") || "New Claim Assessment Instruction";
            const message = formData.get("message") || "";

            const statusEl = document.getElementById("form-status");
            if (statusEl) {
                statusEl.classList.add("visible");
                statusEl.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--gold);"></i><div>Thank you, <strong>${insurer}</strong>. Your instruction for <strong>${town}</strong> has been prepared for dispatch to <strong>${branchEmail}</strong>.</div>`;
            }

            const body = encodeURIComponent(
                `Insurer / Underwriter: ${insurer}\nHandler Email: ${email}\nLocation / Town of Loss: ${town}\nAssessment Reference: ${subject}\n\nInstruction Details:\n${message}`
            );
            window.location.href = `mailto:${branchEmail}?subject=${encodeURIComponent(`${subject} - ${town} (${insurer})`)}&body=${body}`;
        });
    }

    // ========================================================================
    // 8. AMBIENT PARTICLE CANVAS IN HERO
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
