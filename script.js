// ============================================================================
// HANZEN LOSS ADJUSTERS — DATA, PREDICTIVE AREA ENGINE & THEME STUDIO
// ============================================================================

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

// Complete Client Panel extracted from Hanzen Our Clients page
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
    const navLinks = document.querySelectorAll("nav ul li > a:not(.nav-cta)");
    const trackedSections = document.querySelectorAll("section[id]");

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
            if (elementTop < windowHeight - 75) {
                reveal.classList.add("active");
            }
        });

        // Active Nav Link Scrollspy
        let currentSection = "home";
        trackedSections.forEach((sec) => {
            if (sec.getBoundingClientRect().top <= 160) {
                currentSection = sec.id;
            }
        });
        navLinks.forEach((link) => {
            link.classList.toggle("active-link", link.getAttribute("href") === `#${currentSection}`);
        });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cursor Glow & Card Spotlight Physics
    window.addEventListener("mousemove", (e) => {
        cursorGlow.classList.add("active");
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    const bindSpotlightCards = () => {
        const spotlightCards = document.querySelectorAll(".icon-list li, .hero-pillar, .precinct-node");
        spotlightCards.forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
            });
        });
    };
    bindSpotlightCards();

    // ========================================================================
    // 2. TOP-RIGHT STAFF DESIGN STUDIO / MULTI-THEME SWITCHER
    // ========================================================================
    const themeTriggerBtn = document.getElementById("theme-trigger-btn");
    const themePopover = document.getElementById("theme-studio-popover");
    const studioCloseBtn = document.getElementById("studio-close-btn");
    const themeOptionCards = document.querySelectorAll(".theme-option-card");
    const activeThemeLabel = document.getElementById("active-theme-label");
    const savedIndicator = document.getElementById("studio-saved-indicator");

    const THEME_KEYS = {
        "1": { id: "sovereign-gold", name: "Sovereign Gold" },
        "2": { id: "hanzen-cobalt", name: "Hanzen Cobalt" },
        "3": { id: "cape-emerald", name: "Cape Emerald" },
        "4": { id: "karoo-copper", name: "Karoo Copper" },
        "5": { id: "obsidian-cyber", name: "Obsidian Cyber" }
    };

    const applyTheme = (themeId, themeName) => {
        document.documentElement.setAttribute("data-theme", themeId);
        if (activeThemeLabel) {
            activeThemeLabel.textContent = `Style: ${themeName}`;
        }
        themeOptionCards.forEach((card) => {
            card.classList.toggle("active", card.getAttribute("data-theme-id") === themeId);
        });
        try {
            localStorage.setItem("hanzen_selected_theme", JSON.stringify({ id: themeId, name: themeName }));
        } catch (err) {
            // ignore storage errors
        }
        if (savedIndicator) {
            savedIndicator.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--gold);"></i> Applied: ${themeName}`;
        }
    };

    // Load saved theme if present
    try {
        const stored = localStorage.getItem("hanzen_selected_theme");
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed && parsed.id && parsed.name) {
                applyTheme(parsed.id, parsed.name);
            }
        }
    } catch (err) {
        // default theme remains active
    }

    if (themeTriggerBtn && themePopover) {
        themeTriggerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = themePopover.classList.toggle("open");
            themeTriggerBtn.classList.toggle("active", isOpen);
            themeTriggerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        if (studioCloseBtn) {
            studioCloseBtn.addEventListener("click", () => {
                themePopover.classList.remove("open");
                themeTriggerBtn.classList.remove("active");
                themeTriggerBtn.setAttribute("aria-expanded", "false");
            });
        }

        document.addEventListener("click", (e) => {
            if (!themePopover.contains(e.target) && !themeTriggerBtn.contains(e.target)) {
                themePopover.classList.remove("open");
                themeTriggerBtn.classList.remove("active");
                themeTriggerBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    themeOptionCards.forEach((card) => {
        card.addEventListener("click", () => {
            const themeId = card.getAttribute("data-theme-id");
            const themeName = card.getAttribute("data-theme-name");
            applyTheme(themeId, themeName);
        });
    });

    // Keyboard shortcuts 1-5 when not typing in an input
    document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        if (THEME_KEYS[e.key]) {
            applyTheme(THEME_KEYS[e.key].id, THEME_KEYS[e.key].name);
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

    // Result DOM elements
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

    // Map & Roster DOM elements
    const mapCardTitle = document.getElementById("map-card-title");
    const activeAreaMapImg = document.getElementById("active-area-map-img");
    const btnRegionalMap = document.getElementById("btn-regional-map");
    const btnNationalMap = document.getElementById("btn-national-map");
    const townCountBadge = document.getElementById("town-count-badge");
    const branchTownPills = document.getElementById("branch-town-pills");

    // Contact form pre-fill targets
    const targetBranchSelect = document.getElementById("target-branch-select");
    const claimTownInput = document.getElementById("claim-town-input");
    const claimSubjectInput = document.getElementById("claim-subject-input");

    let currentActiveBranchId = "boland";
    let currentSelectedTown = null;
    let highlightedDropdownIndex = -1;
    let currentPredictions = [];

    const renderBranchShowcase = (branchId, selectedTown = null) => {
        const branch = HANZEN_BRANCHES[branchId];
        if (!branch) return;

        currentActiveBranchId = branchId;
        currentSelectedTown = selectedTown;

        // Update Branch Tabs
        branchTabBtns.forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-branch") === branchId);
        });

        // Update Quick Chips
        quickTownChips.forEach((chip) => {
            chip.classList.toggle("active", selectedTown && chip.getAttribute("data-town").toLowerCase() === selectedTown.toLowerCase());
        });

        // Update Top Banner
        if (selectedTown) {
            bannerStatusLabel.textContent = `Selected Location Match • ${branch.title}`;
            selectedTownDisplay.textContent = `${selectedTown} (${branch.title})`;
        } else {
            bannerStatusLabel.textContent = "Regional Branch Overview";
            selectedTownDisplay.textContent = `${branch.title} Region`;
        }

        // Update Responsible Person Details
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

        // Perils Badges
        adjusterPerils.innerHTML = branch.perils
            .map((p) => `<span class="peril-badge"><i class="fa-solid fa-check"></i> ${p}</span>`)
            .join("");

        adjusterRouteNote.innerHTML = branch.routeNote;

        // Action CTAs
        callBranchBtn.setAttribute("href", `tel:${branch.phoneTel}`);
        callBranchBtn.innerHTML = `<i class="fa-solid fa-phone"></i> Call ${branch.phone}`;

        instructBranchBtn.onclick = () => {
            if (targetBranchSelect) {
                targetBranchSelect.value = branch.email;
            }
            if (claimTownInput) {
                claimTownInput.value = selectedTown || branch.title;
            }
            if (claimSubjectInput && selectedTown) {
                claimSubjectInput.value = `New Claim Assessment — ${selectedTown} (${branch.title})`;
            }
        };

        // Update Map
        mapCardTitle.textContent = branch.mapTitle;
        activeAreaMapImg.src = branch.mapImage;
        btnRegionalMap.classList.add("active");
        btnNationalMap.classList.remove("active");

        // Update Town Pills
        townCountBadge.textContent = `${branch.towns.length} Towns & Suburbs`;
        branchTownPills.innerHTML = branch.towns
            .map((t) => {
                const isSelected = selectedTown && t.toLowerCase() === selectedTown.toLowerCase();
                return `<button type="button" class="town-pill ${isSelected ? "selected-town" : ""}" data-pill-town="${t}">${t}</button>`;
            })
            .join("");

        // Scroll selected town pill into view inside the roster box
        if (selectedTown) {
            const activePill = branchTownPills.querySelector(".town-pill.selected-town");
            if (activePill) {
                activePill.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }

        // Bind click events to town pills
        branchTownPills.querySelectorAll(".town-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
                const townName = pill.getAttribute("data-pill-town");
                searchInput.value = townName;
                clearBtn.classList.add("visible");
                dropdown.classList.remove("open");
                renderBranchShowcase(branchId, townName);
            });
        });
    };

    // Highlight matching substring helper
    const highlightMatch = (text, query) => {
        if (!query) return text;
        const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(${escaped})`, "ig");
        return text.replace(regex, "<mark>$1</mark>");
    };

    // Predictive Search Input Handler
    const updatePredictions = (rawQuery) => {
        const query = rawQuery.trim().toLowerCase();
        clearBtn.classList.toggle("visible", rawQuery.length > 0);

        if (!query) {
            dropdown.classList.remove("open");
            currentPredictions = [];
            highlightedDropdownIndex = -1;
            return;
        }

        // Score matches: startsWith first, then includes, plus branch title matches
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
                        <i class="fa-solid fa-circle-info"></i>
                        <div>
                            <div class="predictive-town-name">No exact town match for "${rawQuery}"</div>
                            <small style="color: rgba(252,250,245,0.65);">Our inter-branch co-operation agreement covers surrounding rural routes—select the closest branch tab below or contact Worcester HQ (023 342 7770).</small>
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
                        <i class="fa-solid fa-arrow-turn-down" style="color: var(--gold); transform: rotate(-90deg); font-size: 0.75rem;"></i>
                    </div>
                </div>
            `)
            .join("");

        dropdown.classList.add("open");

        dropdown.querySelectorAll(".predictive-item[data-pred-idx]").forEach((el) => {
            el.addEventListener("click", () => {
                const idx = parseInt(el.getAttribute("data-pred-idx"), 10);
                const chosen = currentPredictions[idx];
                if (chosen) {
                    selectPrediction(chosen);
                }
            });
        });
    };

    const selectPrediction = (prediction) => {
        searchInput.value = prediction.town;
        clearBtn.classList.add("visible");
        dropdown.classList.remove("open");
        renderBranchShowcase(prediction.branchId, prediction.town);
    };

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            updatePredictions(e.target.value);
        });

        searchInput.addEventListener("focus", () => {
            if (searchInput.value.trim().length > 0) {
                updatePredictions(searchInput.value);
            }
        });

        searchInput.addEventListener("keydown", (e) => {
            if (!dropdown.classList.contains("open") || currentPredictions.length === 0) return;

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

    document.addEventListener("click", (e) => {
        if (dropdown && !dropdown.contains(e.target) && e.target !== searchInput) {
            dropdown.classList.remove("open");
        }
    });

    // Branch Tab Clicks
    branchTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const branchId = btn.getAttribute("data-branch");
            searchInput.value = "";
            clearBtn.classList.remove("visible");
            dropdown.classList.remove("open");
            renderBranchShowcase(branchId, null);
        });
    });

    // Quick Sample Town Chips
    quickTownChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const townName = chip.getAttribute("data-town");
            const found = LOCATION_INDEX.find((item) => item.townLower === townName.toLowerCase());
            if (found) {
                selectPrediction(found);
            }
        });
    });

    // Precinct Cards in About Section jumping to Branch Lookup
    document.querySelectorAll("[data-jump-branch]").forEach((node) => {
        node.addEventListener("click", () => {
            const bId = node.getAttribute("data-jump-branch");
            renderBranchShowcase(bId, null);
            const serviceAreaSec = document.getElementById("service-area");
            if (serviceAreaSec) {
                serviceAreaSec.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Toggle Regional vs National Overview Map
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

    // Initialize default view (Worcester / Boland)
    renderBranchShowcase("boland", "Worcester");

    // ========================================================================
    // 4. MAP LIGHTBOX MODAL
    // ========================================================================
    const mapLightboxTrigger = document.getElementById("map-lightbox-trigger");
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");

    if (mapLightboxTrigger && lightboxModal && lightboxImg) {
        mapLightboxTrigger.addEventListener("click", () => {
            lightboxImg.src = activeAreaMapImg.src;
            lightboxModal.classList.add("open");
        });

        lightboxClose.addEventListener("click", () => {
            lightboxModal.classList.remove("open");
        });

        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove("open");
            }
        });
    }

    // ========================================================================
    // 5. SERVICES CATEGORY FILTERING & DIRECT INSTRUCTION LINKS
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
                const matches = category === "all" || itemCat === category;
                item.style.display = matches ? "flex" : "none";
            });
        });
    });

    document.querySelectorAll(".service-card-link[data-service]").forEach((link) => {
        link.addEventListener("click", () => {
            const svc = link.getAttribute("data-service");
            if (claimSubjectInput && svc) {
                claimSubjectInput.value = svc;
            }
        });
    });

    // ========================================================================
    // 6. DYNAMIC 39+ INSURER CLIENTS GRID & LIVE SEARCH
    // ========================================================================
    const clientsGrid = document.getElementById("clients-grid");
    const clientFilterInput = document.getElementById("client-filter-input");

    const renderClients = (filterText = "") => {
        if (!clientsGrid) return;
        const q = filterText.trim().toLowerCase();
        const filtered = HANZEN_CLIENTS.filter((c) => c.toLowerCase().includes(q));

        clientsGrid.innerHTML = filtered
            .map((client) => `
                <div class="client-card">
                    <i class="fa-solid fa-building-shield"></i>
                    <span>${client}</span>
                </div>
            `)
            .join("");
    };

    renderClients();
    if (clientFilterInput) {
        clientFilterInput.addEventListener("input", (e) => {
            renderClients(e.target.value);
        });
    }

    // ========================================================================
    // 7. MOBILE MENU & CLAIM FORM DISPATCH
    // ========================================================================
    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.getElementById("main-nav");

    if (mobileToggle && nav) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("mobile-active");
            const icon = mobileToggle.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });

        nav.querySelectorAll("a").forEach((a) => {
            a.addEventListener("click", () => {
                nav.classList.remove("mobile-active");
                const icon = mobileToggle.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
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
    // 8. AMBIENT PARTICLE CANVAS IN HERO (ADAPTS TO ACTIVE THEME ACCENT)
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

        const particles = Array.from({ length: 40 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2.1 + 0.6,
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
