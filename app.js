/* ==========================================================================
   MONSTEROWY ADWENT 2026 — Authentic 25-Can Colorways & Mobile App Logic
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "monster_advent_2026_v1";
  const IDB_NAME = "MonsterAdvent2026DB";
  const IDB_STORE = "kv";

  // Verified real-world 500ml European/Polish can designs & official flavor profiles
  const DRINKS = [
    // --- DAYS 1-11 (Hardcoded baseline history) ---
    {
      id: "zero_sugar",
      idx: 0,
      name: "Monster Energy Zero Sugar",
      shortName: "Zero Sugar",
      series: "Zero Sugar • 0g cukru",
      flavor: "Klasyczny Monster bez cukru",
      tag: "ZERO SUGAR",
      bodyTop: "#131614",
      bodyBottom: "#070908",
      collar: "#4ac218",
      claw: "#69e322",
      clawStroke: "#d9ffd0",
      rim: "#1b1e1c",
      tab: "#5ce01f",
      pattern: "zero_crown",
      blurb: "Czarna puszka z charakterystyczną zieloną koroną u góry — pełny klasyczny smak oryginału na otwarcie grudnia."
    },
    {
      id: "ultra_strawberry",
      idx: 1,
      name: "Monster Energy Ultra Strawberry Dreams",
      shortName: "Ultra Strawberry Dreams",
      series: "Ultra • Zero Cukru",
      flavor: "Słodka i lekko cierpka truskawka",
      tag: "ZERO ULTRA",
      bodyTop: "#f6a0c1",
      bodyBottom: "#df6f9b",
      collar: "#e3e8ee",
      claw: "#f4f7fa",
      clawStroke: "#b83268",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "ultra",
      blurb: "Pastelowo-różowa teksturowana puszka ze srebrnym szponem — delikatna truskawka w środku zimy."
    },
    {
      id: "full_throttle",
      idx: 2,
      name: "Monster Energy Full Throttle Zero Cukru",
      shortName: "Full Throttle Zero",
      series: "Zero Sugar • Racing",
      flavor: "Brzoskwinia i nektarynka",
      tag: "ZERO SUGAR",
      bodyTop: "#173ea8",
      bodyBottom: "#2b166e",
      collar: "#0f152e",
      claw: "#ffe119",
      clawStroke: "#38bdf8",
      rim: "#1d212b",
      tab: "#ffe119",
      pattern: "full_throttle",
      blurb: "Wyścigowy granat i fiolet z żółtym szponem — rześkie tempo pestkowych owoców bez grama cukru."
    },
    {
      id: "vr46_zero",
      idx: 3,
      name: "Monster Energy VR46 Zero Sugar",
      shortName: "VR46 Zero Sugar",
      series: "VR46 • Zero Cukru",
      flavor: "Lekkie, słoneczne cytrusy",
      tag: "VR|46",
      bodyTop: "#0068d9",
      bodyBottom: "#003b8e",
      collar: "#f7e818",
      claw: "#f7e818",
      clawStroke: "#001d4a",
      rim: "#cfd7df",
      tab: "#f7e818",
      pattern: "vr46_blue",
      blurb: "Niebieska odsłona The Doctora z neonowo-żółtym szponem VR46 — włoskie cytrusy w wersji bezcukrowej."
    },
    {
      id: "bad_apple",
      idx: 4,
      name: "Monster Juiced Bad Apple",
      shortName: "Juiced Bad Apple",
      series: "Juiced • 6% soku",
      flavor: "Wytrawne, sadownicze jabłko",
      tag: "JUICED",
      bodyTop: "#191515",
      bodyBottom: "#0b0909",
      collar: "#261c18",
      claw: "#e11d28",
      clawStroke: "#ebd5b3",
      rim: "#1d1a1a",
      tab: "#dc2626",
      pattern: "bad_apple",
      blurb: "Czarna ilustrowana puszka z krwistoczerwonym jabłkiem i czerwoną zawleczką — wytrawna jak zimowy cydr."
    },
    {
      id: "ultra_peachy",
      idx: 5,
      name: "Monster Energy Ultra Peachy Keen",
      shortName: "Ultra Peachy Keen",
      series: "Ultra • Zero Cukru",
      flavor: "Soczysta brzoskwinia",
      tag: "ZERO ULTRA",
      bodyTop: "#fa8938",
      bodyBottom: "#de5a1b",
      collar: "#f4e5cf",
      claw: "#f4f6f8",
      clawStroke: "#9a3412",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "peachy_retro",
      blurb: "Brzoskwiniowy pomarańcz w klimacie lat 70. ze srebrnym szponem — mikołajkowa dawka lata."
    },
    {
      id: "ultra_violet",
      idx: 6,
      name: "Monster Energy Ultra Violet",
      shortName: "Ultra Violet",
      series: "Ultra • Zero Cukru",
      flavor: "Mroźne ciemne winogrono",
      tag: "ZERO ULTRA",
      bodyTop: "#7540c4",
      bodyBottom: "#471f8a",
      collar: "#dfe5ec",
      claw: "#eef2f7",
      clawStroke: "#2e1065",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "ultra",
      blurb: "Metaliczny fiolet ze srebrnym tłoczeniem — słodko-cierpkie winogrono w szronionej oprawie."
    },
    {
      id: "nitro_blue",
      idx: 7,
      name: "Monster Energy Nitro Blue Flash",
      shortName: "Nitro Blue Flash",
      series: "Nitro • Azotowy",
      flavor: "Jagoda z kremową pianką N₂O",
      tag: "NITRO",
      bodyTop: "#008bf5",
      bodyBottom: "#003d96",
      collar: "#10151c",
      claw: "#0b1118",
      clawStroke: "#72eeff",
      rim: "#181d24",
      tab: "#0095ff",
      pattern: "nitro",
      blurb: "Elektryzujący błękit z czarną koroną Nitro — gładka, azotowa tekstura i intensywnie jagodowy profil."
    },
    {
      id: "rehab_peach",
      idx: 8,
      name: "Monster Rehab Tea+Peach",
      shortName: "Rehab Tea+Peach",
      series: "Rehab • Niegazowany",
      flavor: "Mrożona herbata brzoskwiniowa",
      tag: "REHAB",
      bodyTop: "#f57e28",
      bodyBottom: "#cf5212",
      collar: "#161413",
      claw: "#161413",
      clawStroke: "#ffd34e",
      rim: "#231f1d",
      tab: "#f57e28",
      pattern: "rehab",
      blurb: "Matowy brzoskwiniowy pomarańcz z czarnym szponem — bez gazu, na spokojniejszy grudniowy dzień."
    },
    {
      id: "rio_punch",
      idx: 9,
      name: "Monster Punch Rio Punch",
      shortName: "Punch Rio Punch",
      series: "Punch • Z sokiem",
      flavor: "Papaja, wanilia i czarna porzeczka",
      tag: "RIO PUNCH",
      bodyTop: "#159e54",
      bodyBottom: "#0c5931",
      collar: "#f7d117",
      claw: "#ff3b30",
      clawStroke: "#fef08a",
      rim: "#d6dde2",
      tab: "#159e54",
      pattern: "rio",
      blurb: "Brazylijska zieleń i żółć z ognistym szponem — tropikalny deser z Rio pośrodku polskiej zimy."
    },
    {
      id: "viking_berry",
      idx: 10,
      name: "Monster Juiced Viking Berry",
      shortName: "Juiced Viking Berry",
      series: "Juiced • 5% soku",
      flavor: "Nordyckie jagody, wiśnia i porzeczka",
      tag: "VIKING",
      bodyTop: "#4f1a5c",
      bodyBottom: "#1e1236",
      collar: "#d4a052",
      claw: "#f04892",
      clawStroke: "#f5cd79",
      rim: "#211b24",
      tab: "#d4a052",
      pattern: "viking",
      blurb: "Skandynawska purpura i złoto z jagodowym szponem — prawdziwie zimowy, leśny przydział z Północy."
    },

    // --- REMAINING 14 CANS IN FRIDGE LOTTERY POOL (Indices 11..24) ---
    {
      id: "ultra_white",
      idx: 11,
      name: "Monster Energy Ultra White",
      shortName: "Ultra White",
      series: "Ultra • Zero Cukru",
      flavor: "Rześki, lekki cytrus",
      tag: "ZERO ULTRA",
      bodyTop: "#f8fafc",
      bodyBottom: "#dce3eb",
      collar: "#cfd7e0",
      claw: "#b0bac6",
      clawStroke: "#475569",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "ultra",
      blurb: "Śnieżnobiała, chropowata klasyka ze srebrnym szponem — pasuje do grudniowego szronu za oknem."
    },
    {
      id: "ultra_rosa",
      idx: 12,
      name: "Monster Energy Ultra Rosa",
      shortName: "Ultra Rosa",
      series: "Ultra • Zero Cukru",
      flavor: "Kwiatowy różowy grejpfrut i jagody",
      tag: "ZERO ULTRA",
      bodyTop: "#ec3b86",
      bodyBottom: "#ad1a59",
      collar: "#e2e8f0",
      claw: "#f1f5f9",
      clawStroke: "#6e0e37",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "ultra",
      blurb: "Nasycony róż z metalicznym srebrem — jasny, lekko kwaskowy profil z kwiatowym finiszem."
    },
    {
      id: "ultra_ruby",
      idx: 13,
      name: "Monster Energy Ultra Fantasy Ruby Red",
      shortName: "Ultra Fantasy Ruby Red",
      series: "Ultra • Zero Cukru",
      flavor: "Rubinowy różowy grejpfrut",
      tag: "ZERO ULTRA",
      bodyTop: "#f24464",
      bodyBottom: "#c41e42",
      collar: "#e5eaf0",
      claw: "#f8fafc",
      clawStroke: "#fde047",
      rim: "#dfe5ea",
      tab: "#38bdf8",
      pattern: "ruby_fantasy",
      blurb: "Koralowo-rubinowa grafika Pinky’ego Taylora z błękitem i żółcią — świeży, cytrusowy strzał energii."
    },
    {
      id: "ultra_paradise",
      idx: 14,
      name: "Monster Energy Ultra Paradise",
      shortName: "Ultra Paradise",
      series: "Ultra • Zero Cukru",
      flavor: "Kiwi, limonka i nuta ogórka",
      tag: "ZERO ULTRA",
      bodyTop: "#5ec722",
      bodyBottom: "#317d0b",
      collar: "#e2e8f0",
      claw: "#f1f5f9",
      clawStroke: "#14532d",
      rim: "#dfe5ea",
      tab: "#cfd6de",
      pattern: "ultra",
      blurb: "Soczysta choinkowa zieleń ze srebrnym szponem — rześkie połączenie kiwi z limonką."
    },
    {
      id: "ultra_black",
      idx: 15,
      name: "Monster Energy Ultra Black",
      shortName: "Ultra Black",
      series: "Ultra • Zero Cukru",
      flavor: "Cierpka czarna wiśnia",
      tag: "ZERO ULTRA",
      bodyTop: "#191a1d",
      bodyBottom: "#0a0b0d",
      collar: "#8f171b",
      claw: "#e2e8f0",
      clawStroke: "#dc2626",
      rim: "#cfd6dc",
      tab: "#991b1b",
      pattern: "ultra_black",
      blurb: "Matowa czerń z wiśniowym ornamentem i srebrnym szponem — głęboki, wytrawny smak ciemnej wiśni."
    },
    {
      id: "ultra_guava",
      idx: 16,
      name: "Monster Energy Ultra Vice Guava",
      shortName: "Ultra Vice Guava",
      series: "Ultra • Zero Cukru",
      flavor: "Tropikalna rześka guawa",
      tag: "ZERO ULTRA",
      bodyTop: "#0dbbb5",
      bodyBottom: "#077d8a",
      collar: "#ff4785",
      claw: "#ff4785",
      clawStroke: "#ffffff",
      rim: "#dfe5ea",
      tab: "#ff4785",
      pattern: "vice_guava",
      blurb: "Turkusowa puszka w klimacie Miami z neonowo-różowym szponem — lekka, musująca guawa bez cukru."
    },
    {
      id: "mango_loco",
      idx: 17,
      name: "Monster Juiced Mango Loco",
      shortName: "Juiced Mango Loco",
      series: "Juiced • Z sokiem",
      flavor: "Soczyste mango i owoce tropikalne",
      tag: "JUICED",
      bodyTop: "#00a3d9",
      bodyBottom: "#0068a1",
      collar: "#ff981a",
      claw: "#ffd01b",
      clawStroke: "#d9480f",
      rim: "#d6dce2",
      tab: "#00a3d9",
      pattern: "mango_loco",
      blurb: "Turkusowy błękit Dia de Muertos z żółto-złotym szponem — gęsty, egzotyczny klasyk serii Juiced."
    },
    {
      id: "pipeline_punch",
      idx: 18,
      name: "Monster Juiced Pipeline Punch",
      shortName: "Juiced Pipeline Punch",
      series: "Juiced • Z sokiem",
      flavor: "Marakuja, pomarańcza i guawa",
      tag: "JUICED",
      bodyTop: "#f55d7a",
      bodyBottom: "#cf3355",
      collar: "#ff9eb0",
      claw: "#ffeef2",
      clawStroke: "#881337",
      rim: "#d6dce2",
      tab: "#f55d7a",
      pattern: "juiced",
      blurb: "Koralowo-różowa hawajska fala — słodka mieszanka marakui, pomarańczy i guawy."
    },
    {
      id: "monarch",
      idx: 19,
      name: "Monster Juiced Monarch",
      shortName: "Juiced Monarch",
      series: "Juiced • Z sokiem",
      flavor: "Delikatna brzoskwinia i nektarynka",
      tag: "JUICED",
      bodyTop: "#f37f54",
      bodyBottom: "#ca522c",
      collar: "#1f1a19",
      claw: "#ffd43b",
      clawStroke: "#1f1a19",
      rim: "#231f20",
      tab: "#f37f54",
      pattern: "monarch",
      blurb: "Brzoskwiniowy pomarańcz we wzór skrzydeł motyla z żółtym szponem — łagodny, owocowy profil."
    },
    {
      id: "aussie_lemonade",
      idx: 20,
      name: "Monster Juiced Aussie Lemonade",
      shortName: "Juiced Aussie Lemonade",
      series: "Juiced • Z sokiem",
      flavor: "Kwaśno-słodka australijska lemoniada",
      tag: "JUICED",
      bodyTop: "#0b879d",
      bodyBottom: "#064d63",
      collar: "#facc15",
      claw: "#ffe119",
      clawStroke: "#042f40",
      rim: "#d6dce2",
      tab: "#facc15",
      pattern: "aussie",
      blurb: "Morski turkus rafy koralowej z cytrynowo-żółtym szponem — wyrazista, cytrusowa kwasowość."
    },
    {
      id: "nitro_peach",
      idx: 21,
      name: "Monster Nitro Cosmic Peach",
      shortName: "Nitro Cosmic Peach",
      series: "Nitro • Azotowy",
      flavor: "Wytrawna brzoskwinia z azotem N₂O",
      tag: "NITRO",
      bodyTop: "#ff6d1c",
      bodyBottom: "#c43808",
      collar: "#121316",
      claw: "#14110f",
      clawStroke: "#ffd166",
      rim: "#1a1817",
      tab: "#ff6d1c",
      pattern: "nitro",
      blurb: "Płonący kosmiczny pomarańcz z czarnym pierścieniem Nitro — szampańska, gładka brzoskwinia."
    },
    {
      id: "nitro_dry",
      idx: 22,
      name: "Monster Nitro Super Dry",
      shortName: "Nitro Super Dry",
      series: "Nitro • Azotowy",
      flavor: "Wytrawne cytrusy z pianką N₂O",
      tag: "NITRO",
      bodyTop: "#62db12",
      bodyBottom: "#297806",
      collar: "#111511",
      claw: "#101410",
      clawStroke: "#d9ff66",
      rim: "#181d18",
      tab: "#62db12",
      pattern: "nitro",
      blurb: "Neonowa limonka z czarną koroną i czarnym szponem — kultowy, maksymalnie wytrawny ładunek azotowy."
    },
    {
      id: "rehab_lemonade",
      idx: 23,
      name: "Monster Rehab Tea+Lemonade",
      shortName: "Rehab Tea+Lemonade",
      series: "Rehab • Niegazowany",
      flavor: "Czarna herbata z lemoniadą",
      tag: "REHAB",
      bodyTop: "#f5d014",
      bodyBottom: "#cca206",
      collar: "#161513",
      claw: "#161513",
      clawStroke: "#f97316",
      rim: "#231f1d",
      tab: "#f5d014",
      pattern: "rehab",
      blurb: "Słonecznie żółta puszka z czarną górą i czarnym szponem — niegazowany miks herbaty i cytryny."
    },
    {
      id: "lando_norris",
      idx: 24,
      name: "Monster Energy Lando Norris Zero Sugar",
      shortName: "Lando Norris Zero Sugar",
      series: "LN4 • Zero Cukru",
      flavor: "Melon i japońskie cytrusowe yuzu",
      tag: "LN4 ZERO",
      bodyTop: "#cbf70c",
      bodyBottom: "#96c704",
      collar: "#121612",
      claw: "#101410",
      clawStroke: "#e6ff66",
      rim: "#171c16",
      tab: "#cbf70c",
      pattern: "lando_helmet",
      blurb: "Fluorescencyjna limonka i czerń w kultowy wzór kasku LN4 — świeże połączenie melona z yuzu."
    }
  ];

  // Authentic scrambled Advent Calendar box layout (doors 1..24 + Grand Finale 25 at bottom)
  const BOX_PERMUTATION = [
    14, 3, 21,
    8, 17, 1,
    24, 11, 6,
    19, 12, 4,
    22, 9, 15,
    2, 20, 7,
    13, 23, 5,
    18, 10, 16,
    25
  ];

  // Doors that get the festive cranberry-velvet accent flap in closed state
  const BERRY_ACCENT_DAYS = new Set([3, 7, 10, 14, 18, 21, 24, 25]);

  const DOOR_MOTIFS = [
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.7 6.3L14.5 8L9.7 9.7L8 14.5L6.3 9.7L1.5 8L6.3 6.3L8 1.5Z" stroke="currentColor" stroke-width="1.3"/></svg>`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 2L4 7h2.4L3.5 11.5h9L9.6 7H12L8 2Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path d="M8 11.5V14.5" stroke="currentColor" stroke-width="1.3"/></svg>`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2.8 5l10.4 6M13.2 5L2.8 11" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 2.5a3.5 3.5 0 0 0-3.5 3.5v2.8L3 11h10l-1.5-2.2V6A3.5 3.5 0 0 0 8 2.5Z" stroke="currentColor" stroke-width="1.25"/><circle cx="8" cy="12.7" r="1.1" fill="currentColor"/></svg>`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="9.2" r="4.4" stroke="currentColor" stroke-width="1.25"/><path d="M6.5 4.5h3V3h-3v1.5Z" stroke="currentColor" stroke-width="1.1"/></svg>`
  ];

  function getCurrentAdventDay() {
    const now = new Date();
    if (now.getMonth() === 11) {
      return Math.min(25, Math.max(1, now.getDate()));
    }
    return 12;
  }

  function createSeedState() {
    const doors = {};
    for (let d = 1; d <= 11; d++) doors[d] = d - 1;
    return {
      version: 2,
      doors: doors,
      boxLayout: true,
      soundOn: true,
      snowOn: true,
      freeOrder: false,
      updatedAt: 0
    };
  }

  function normalizeState(raw) {
    const base = createSeedState();
    if (!raw || typeof raw !== "object") return base;

    const used = new Set();
    const cleanDoors = {};

    if (raw.doors && typeof raw.doors === "object") {
      for (let day = 1; day <= 25; day++) {
        const val = raw.doors[day] ?? raw.doors[String(day)];
        if (Number.isInteger(val) && val >= 0 && val < DRINKS.length && !used.has(val)) {
          cleanDoors[day] = val;
          used.add(val);
        }
      }
    }

    for (let day = 1; day <= 11; day++) {
      if (cleanDoors[day] === undefined) {
        const defaultIdx = day - 1;
        if (!used.has(defaultIdx)) {
          cleanDoors[day] = defaultIdx;
          used.add(defaultIdx);
        } else {
          const freeIdx = DRINKS.findIndex((_, i) => !used.has(i));
          if (freeIdx !== -1) {
            cleanDoors[day] = freeIdx;
            used.add(freeIdx);
          }
        }
      }
    }

    return {
      version: 2,
      doors: cleanDoors,
      boxLayout: typeof raw.boxLayout === "boolean" ? raw.boxLayout : true,
      soundOn: typeof raw.soundOn === "boolean" ? raw.soundOn : true,
      snowOn: typeof raw.snowOn === "boolean" ? raw.snowOn : true,
      freeOrder: typeof raw.freeOrder === "boolean" ? raw.freeOrder : false,
      updatedAt: Number(raw.updatedAt) || Date.now()
    };
  }

  // ==========================================================================
  // PERSISTENCE: localStorage + IndexedDB + Compact Backup Code
  // ==========================================================================

  let storageFlags = { localStorage: false, indexedDB: false };

  function openIDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("No IDB"));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveToIDB(data) {
    try {
      const db = await openIDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(data, STORAGE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      storageFlags.indexedDB = true;
      updateStorageHealthText();
    } catch (_) {}
  }

  async function loadFromIDB() {
    try {
      const db = await openIDB();
      const res = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      storageFlags.indexedDB = true;
      return res || null;
    } catch (_) {
      return null;
    }
  }

  function loadFromLocalStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      storageFlags.localStorage = true;
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveState(touchTimestamp = true) {
    if (touchTimestamp) state.updatedAt = Date.now();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageFlags.localStorage = true;
    } catch (_) {
      storageFlags.localStorage = false;
    }
    saveToIDB(state);
    updateStorageHealthText();
  }

  function encodeBackupCode(st) {
    const bytes = new TextEncoder().encode(JSON.stringify({ d: st.doors }));
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return "MA26-" + btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeBackupCode(codeStr) {
    const trimmed = (codeStr || "").trim();
    const rawB64 = trimmed.startsWith("MA26-") ? trimmed.slice(5) : trimmed;
    const bin = atob(rawB64.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    return normalizeState({
      ...state,
      doors: parsed.d || parsed.doors,
      updatedAt: Date.now()
    });
  }

  function updateStorageHealthText() {
    const el = document.getElementById("storage-health-text");
    if (!el) return;
    const layers = [];
    if (storageFlags.localStorage) layers.push("localStorage ✓");
    if (storageFlags.indexedDB) layers.push("IndexedDB ✓");
    const count = Object.keys(state.doors).length;
    el.textContent = layers.length
      ? `Zapis aktywny (${layers.join(" + ")}) • Odkryto ${count}/25 okienek.`
      : `Tryb podglądu — skopiuj kod zapisu poniżej, aby przenieść stan na telefon.`;
  }

  // ==========================================================================
  // COLLECTOR-GRADE PARAMETRIC SVG MONSTER CAN RENDERER (25 Verified Cans)
  // ==========================================================================

  function renderCanSVG(drink, uidSuffix) {
    const gid = `c_${drink.id}_${uidSuffix}`;
    let artwork = "";

    switch (drink.pattern) {
      case "zero_crown":
        // Characteristic bright Monster-green upper shoulder of Zero Sugar
        artwork = `
          <path d="M11 15 H53 V30 Q32 34 11 30 Z" fill="#49c016"/>
          <rect x="11" y="27.5" width="42" height="3.2" fill="#0c0e0d" fill-opacity="0.7"/>
        `;
        break;
      case "ultra":
        artwork = `
          <circle cx="32" cy="55" r="18.5" fill="none" stroke="${drink.collar}" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="2.2 2"/>
          <path d="M12 31 Q32 36 52 31 M12 83 Q32 78 52 83" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1"/>
        `;
        break;
      case "ultra_black":
        artwork = `
          <circle cx="32" cy="55" r="18.5" fill="none" stroke="#b91c1c" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="2.5 2"/>
          <path d="M12 31 Q32 36 52 31 M12 83 Q32 78 52 83" fill="none" stroke="#dc2626" stroke-opacity="0.45" stroke-width="1.1"/>
        `;
        break;
      case "peachy_retro":
        artwork = `
          <circle cx="19" cy="37" r="5.5" fill="#fde68a" fill-opacity="0.32"/>
          <circle cx="46" cy="76" r="6.5" fill="#fffbeb" fill-opacity="0.26"/>
          <path d="M11 82 C22 75, 42 89, 53 80 L53 96 L11 96 Z" fill="#fde68a" fill-opacity="0.22"/>
        `;
        break;
      case "ruby_fantasy":
        artwork = `
          <path d="M11 35 L28 46 L11 56 Z" fill="#38bdf8" fill-opacity="0.35"/>
          <path d="M53 60 L36 72 L53 83 Z" fill="#fde047" fill-opacity="0.35"/>
          <circle cx="44" cy="36" r="5" fill="#fde047" fill-opacity="0.3"/>
        `;
        break;
      case "vice_guava":
        artwork = `
          <path d="M11 76 C24 68, 40 84, 53 74 L53 96 L11 96 Z" fill="#ff4785" fill-opacity="0.32"/>
          <path d="M12 31 Q32 26 52 31" fill="none" stroke="#ffffff" stroke-opacity="0.38" stroke-width="1.2"/>
        `;
        break;
      case "full_throttle":
        artwork = `
          <path d="M11 40 L53 27 M11 48 L53 35" stroke="#38bdf8" stroke-opacity="0.38" stroke-width="1.6"/>
          <path d="M11 78 L53 66" stroke="#f43f5e" stroke-opacity="0.55" stroke-width="2.4"/>
          <rect x="11" y="83" width="42" height="13" fill="#e11d48" fill-opacity="0.38"/>
        `;
        break;
      case "vr46_blue":
        artwork = `
          <circle cx="18" cy="54" r="11" fill="#f7e818" fill-opacity="0.18"/>
          <path d="M11 33 L53 45 M11 77 L53 65" stroke="#f7e818" stroke-opacity="0.32" stroke-width="1.5"/>
        `;
        break;
      case "bad_apple":
        artwork = `
          <path d="M13 84 C18 68, 24 66, 20 42 M51 84 C46 68, 40 66, 44 42" stroke="#cbb082" stroke-opacity="0.35" stroke-width="1.4" fill="none"/>
          <circle cx="32" cy="56" r="13.5" fill="#b91820" fill-opacity="0.62"/>
          <path d="M32 41 Q35 37 39 39" stroke="#65a30d" stroke-width="1.5" fill="none"/>
        `;
        break;
      case "nitro":
        artwork = `
          <ellipse cx="32" cy="56" rx="19" ry="8.5" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.2" transform="rotate(-18 32 56)"/>
          <ellipse cx="32" cy="56" rx="15" ry="6" fill="none" stroke="${drink.clawStroke}" stroke-opacity="0.35" stroke-width="1" transform="rotate(18 32 56)"/>
        `;
        break;
      case "rehab":
        // Jagged torn-black iced-tea shoulder + sun rays
        artwork = `
          <path d="M11 24 L17 28 L24 24 L32 29 L40 24 L47 28 L53 24 L53 15 L11 15 Z" fill="#161413"/>
          <path d="M32 37 L32 28 M32 37 L22 30 M32 37 L42 30" stroke="#161413" stroke-opacity="0.35" stroke-width="1.3" stroke-linecap="round"/>
        `;
        break;
      case "rio":
        artwork = `
          <polygon points="32,33 50,55 32,77 14,55" fill="#facc15" fill-opacity="0.28"/>
          <path d="M11 78 C24 70, 40 86, 53 76 L53 96 L11 96 Z" fill="#ff4d5e" fill-opacity="0.32"/>
        `;
        break;
      case "viking":
        artwork = `
          <polygon points="32,31 47,44 42,74 22,74 17,44" fill="none" stroke="#d4a052" stroke-opacity="0.4" stroke-width="1.3"/>
          <path d="M11 77 C24 70, 40 84, 53 75 L53 96 L11 96 Z" fill="#38bdf8" fill-opacity="0.16"/>
        `;
        break;
      case "mango_loco":
        artwork = `
          <circle cx="20" cy="39" r="5" fill="#ff981a" fill-opacity="0.4"/>
          <circle cx="45" cy="73" r="6" fill="#fde047" fill-opacity="0.34"/>
          <path d="M11 78 C24 69, 40 85, 53 75 L53 96 L11 96 Z" fill="#ff981a" fill-opacity="0.34"/>
        `;
        break;
      case "monarch":
        artwork = `
          <path d="M15 44 C22 35, 27 48, 18 56 Z M49 44 C42 35, 37 48, 46 56 Z" fill="#1f1a19" fill-opacity="0.32"/>
          <path d="M11 79 C25 71, 39 86, 53 77 L53 96 L11 96 Z" fill="#ffd43b" fill-opacity="0.22"/>
        `;
        break;
      case "aussie":
        artwork = `
          <path d="M11 68 Q22 62 32 68 T53 68" fill="none" stroke="#2dd4bf" stroke-opacity="0.45" stroke-width="1.6"/>
          <path d="M11 77 Q22 71 32 77 T53 77" fill="none" stroke="#facc15" stroke-opacity="0.38" stroke-width="1.4"/>
        `;
        break;
      case "lando_helmet":
        // Iconic LN4 black topographic helmet blobs on fluoro lime-yellow
        artwork = `
          <path d="M11 32 C21 30, 24 41, 15 46 C12 48, 11 47, 11 47 Z" fill="#121612" fill-opacity="0.82"/>
          <path d="M53 36 C42 35, 40 47, 48 53 L53 55 Z" fill="#121612" fill-opacity="0.82"/>
          <path d="M11 71 C22 68, 27 80, 19 89 L11 91 Z" fill="#121612" fill-opacity="0.82"/>
          <path d="M53 73 C44 71, 39 82, 46 92 L53 92 Z" fill="#121612" fill-opacity="0.82"/>
        `;
        break;
      default:
        artwork = `
          <path d="M11 74 C23 66, 41 82, 53 72 L53 96 L11 96 Z" fill="${drink.collar}" fill-opacity="0.26"/>
        `;
    }

    const lightCollars = new Set(["#e3e8ee", "#f7e818", "#f4e5cf", "#dfe5ec", "#cfd7e0", "#e2e8f0", "#e5eaf0", "#ff9eb0", "#facc15", "#f7d117", "#4ac218", "#d4a052", "#ff981a"]);
    const collarText = lightCollars.has(drink.collar) ? "#111614" : "#f8fafc";
    const isDarkCan = ["#131614", "#191515", "#191a1d", "#2b166e", "#1e1236"].includes(drink.bodyTop) || ["#070908", "#0b0909", "#0a0b0d"].includes(drink.bodyBottom);
    const bodyOutline = isDarkCan ? "rgba(255,255,255,0.24)" : "rgba(0,0,0,0.18)";

    return `
      <svg viewBox="0 0 64 110" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}_bg" x1="0" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stop-color="${drink.bodyTop}"/>
            <stop offset="100%" stop-color="${drink.bodyBottom}"/>
          </linearGradient>
          <linearGradient id="${gid}_shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.3"/>
            <stop offset="22%" stop-color="#ffffff" stop-opacity="0.26"/>
            <stop offset="40%" stop-color="#ffffff" stop-opacity="0.03"/>
            <stop offset="82%" stop-color="#000000" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.4"/>
          </linearGradient>
        </defs>

        <!-- Colored Pull-Tab -->
        <rect x="27" y="2.5" width="10" height="5" rx="2" fill="none" stroke="${drink.tab}" stroke-width="1.7"/>

        <!-- Tapered Metallic Neck & Top Rim -->
        <path d="M14 14 L18 9 H46 L50 14 Z" fill="${drink.rim}" opacity="0.94"/>
        <rect x="16.5" y="7.5" width="31" height="3.2" rx="1.5" fill="${drink.rim}"/>

        <!-- Can Body -->
        <rect x="11" y="14" width="42" height="84" rx="7" fill="url(#${gid}_bg)"/>

        ${artwork}

        <!-- Top Series Collar Band -->
        <rect x="11" y="15.5" width="42" height="8.5" fill="${drink.collar}" fill-opacity="0.94"/>
        <text x="32" y="21.8" text-anchor="middle" font-size="5.1" font-weight="800" font-family="system-ui, sans-serif" letter-spacing="0.55" fill="${collarText}">${drink.tag}</text>

        <!-- Iconic 3-Claw Monster M with authentic stroke & fill -->
        <g fill="${drink.claw}" stroke="${drink.clawStroke}" stroke-width="0.85" stroke-linejoin="round">
          <path d="M21 36.5 L25.4 35 L24.1 52 L23.1 72 L21.7 51 Z"/>
          <path d="M29.6 34.2 L34.4 32.8 L32.9 53 L31.8 76.5 L30.3 53 Z"/>
          <path d="M38.5 36.8 L42.5 35.4 L41 52 L39.9 71.5 L38.7 52 Z"/>
        </g>

        <!-- Chilled fridge condensation droplets -->
        <circle cx="17.5" cy="64" r="1.05" fill="#ffffff" fill-opacity="0.45"/>
        <circle cx="46.5" cy="46" r="1.15" fill="#ffffff" fill-opacity="0.4"/>
        <circle cx="44" cy="77" r="0.9" fill="#ffffff" fill-opacity="0.4"/>

        <!-- 3D Cylindrical metallic sheen + crisp edge -->
        <rect x="11" y="14" width="42" height="84" rx="7" fill="url(#${gid}_shine)" stroke="${bodyOutline}" stroke-width="0.8"/>

        <!-- Bottom Aluminum Base -->
        <path d="M12 96 L16.5 102 H47.5 L52 96 Z" fill="#cfd6de" opacity="0.9"/>
        <rect x="16" y="100.5" width="32" height="3" rx="1.4" fill="#8b949e"/>
      </svg>
    `;
  }

  // ==========================================================================
  // WEB AUDIO: Metallic Pull-Tab Click + Carbonation Fizz + Soft Chime
  // ==========================================================================

  let audioCtx = null;

  function playCanOpenSound() {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;

      const osc = audioCtx.createOscillator();
      const clickGain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(2200, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.045);
      clickGain.gain.setValueAtTime(0.18, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(clickGain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);

      const bufferSize = Math.floor(audioCtx.sampleRate * 0.26);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(4200, now + 0.04);
      filter.Q.setValueAtTime(1.1, now + 0.04);

      const hissGain = audioCtx.createGain();
      hissGain.gain.setValueAtTime(0.001, now);
      hissGain.gain.linearRampToValueAtTime(0.22, now + 0.055);
      hissGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      whiteNoise.connect(filter).connect(hissGain).connect(audioCtx.destination);
      whiteNoise.start(now + 0.038);

      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const bell = audioCtx.createOscillator();
        const bGain = audioCtx.createGain();
        bell.type = "sine";
        const t0 = now + 0.36 + idx * 0.055;
        bell.frequency.setValueAtTime(freq, t0);
        bGain.gain.setValueAtTime(0.001, t0);
        bGain.gain.linearRampToValueAtTime(0.045, t0 + 0.02);
        bGain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.5);
        bell.connect(bGain).connect(audioCtx.destination);
        bell.start(t0);
        bell.stop(t0 + 0.54);
      });
    } catch (_) {}
  }

  // ==========================================================================
  // RANDOM LOTTERY & SPARKS
  // ==========================================================================

  function getRemainingDrinks() {
    const usedSet = new Set(Object.values(state.doors));
    return DRINKS.filter((d) => !usedSet.has(d.idx));
  }

  function pickRandomDrink(pool) {
    if (!pool.length) return null;
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return pool[arr[0] % pool.length];
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function burstFestiveSparks(originEl) {
    if (!originEl) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palette = ["#f4d48c", "#dfa94b", "#c22d31", "#faf3e6", "#69e322"];

    for (let i = 0; i < 16; i++) {
      const spark = document.createElement("div");
      spark.className = "spark-burst";
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.background = palette[i % palette.length];
      document.body.appendChild(spark);

      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
      const dist = 38 + Math.random() * 62;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 16;
      const rot = (Math.random() - 0.5) * 240;

      const anim = spark.animate(
        [
          { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2) rotate(${rot}deg)`, opacity: 0 }
        ],
        { duration: 640 + Math.random() * 220, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
      anim.onfinish = () => spark.remove();
    }
  }

  // ==========================================================================
  // RENDERING
  // ==========================================================================

  let state = normalizeState(loadFromLocalStorage());
  let activeSheetDay = null;
  let pendingConfirmDay = null;
  let justDrawnDay = null;

  const doorsGridEl = document.getElementById("doors-grid");

  function showToast(text) {
    const el = document.getElementById("toast-msg");
    if (!el) return;
    el.textContent = text;
    el.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  function renderTopBarAndCallout() {
    const openedCount = Object.keys(state.doors).length;
    const remainingCount = DRINKS.length - openedCount;
    const pct = Math.round((openedCount / 25) * 100);

    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("tally-label").textContent =
      remainingCount > 0
        ? `${openedCount} / 25 • w lodówce ${remainingCount}`
        : "25 / 25 • komplet odkryty!";
    document.getElementById("nav-fridge-count").textContent = String(remainingCount);

    const btnOrder = document.getElementById("btn-toggle-order");
    btnOrder.setAttribute("aria-pressed", String(state.boxLayout));
    document.getElementById("order-label").textContent = state.boxLayout ? "Pudełko" : "1→25";

    const btnSound = document.getElementById("btn-toggle-sound");
    btnSound.setAttribute("aria-pressed", String(state.soundOn));
    document.getElementById("sound-label").innerHTML = state.soundOn
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;

    document.getElementById("btn-toggle-snow").setAttribute("aria-pressed", String(state.snowOn));
    document.getElementById("chk-free-order").checked = state.freeOrder;

    const today = getCurrentAdventDay();
    const callout = document.getElementById("today-callout");
    if (state.doors[today] === undefined && remainingCount > 0) {
      callout.hidden = false;
      document.getElementById("today-callout-title").textContent =
        `Okienko nr ${today} czeka na wylosowanie`;
    } else {
      callout.hidden = true;
    }
  }

  function renderDoorsGrid() {
    const today = getCurrentAdventDay();
    const order = state.boxLayout
      ? BOX_PERMUTATION
      : Array.from({ length: 25 }, (_, i) => i + 1);

    doorsGridEl.innerHTML = "";

    order.forEach((day) => {
      const assignedIdx = state.doors[day];
      const isOpen = assignedIdx !== undefined;
      const drink = isOpen ? DRINKS[assignedIdx] : null;

      const cell = document.createElement("div");
      cell.className = "door-cell";
      cell.setAttribute("role", "listitem");
      cell.dataset.day = String(day);

      if (BERRY_ACCENT_DAYS.has(day)) cell.classList.add("is-berry-tone");
      if (day === 24) cell.classList.add("is-wigilia");
      if (day === 25) cell.classList.add("is-finale");
      if (isOpen) cell.classList.add("is-open");
      if (!isOpen && day === today) cell.classList.add("is-today");
      if (justDrawnDay === day) cell.classList.add("just-drawn");

      const cubbyBtn = document.createElement("button");
      cubbyBtn.type = "button";
      cubbyBtn.id = `door-cubby-${day}`;
      cubbyBtn.className = "door-cubby";
      cubbyBtn.setAttribute(
        "aria-label",
        isOpen ? `Dzień ${day}: ${drink.name}` : `Okienko ${day}`
      );

      if (isOpen && drink) {
        cubbyBtn.innerHTML = `
          <span class="cubby-day-badge">${day} XII</span>
          <div class="cubby-can-art">${renderCanSVG(drink, `g_${day}`)}</div>
          <div class="cubby-drink-label">${drink.shortName}</div>
        `;
        cubbyBtn.addEventListener("click", () => openCanSheet(day, false));
      }

      const flapBtn = document.createElement("button");
      flapBtn.type = "button";
      flapBtn.id = `door-flap-${day}`;
      flapBtn.className = "door-flap";
      flapBtn.setAttribute("aria-label", `Otwórz okienko ${day} i wylosuj puszkę`);

      const motif = DOOR_MOTIFS[day % DOOR_MOTIFS.length];
      let sub = "Grudzień";
      if (day === 24) sub = "Wigilia";
      else if (day === 25) sub = "Boże Narodzenie • Finał";
      else if (day === today) sub = "Dzisiaj";

      flapBtn.innerHTML = `
        ${!isOpen && day === today ? `<span class="today-tag">Dziś</span>` : ""}
        <span class="flap-motif" aria-hidden="true">${motif}</span>
        <span class="flap-numeral">${day}</span>
        <span class="flap-sub">${sub}</span>
      `;
      flapBtn.addEventListener("click", () => handleClosedDoorTap(day, cell));

      cell.appendChild(cubbyBtn);
      cell.appendChild(flapBtn);
      doorsGridEl.appendChild(cell);
    });
  }

  function renderFridgeView() {
    const remainingShelf = document.getElementById("remaining-shelf");
    const openedHistory = document.getElementById("opened-history");

    const dayByDrink = {};
    for (const [dStr, drinkIdx] of Object.entries(state.doors)) {
      dayByDrink[drinkIdx] = Number(dStr);
    }

    const remaining = DRINKS.filter((d) => dayByDrink[d.idx] === undefined);
    const openedEntries = Object.entries(state.doors)
      .map(([dStr, drinkIdx]) => ({ day: Number(dStr), drink: DRINKS[drinkIdx] }))
      .sort((a, b) => a.day - b.day);

    document.getElementById("remaining-pill-count").textContent = `${remaining.length} szt.`;
    document.getElementById("opened-pill-count").textContent = `${openedEntries.length} szt.`;

    if (!remaining.length) {
      remainingShelf.innerHTML = `<p class="section-sub" style="grid-column:1/-1; margin:0;">Wszystkie 25 puszek zostało już rozlosowane!</p>`;
    } else {
      remainingShelf.innerHTML = remaining
        .map(
          (drink) => `
          <div class="can-tile">
            <div class="can-tile-art">${renderCanSVG(drink, `r_${drink.idx}`)}</div>
            <div class="can-tile-info">
              <div class="can-tile-name">${drink.shortName}</div>
              <div class="can-tile-meta">${drink.flavor}</div>
            </div>
          </div>
        `
        )
        .join("");
    }

    openedHistory.innerHTML = openedEntries
      .map(
        ({ day, drink }) => `
        <button type="button" class="history-row" data-open-day="${day}">
          <span class="history-day-circle">${day}</span>
          <div class="can-tile-art" style="width:24px; height:42px;">${renderCanSVG(drink, `h_${day}`)}</div>
          <div class="can-tile-info">
            <div class="can-tile-name" style="font-size:0.8rem;">${drink.name}</div>
            <div class="can-tile-meta">${drink.flavor}</div>
          </div>
        </button>
      `
      )
      .join("");

    openedHistory.querySelectorAll("[data-open-day]").forEach((btn) => {
      btn.addEventListener("click", () => openCanSheet(Number(btn.dataset.openDay), false));
    });
  }

  function renderAll() {
    renderTopBarAndCallout();
    renderDoorsGrid();
    renderFridgeView();
    updateStorageHealthText();
  }

  // ==========================================================================
  // DOOR OPENING & BOTTOM SHEET REVEAL
  // ==========================================================================

  function handleClosedDoorTap(day, cellEl) {
    if (state.doors[day] !== undefined) {
      openCanSheet(day, false);
      return;
    }

    const today = getCurrentAdventDay();
    if (day > today && !state.freeOrder) {
      pendingConfirmDay = day;
      document.getElementById("confirm-copy").textContent =
        `Okienko nr ${day} przypada na ${day} grudnia. Otworzyć je już teraz i wylosować puszkę z pozostałych w lodówce?`;
      document.getElementById("chk-confirm-remember").checked = false;
      document.getElementById("confirm-modal").hidden = false;
      return;
    }

    performDoorLottery(day, cellEl);
  }

  function performDoorLottery(day, cellEl) {
    const pool = getRemainingDrinks();
    if (!pool.length) {
      showToast("Wszystkie puszki zostały już wylosowane!");
      return;
    }

    const chosen = pickRandomDrink(pool);
    state.doors[day] = chosen.idx;
    justDrawnDay = day;
    saveState(true);

    playCanOpenSound();
    const targetEl = cellEl || doorsGridEl.querySelector(`[data-day="${day}"]`);
    if (targetEl) {
      targetEl.classList.add("is-open");
      burstFestiveSparks(targetEl);
    }

    setTimeout(() => {
      renderAll();
      openCanSheet(day, true, pool);
      justDrawnDay = null;
    }, 320);
  }

  let shuffleTimer = null;

  function openCanSheet(day, animateRoll = false, rollCandidates = null) {
    clearInterval(shuffleTimer);
    activeSheetDay = day;

    const drinkIdx = state.doors[day];
    if (drinkIdx === undefined) return;
    const finalDrink = DRINKS[drinkIdx];

    const sheet = document.getElementById("can-sheet");
    const dayBadge = document.getElementById("sheet-day-badge");
    const seriesBadge = document.getElementById("sheet-series-badge");
    const canStage = document.getElementById("sheet-can-stage");
    const titleEl = document.getElementById("sheet-drink-title");
    const flavorPill = document.getElementById("sheet-flavor-pill");
    const blurbEl = document.getElementById("sheet-drink-blurb");
    const actionsWrap = document.getElementById("sheet-actions-wrap");
    const swapDrawer = document.getElementById("swap-drawer");

    dayBadge.textContent =
      day === 24 ? "24 Grudnia • Wigilia" : day === 25 ? "25 Grudnia • Finał" : `${day} Grudnia`;
    swapDrawer.hidden = true;
    sheet.hidden = false;

    const paintSheet = (d, rolling) => {
      seriesBadge.textContent = d.series;
      canStage.innerHTML = renderCanSVG(d, "sheet");
      canStage.classList.toggle("is-rolling", rolling);
      titleEl.textContent = rolling ? "Losowanie z lodówki..." : d.name;
      flavorPill.textContent = rolling ? d.shortName : d.flavor;
      blurbEl.textContent = rolling ? "Mieszanie pozostałych puszek..." : d.blurb;
    };

    if (animateRoll && rollCandidates && rollCandidates.length > 1) {
      actionsWrap.style.opacity = "0.4";
      actionsWrap.style.pointerEvents = "none";
      let ticks = 0;
      paintSheet(rollCandidates[0], true);

      shuffleTimer = setInterval(() => {
        ticks++;
        if (ticks >= 7) {
          clearInterval(shuffleTimer);
          paintSheet(finalDrink, false);
          actionsWrap.style.opacity = "1";
          actionsWrap.style.pointerEvents = "auto";
          populateSwapOptions();
        } else {
          const preview = rollCandidates[(ticks + Math.floor(Math.random() * rollCandidates.length)) % rollCandidates.length];
          paintSheet(preview, true);
        }
      }, 90);
    } else {
      actionsWrap.style.opacity = "1";
      actionsWrap.style.pointerEvents = "auto";
      paintSheet(finalDrink, false);
      populateSwapOptions();
    }
  }

  function populateSwapOptions() {
    const swapSelect = document.getElementById("select-manual-swap");
    const rerollBtn = document.getElementById("btn-reroll-door");
    const swapBtn = document.getElementById("btn-apply-swap");
    const remaining = getRemainingDrinks();

    if (!remaining.length) {
      swapSelect.innerHTML = `<option value="">Brak wolnych puszek w lodówce</option>`;
      swapSelect.disabled = true;
      rerollBtn.disabled = true;
      swapBtn.disabled = true;
    } else {
      swapSelect.disabled = false;
      rerollBtn.disabled = false;
      swapBtn.disabled = false;
      swapSelect.innerHTML = remaining
        .map((r) => `<option value="${r.idx}">${r.name}</option>`)
        .join("");
    }
  }

  function closeSheets() {
    clearInterval(shuffleTimer);
    document.getElementById("can-sheet").hidden = true;
    document.getElementById("confirm-modal").hidden = true;
    activeSheetDay = null;
    pendingConfirmDay = null;
  }

  // ==========================================================================
  // WINTER SNOWFALL CANVAS
  // ==========================================================================

  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(38, Math.max(18, Math.floor(width / 24)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2,
        vy: 0.25 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.25,
        alpha: 0.16 + Math.random() * 0.32
      }));
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      if (state.snowOn) {
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx;
          if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width; }
          if (f.x < -4) f.x = width + 4;
          if (f.x > width + 4) f.x = -4;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 243, 230, ${f.alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(tick);
    }
  }

  // ==========================================================================
  // EVENT WIRING
  // ==========================================================================

  function bindEvents() {
    // Bottom Navigation Bar
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.view;
        document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("is-active", b === btn));
        document.getElementById("view-calendar").hidden = target !== "calendar";
        document.getElementById("view-fridge").hidden = target !== "fridge";
        document.getElementById("view-memory").hidden = target !== "memory";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Top Bar toggles
    document.getElementById("btn-toggle-order").addEventListener("click", () => {
      state.boxLayout = !state.boxLayout;
      saveState(true);
      renderAll();
    });

    document.getElementById("btn-toggle-sound").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState(true);
      renderTopBarAndCallout();
      if (state.soundOn) playCanOpenSound();
    });

    document.getElementById("btn-toggle-snow").addEventListener("click", () => {
      state.snowOn = !state.snowOn;
      saveState(true);
      renderTopBarAndCallout();
    });

    // Today's Quick Draw
    document.getElementById("btn-open-today").addEventListener("click", () => {
      const today = getCurrentAdventDay();
      const cell = doorsGridEl.querySelector(`[data-day="${today}"]`);
      if (cell) cell.scrollIntoView({ behavior: "smooth", block: "center" });
      performDoorLottery(today, cell);
    });

    // Sheet controls
    document.getElementById("btn-close-sheet").addEventListener("click", closeSheets);
    document.getElementById("can-sheet").addEventListener("click", (e) => {
      if (e.target.id === "can-sheet") closeSheets();
    });
    document.getElementById("confirm-modal").addEventListener("click", (e) => {
      if (e.target.id === "confirm-modal") closeSheets();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSheets();
    });

    document.getElementById("btn-toggle-swap").addEventListener("click", () => {
      const drawer = document.getElementById("swap-drawer");
      drawer.hidden = !drawer.hidden;
    });

    document.getElementById("btn-reroll-door").addEventListener("click", () => {
      if (activeSheetDay === null) return;
      const remaining = getRemainingDrinks();
      if (!remaining.length) return;
      state.doors[activeSheetDay] = pickRandomDrink(remaining).idx;
      saveState(true);
      playCanOpenSound();
      renderAll();
      openCanSheet(activeSheetDay, true, remaining);
      showToast("Przelosowano puszkę!");
    });

    document.getElementById("btn-apply-swap").addEventListener("click", () => {
      if (activeSheetDay === null) return;
      const newIdx = Number(document.getElementById("select-manual-swap").value);
      if (!Number.isInteger(newIdx) || newIdx < 0 || newIdx >= DRINKS.length) return;
      state.doors[activeSheetDay] = newIdx;
      saveState(true);
      renderAll();
      openCanSheet(activeSheetDay, false);
      showToast(`Zapisano: ${DRINKS[newIdx].shortName}`);
    });

    // Early future door confirmation
    document.getElementById("btn-confirm-cancel").addEventListener("click", closeSheets);
    document.getElementById("btn-confirm-open").addEventListener("click", () => {
      const day = pendingConfirmDay;
      if (document.getElementById("chk-confirm-remember").checked) {
        state.freeOrder = true;
      }
      closeSheets();
      if (day !== null) {
        performDoorLottery(day, doorsGridEl.querySelector(`[data-day="${day}"]`));
      }
    });

    document.getElementById("chk-free-order").addEventListener("change", (e) => {
      state.freeOrder = Boolean(e.target.checked);
      saveState(true);
    });

    // 1-Tap Copy Tab-Separated History for Google Sheets!
    document.getElementById("btn-copy-sheets").addEventListener("click", async () => {
      const lines = Object.entries(state.doors)
        .map(([d, idx]) => ({ day: Number(d), name: DRINKS[idx].name }))
        .sort((a, b) => a.day - b.day)
        .map((row) => `${row.day}\t${row.name}`)
        .join("\n");
      try {
        await navigator.clipboard.writeText(lines);
        showToast("Skopiowano tabelę dni do Google Sheets ✓");
      } catch (_) {
        showToast("Nie udało się skopiować automatycznie");
      }
    });

    // Copy & Apply Backup Code
    document.getElementById("btn-copy-code").addEventListener("click", async () => {
      const code = encodeBackupCode(state);
      try {
        await navigator.clipboard.writeText(code);
        showToast("Skopiowano kod zapisu ✓");
      } catch (_) {
        const inp = document.getElementById("input-restore-code");
        inp.value = code;
        inp.select();
        showToast("Skopiuj kod z pola tekstowego");
      }
    });

    document.getElementById("btn-apply-code").addEventListener("click", () => {
      const inp = document.getElementById("input-restore-code");
      if (!inp.value.trim()) {
        showToast("Wklej najpierw kod MA26-...");
        return;
      }
      try {
        state = decodeBackupCode(inp.value);
        saveState(true);
        renderAll();
        inp.value = "";
        showToast("Przywrócono zapisany stan ✓");
      } catch (_) {
        showToast("Błędny kod zapisu");
      }
    });

    // JSON Export / Import
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `monster-adwent-2026-${Object.keys(state.doors).length}dni.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Pobrano plik kopii (.json)");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = normalizeState(JSON.parse(String(reader.result)));
          saveState(true);
          renderAll();
          showToast("Wczytano plik kopii (.json) ✓");
        } catch (_) {
          showToast("Nieprawidłowy plik .json");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Reset back to Day 12 keeping Days 1..11 intact
    let resetArmed = false;
    const resetBtn = document.getElementById("btn-reset-to-day12");
    resetBtn.addEventListener("click", () => {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = "Dotknij ponownie, aby potwierdzić cofnięcie dni 12–25";
        setTimeout(() => {
          resetArmed = false;
          resetBtn.textContent = "Cofnij do dnia 12 (zachowaj dni 1–11)";
        }, 3500);
        return;
      }
      resetArmed = false;
      resetBtn.textContent = "Cofnij do dnia 12 (zachowaj dni 1–11)";
      const freshDoors = {};
      for (let d = 1; d <= 11; d++) freshDoors[d] = d - 1;
      state.doors = freshDoors;
      saveState(true);
      renderAll();
      showToast("Przywrócono dzień 12 (dni 1–11 zachowane)");
    });

    // Native Android PWA Install Prompt
    let deferredInstallPrompt = null;
    const installBtn = document.getElementById("btn-install-pwa");
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      installBtn.hidden = false;
    });
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    });
  }

  async function hydrateAndBoot() {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    renderAll();
    bindEvents();
    initSnowfall();

    const idbData = await loadFromIDB();
    if (idbData) {
      const idbNorm = normalizeState(idbData);
      if (
        Object.keys(idbNorm.doors).length > Object.keys(state.doors).length ||
        (idbNorm.updatedAt || 0) > (state.updatedAt || 0)
      ) {
        state = idbNorm;
        saveState(false);
        renderAll();
      } else {
        saveToIDB(state);
      }
    } else {
      saveState(false);
    }

    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  hydrateAndBoot();
})();
