/* ============================================================================
 * Garage Empire — Promotional Site Configuration & Bilingual Interactive Logic
 *
 * Quick setup before publishing your Closed Beta links:
 *   1. Paste your Google Play Closed Testing opt-in URL into `playTestingUrl`.
 *   2. Paste your Google Groups tester invite URL into `testerGroupUrl` (optional).
 *   3. Optionally override `repoUrl` or `contactEmail` (on *.github.io, `repoUrl`,
 *      APK release download, and GitHub feedback issues are auto-detected).
 * ============================================================================ */
const BETA_CONFIG = {
  playTestingUrl: "", // e.g. "https://play.google.com/apps/testing/com.garageempire.app"
  testerGroupUrl: "", // e.g. "https://groups.google.com/g/garage-empire-testers"
  repoUrl: "",        // Leave blank on GitHub Pages to auto-detect https://github.com/<owner>/<repo>
  apkReleaseUrl: "",  // Leave blank to auto-link <repoUrl>/releases/tag/latest-apk
  feedbackUrl: "",    // Leave blank to auto-link <repoUrl>/issues/new
  contactEmail: ""    // Optional fallback contact email for tester requests
};

const TRANSLATIONS = {
  en: {
    pageTitle: "Garage Empire — 16-Bit Retro Tech Tycoon (Closed Beta)",
    skipToContent: "Skip to content",
    brandTag: "ANDROID CLOSED BETA",
    navStages: "4 Stages",
    navFeatures: "Features",
    navBeta: "Closed Beta",
    navFaq: "FAQ",
    headerCta: "JOIN BETA",
    heroBadge: "CLOSED BETA • ANDROID",
    heroOfflineBadge: "100% OFFLINE • NO ADS",
    heroTitle: "From a garage corner to a global tech empire in 100 weeks.",
    heroLead:
      "Start with a fold-out trestle next to the lawnmower and a handful of vintage computers. Haggle with buyers, outmanoeuvre rivals, lease a repair workshop, ship boxed software, and expand across 16 cities — completely offline with zero ads.",
    heroPrimaryCta: "JOIN THE CLOSED BETA",
    heroSecondaryCta: "EXPLORE 4 STAGES",
    pillTurns: "100-Week Campaign + Endless",
    pillCities: "16 Cities • 15 Crew • 5 Rivals",
    pillLang: "Full EN & PL Support",
    pillAudio: "Built-In Lo-Fi Soundtrack",
    heroFrameCaption: "GARAGE EMPIRE // 16-BIT EDITION",
    tickerCampaign: "CAMPAIGN",
    tickerThemes: "RETRO THEMES",
    tickerAds: "ADS / TRACKERS",
    stagesEyebrow: "EMPIRE PROGRESSION",
    stagesTitle: "Grow across four distinct business stages",
    stagesDesc:
      "Tap any stage below to preview how your premises, crew, rivals, and daily operations evolve from a damp Saturday market stall to a worldwide technology headquarters.",
    stage1Short: "Market Stall",
    stage1Meta: "Wks 1–25",
    stage2Short: "Repair Shop",
    stage2Meta: "Wks 26–50",
    stage3Short: "Software Studio",
    stage3Meta: "Wks 51–75",
    stage4Short: "Tech Company HQ",
    stage4Meta: "Wks 76–100+",
    ledgerScale: "PREMISES",
    ledgerRegion: "TERRITORY",
    ledgerFocus: "CORE LOOP",
    stageSpritesHeading: "FEATURED IN THIS STAGE",
    featuresEyebrow: "DEEP RETRO STRATEGY",
    featuresTitle: "Built to respect your time — and reward clever deals",
    feat1Title: "16 Cities Across 3 Regions",
    feat1Body:
      "Ride the rails across Britain (Edinburgh, Manchester, London), ship across Europe (Warsaw, Berlin, Amsterdam), and expand to global tech hubs like Tokyo and Shenzhen.",
    feat2Title: "15 Crew Specialists & 5 Rivals",
    feat2Body:
      "Hire technicians, developers, and regional directors while juggling loyalty, truces, price wars, sabotage, and corporate buyouts against five rival traders.",
    feat3Title: "Weekly Byte & Tough Dilemmas",
    feat3Body:
      "Every turn delivers a fresh issue of The Weekly Byte with market trends, rumors, profit breakdowns, and moral choices between honest trading and risky shortcuts.",
    feat4Title: "Legacy Unlocks & Premises Skins",
    feat4Body:
      "Every finished run — win or bust — unlocks permanent Legacy perks for future runs, including Ironman mode, Honest Trader, and Neon Stall / Arcade Workshop visual skins.",
    feat5Title: "4 Retro Themes & Weekly Auto-Save",
    feat5Body:
      "Switch live between Cosy Night, Midnight Megabyte, Saturday Market, and Phosphor 1982. Auto-saves every week onto a dedicated slot alongside three manual save slots.",
    feat6Title: "100% Offline, Zero Ads",
    feat6Body:
      "No internet permission, no accounts, no timers, and no pay-to-win mechanics. Just one optional cosmetic Supporter badge on the ending screen if you enjoyed the run.",
    betaEyebrow: "CLOSED BETA TESTERS WANTED",
    betaTitle: "Join the Garage Empire Android Closed Beta",
    betaDesc:
      "We are running a closed test ahead of the full Google Play release. Follow the three steps below to get access, play on your Android phone or tablet, and help shape balance and polish.",
    step1Title: "Join the Tester List",
    step1Body:
      "Google Play Closed Testing requires your Google account email to be on the tester list (or in the tester group). Tap below to open the invite or copy a ready-to-send tester request.",
    step1GroupBtn: "JOIN TESTER GROUP",
    step1EmailBtn: "EMAIL BETA REQUEST",
    step1SendTo: "Send to:",
    step1EmailSubject: "Garage Empire Closed Beta Access",
    step1CopyBtn: "COPY BETA REQUEST",
    step2Title: "Install on Android",
    step2Body:
      "Once your Google account is on the tester list, open the Google Play opt-in link on your Android device (Android 7.0+) and install directly from the Play Store.",
    step2InviteNote: "Google Play download link arrives as soon as you join Step 1.",
    step2PlayBtn: "OPEN GOOGLE PLAY BETA",
    step2ApkBtn: "DOWNLOAD BETA APK",
    step3Title: "Play & Share Feedback",
    step3Body:
      "Play a run (or test all 4 stages) and let us know what felt great or rough. Every note on economy pacing, Heat difficulty, small-screen ergonomics, or EN/PL wording directly improves v1.0.",
    check1: "Early-game cash, Reputation & Heat balance",
    check2: "Phone, foldable & tablet layout comfort",
    check3: "English & Polish translation polish",
    step3FeedbackBtn: "SEND BETA FEEDBACK",
    betaSpecBadge: "SPECS",
    betaSpecText:
      "Android 7.0+ (API 24+) • Portrait, Landscape, Foldable & Tablet support • ~35 MB install • Works 100% offline.",
    faqEyebrow: "QUESTIONS",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Does Garage Empire really work 100% offline with no ads?",
    faq1A:
      "Yes. The app does not request internet permission, displays zero ads, includes no analytics or trackers, and requires no account. All saves stay locally on your device.",
    faq2Q: "Is there any monetization or pay-to-win?",
    faq2A:
      "Never pay-to-win. The entire 100-week campaign, Endless Mode, all 4 themes, and all Legacy unlocks are completely included. On the run-ending screen, Google Play builds offer one optional cosmetic \"Support the game\" badge via Google Play Billing.",
    faq3Q: "How does saving work during the beta?",
    faq3A:
      "Garage Empire automatically saves at the end of every week into a dedicated AUTO-SAVE slot (so you can always reload your latest week) plus gives you three manual save slots and standard Android Backup support.",
    faq4Q: "What languages and screen sizes are supported?",
    faq4A:
      "Both English and Polish are built in and can be switched live inside Settings. The UI adapts automatically for compact phones, wide landscape screens, foldables, and tablets.",
    footerTag: "Offline 16-bit retro tech tycoon for Android.",
    footerPrivacy: "Privacy Policy",
    footerGithub: "GitHub",
    footerFonts:
      "Typography: Press Start 2P & VT323 (SIL Open Font License 1.1). All game art © Garage Empire.",
    toastCopied: "Beta request message copied! Send it with your Google Play email.",
    toastRepoHint: "Publish this repo to GitHub Pages (or set repoUrl in docs/app.js) to activate direct links.",
    inviteTemplate:
      "Hi! I would love to join the Garage Empire Android Closed Beta. My Google Play email is: [your-email@gmail.com]. Device: [phone/tablet model]."
  },
  pl: {
    pageTitle: "Garage Empire — 16-bitowa gra ekonomiczna retro (Zamknięta Beta)",
    skipToContent: "Przejdź do treści",
    brandTag: "ZAMKNIĘTA BETA ANDROID",
    navStages: "4 Etapy",
    navFeatures: "Funkcje",
    navBeta: "Zamknięta Beta",
    navFaq: "FAQ",
    headerCta: "DOŁĄCZ DO BETY",
    heroBadge: "ZAMKNIĘTA BETA • ANDROID",
    heroOfflineBadge: "100% OFFLINE • ZERO REKLAM",
    heroTitle: "Od kąta w garażu do globalnego imperium tech w 100 tygodni.",
    heroLead:
      "Zacznij od składanego stolika obok kosiarki i garści starych komputerów. Negocjuj z klientami, przechytrz konkurencję, otwórz warsztat naprawczy, wydawaj oprogramowanie i podbij 16 miast — w pełni offline i bez żadnych reklam.",
    heroPrimaryCta: "DOŁĄCZ DO ZAMKNIĘTEJ BETY",
    heroSecondaryCta: "ZOBACZ 4 ETAPY",
    pillTurns: "Kampania 100 tygodni + Tryb Bez Końca",
    pillCities: "16 miast • 15 osób ekipy • 5 rywali",
    pillLang: "Pełny język PL i EN",
    pillAudio: "Wbudowana muzyka lo-fi",
    heroFrameCaption: "GARAGE EMPIRE // EDYCJA 16-BIT",
    tickerCampaign: "KAMPANIA",
    tickerThemes: "MOTYWY RETRO",
    tickerAds: "REKLAM I ŚLEDZENIA",
    stagesEyebrow: "ROZWÓJ IMPERIUM",
    stagesTitle: "Rozwijaj firmę przez cztery etapy",
    stagesDesc:
      "Kliknij dowolny etap poniżej, aby zobaczyć, jak zmienia się Twój lokal, zespół, rywale i codzienna rozgrywka — od sobotniego stoiska na targu po międzynarodową siedzibę tech.",
    stage1Short: "Stoisko targowe",
    stage1Meta: "Tyg. 1–25",
    stage2Short: "Warsztat naprawczy",
    stage2Meta: "Tyg. 26–50",
    stage3Short: "Studio softu",
    stage3Meta: "Tyg. 51–75",
    stage4Short: "Siedziba Tech HQ",
    stage4Meta: "Tyg. 76–100+",
    ledgerScale: "LOKAL",
    ledgerRegion: "OBSZAR",
    ledgerFocus: "GŁÓWNA PĘTLA",
    stageSpritesHeading: "KLUCZOWE ELEMENTY TEGO ETAPU",
    featuresEyebrow: "GŁĘBOKA STRATEGIA RETRO",
    featuresTitle: "Gra szanująca Twój czas — i nagradzająca sprytne ruchy",
    feat1Title: "16 miast w 3 regionach",
    feat1Body:
      "Podróżuj koleją po Wielkiej Brytanii (Edynburg, Manchester, Londyn), wysyłaj towar po Europie (Warszawa, Berlin, Amsterdam) i wejdź do światowych centrów jak Tokio i Shenzhen.",
    feat2Title: "15 specjalistów i 5 rywali",
    feat2Body:
      "Zatrudniaj serwisantów, programistów i dyrektorów regionalnych, dbając o lojalność, rozejmy, wojny cenowe, sabotaż oraz przejęcia konkurencji.",
    feat3Title: "Tygodnik Byte i trudne wybory",
    feat3Body:
      "Każda tura przynosi nowy numer gazetki z cenami, plotkami, rozliczeniem zysków oraz dylematami między uczciwym handlem a ryzykownymi skrótami.",
    feat4Title: "Nagrody Legacy i skórki lokalu",
    feat4Body:
      "Każda ukończona rozgrywka — wygrana lub bankructwo — odblokowuje stałe bonusy na kolejne gry, w tym tryb Ironman, Uczciwy Handel oraz skórki Neonowe Stoisko i Warsztat Arcade.",
    feat5Title: "4 motywy retro i tygodniowy auto-zapis",
    feat5Body:
      "Przełączaj w locie między Cosy Night, Midnight Megabyte, Saturday Market i Phosphor 1982. Gra automatycznie zapisuje co tydzień w dedykowanym slocie oraz daje 3 ręczne sloty.",
    feat6Title: "100% offline, zero reklam",
    feat6Body:
      "Bez uprawnień internetu, bez konta, bez liczników energii i bez pay-to-win. Tylko jedna opcjonalna, symboliczna odznaka Wspierającego na ekranie zakończenia.",
    betaEyebrow: "SZUKAMY TESTERÓW ZAMKNIĘTEJ BETY",
    betaTitle: "Dołącz do zamkniętej bety Garage Empire na Androida",
    betaDesc:
      "Prowadzimy zamknięte testy przed pełną premierą w Google Play. Wykonaj trzy poniższe kroki, aby uzyskać dostęp, zagrać na telefonie lub tablecie z Androidem i pomóc dopracować grę.",
    step1Title: "Zapisz się na listę testerów",
    step1Body:
      "Zamknięte testy w Google Play wymagają dodania Twojego adresu e-mail Google (lub dołączenia do grupy testerów). Kliknij poniżej, aby przejść do grupy lub skopiować gotową wiadomość.",
    step1GroupBtn: "DOŁĄCZ DO GRUPY TESTERÓW",
    step1EmailBtn: "WYŚLIJ E-MAIL O DOSTĘP",
    step1SendTo: "Wyślij na:",
    step1EmailSubject: "Dostęp do zamkniętej bety Garage Empire",
    step1CopyBtn: "SKOPIUJ PROŚBĘ O DOSTĘP",
    step2Title: "Zainstaluj na Androidzie",
    step2Body:
      "Gdy Twoje konto Google znajdzie się na liście testerów, otwórz link zaproszenia Google Play na telefonie z Androidem 7.0+ i zainstaluj grę prosto ze Sklepu Play.",
    step2InviteNote: "Link do pobrania w Google Play otrzymasz zaraz po Kroku 1.",
    step2PlayBtn: "OTWÓRZ BETĘ W GOOGLE PLAY",
    step2ApkBtn: "POBIERZ PLIK APK",
    step3Title: "Zagraj i podziel się opinią",
    step3Body:
      "Rozegraj partię (albo przetestuj wszystkie 4 etapy) i daj znać, co działa świetnie, a co wymaga poprawy. Każda uwaga o balansie, Przypale, interfejsie i tłumaczeniu PL trafia prosto do v1.0.",
    check1: "Balans gotówki, Reputacji i Przypału na starcie",
    check2: "Wygoda na małych telefonach, składakach i tabletach",
    check3: "Szlify polskiego i angielskiego tłumaczenia",
    step3FeedbackBtn: "WYŚLIJ OPINIĘ Z BETY",
    betaSpecBadge: "WYMAGANIA",
    betaSpecText:
      "Android 7.0+ (API 24+) • Pion, poziom, ekrany składane i tablety • ok. 35 MB • Działa w 100% offline.",
    faqEyebrow: "PYTANIA",
    faqTitle: "Najczęściej zadawane pytania",
    faq1Q: "Czy Garage Empire naprawdę działa w 100% offline i bez reklam?",
    faq1A:
      "Tak. Aplikacja nie wymaga dostępu do internetu, nie wyświetla żadnych reklam, nie zawiera narzędzi śledzących i nie wymaga logowania. Wszystkie zapisy zostają lokalnie na urządzeniu.",
    faq2Q: "Czy w grze są mikropłatności lub pay-to-win?",
    faq2A:
      "Nigdy pay-to-win. Cała 100-tygodniowa kampania, Tryb Bez Końca, wszystkie 4 motywy i nagrody Legacy są w pełni dostępne. Na ekranie zakończenia w wersji Google Play dostępna jest tylko jedna opcjonalna odznaka „Wesprzyj grę”.",
    faq3Q: "Jak działają zapisy gry podczas testów?",
    faq3A:
      "Garage Empire automatycznie zapisuje postęp pod koniec każdego tygodnia w dedykowanym slocie AUTO-ZAPIS (z możliwością wczytania w każdej chwili), a dodatkowo oferuje trzy ręczne sloty zapisu i kopię zapasową Androida.",
    faq4Q: "Jakie języki i rozmiary ekranów są obsługiwane?",
    faq4A:
      "Gra ma wbudowane pełne polskie i angielskie tłumaczenie przełączane w Ustawieniach. Interfejs automatycznie dostosowuje się do kompaktowych telefonów, trybu poziomego, ekranów składanych i tabletów.",
    footerTag: "16-bitowa gra ekonomiczna retro offline na Androida.",
    footerPrivacy: "Polityka prywatności",
    footerGithub: "GitHub",
    footerFonts:
      "Czcionki: Press Start 2P i VT323 (licencja SIL Open Font 1.1). Grafika gry © Garage Empire.",
    toastCopied: "Skopiowano treść zgłoszenia! Wyślij ją ze swoim adresem e-mail Google Play.",
    toastRepoHint: "Opublikuj repozytorium na GitHub Pages (lub ustaw repoUrl w docs/app.js), aby uaktywnić linki.",
    inviteTemplate:
      "Cześć! Chcę dołączyć do zamkniętej bety Garage Empire na Androida. Mój e-mail Google Play: [twoj-email@gmail.com]. Urządzenie: [model telefonu/tabletu]."
  }
};

const STAGES = {
  1: {
    backdrop: "assets/stage1_stall.webp",
    sprites: [
      { src: "assets/sprites/icon_stall.webp", label: { en: "Market Stall", pl: "Stoisko" } },
      { src: "assets/sprites/client_student.webp", label: { en: "Regulars", pl: "Klienci" } },
      { src: "assets/sprites/icon_fine.webp", label: { en: "Vintage Gear", pl: "Sprzęt retro" } },
      { src: "assets/sprites/rival_brig.webp", label: { en: "Local Rivals", pl: "Lokalni rywale" } }
    ],
    en: {
      eraPill: "STAGE 1 OF 4",
      weeks: "WEEKS 1–25",
      artBadge: "STAGE 1 // MARKET STALL",
      artAlt: "Stage 1 pixel art market stall scene",
      premises: "Garage Corner",
      region: "6 UK Cities",
      focus: "Hardware Arbitrage",
      title: "Market Stall & Garage Corner",
      summary:
        "Start beside the lawnmower with a flaky extension lead and vintage computers. Source Fine, Common, and Dodgy stock, read local rumours, and build your first £10,000 without drawing Trading Standards heat.",
      bullets: [
        "Serve picky customers across town districts — play fair for Reputation or swap knock-offs at your own risk.",
        "Track city-to-city price swings by rail and stretch your carry bag with early gear upgrades.",
        "Unlock cosmetic Neon Stall lighting via Legacy rewards on future runs."
      ]
    },
    pl: {
      eraPill: "ETAP 1 Z 4",
      weeks: "TYGODNIE 1–25",
      artBadge: "ETAP 1 // STOISKO TARGOWE",
      artAlt: "Pikselowa scena stoiska targowego z Etapu 1",
      premises: "Kąt w garażu",
      region: "6 miast w UK",
      focus: "Handel sprzętem",
      title: "Stoisko targowe i kąt w garażu",
      summary:
        "Zacznij obok kosiarki z kapryśnym przedłużaczem i pierwszymi komputerami retro. Kupuj sprzęt różnej klasy, czytaj lokalne plotki i zbuduj kapitał, nie ściągając na siebie kontroli.",
      bullets: [
        "Obsługuj klientów w dzielnicach miasta — buduj uczciwą Reputację albo ryzykuj sprzedaż podróbek.",
        "Poluj na różnice cen między miastami i powiększaj torbę pierwszym wyposażeniem.",
        "Odblokuj kosmetyczne Neonowe Stoisko w nagrodach Dziedzictwa na kolejne rozgrywki."
      ]
    }
  },
  2: {
    backdrop: "assets/stage2_workshop.webp",
    sprites: [
      { src: "assets/sprites/icon_bench_laptop_active.webp", label: { en: "Repair Bench", pl: "Warsztat" } },
      { src: "assets/sprites/crew_sam.webp", label: { en: "Technicians", pl: "Serwisanci" } },
      { src: "assets/sprites/item_solder_station.webp", label: { en: "Solder Gear", pl: "Lutownica" } },
      { src: "assets/sprites/rival_chem.webp", label: { en: "Rival Shops", pl: "Konkurencja" } }
    ],
    en: {
      eraPill: "STAGE 2 OF 4",
      weeks: "WEEKS 26–50",
      artBadge: "STAGE 2 // REPAIR SHOP",
      artAlt: "Stage 2 pixel art repair workshop scene",
      premises: "High Street Shop",
      region: "UK + Early Exports",
      focus: "Repairs & Custom PCs",
      title: "Repair Shop & Custom PC Bench",
      summary:
        "Lease a real workshop with soldering irons and diagnostic rigs. Take on high-margin machine repairs, assemble custom gaming PCs, and hire your first specialist crew.",
      bullets: [
        "Balance proper repairs against rush jobs — cutting corners boosts quick profit but risks Heat and comebacks.",
        "Build bespoke Budget, Pro, and Enthusiast rigs when component prices dip.",
        "Open your first freight routes and recruit technicians who automate weekly bench capacity."
      ]
    },
    pl: {
      eraPill: "ETAP 2 Z 4",
      weeks: "TYGODNIE 26–50",
      artBadge: "ETAP 2 // WARSZTAT NAPRAWCZY",
      artAlt: "Pikselowa scena warsztatu naprawczego z Etapu 2",
      premises: "Lokal serwisowy",
      region: "UK + Pierwszy eksport",
      focus: "Naprawy i składanie PC",
      title: "Warsztat naprawczy i składanie komputerów",
      summary:
        "Wynajmij prawdziwy warsztat ze stacją lutowniczą i sprzętem diagnostycznym. Przyjmuj dochodowe zlecenia napraw, składaj komputery na zamówienie i zatrudnij pierwszą ekipę.",
      bullets: [
        "Decyduj między solidną naprawą a pośpiechem — droga na skróty daje szybki zysk, ale podnosi Przypał.",
        "Składaj zestawy Budżetowe, Pro i Entuzjastyczne, gdy ceny podzespołów spadają.",
        "Uruchom pierwsze trasy towarowe i zrekrutuj serwisantów zwiększających przepustowość."
      ]
    }
  },
  3: {
    backdrop: "assets/stage3_studio.webp",
    sprites: [
      { src: "assets/sprites/icon_studio_desk_active.webp", label: { en: "Dev Desks", pl: "Biurka Dev" } },
      { src: "assets/sprites/crew_ada.webp", label: { en: "Lead Devs", pl: "Programiści" } },
      { src: "assets/sprites/item_server_rack.webp", label: { en: "Server Rack", pl: "Serwerownia" } },
      { src: "assets/sprites/rival_acct.webp", label: { en: "Patent Sharks", pl: "Rywale patentowi" } }
    ],
    en: {
      eraPill: "STAGE 3 OF 4",
      weeks: "WEEKS 51–75",
      artBadge: "STAGE 3 // SOFTWARE STUDIO",
      artAlt: "Stage 3 pixel art software studio loft scene",
      premises: "Studio Loft",
      region: "UK + 6 European Hubs",
      focus: "Boxed Software & Contracts",
      title: "Software Studio & European Expansion",
      summary:
        "Move upstairs into a buzzing software loft. Ship boxed utilities and games, win school and enterprise IT contracts, and expand across Dublin, Warsaw, Berlin, Paris, Amsterdam, and Prague.",
      bullets: [
        "Develop flagship software releases across multi-week sprints while managing quality and hype.",
        "Negotiate institutional IT contracts and defend your IP against aggressive patent disputes.",
        "Acquire side businesses and build a reliable freight fleet across continental Europe."
      ]
    },
    pl: {
      eraPill: "ETAP 3 Z 4",
      weeks: "TYGODNIE 51–75",
      artBadge: "ETAP 3 // STUDIO OPROGRAMOWANIA",
      artAlt: "Pikselowa scena studia oprogramowania z Etapu 3",
      premises: "Loft deweloperski",
      region: "UK + 6 miast Europy",
      focus: "Oprogramowanie i kontrakty",
      title: "Studio oprogramowania i ekspansja w Europie",
      summary:
        "Przenieś firmę do tętniącego życiem loftu. Wydawaj pudełkowe programy i gry, zdobywaj kontrakty IT dla szkół oraz rozwijaj handel w Warszawie, Berlinie, Dublinie, Paryżu, Amsterdamie i Pradze.",
      bullets: [
        "Twórz autorskie premiery oprogramowania w wielotygodniowych sprintach, dbając o jakość i rozgłos.",
        "Negocjuj duże kontrakty instytucjonalne i broń się przed sporami patentowymi rywali.",
        "Kupuj spółki poboczne i rozbudowuj flotę eksportową na rynek europejski."
      ]
    }
  },
  4: {
    backdrop: "assets/stage4_hq.webp",
    sprites: [
      { src: "assets/sprites/icon_office.webp", label: { en: "Global HQ", pl: "Siedziba HQ" } },
      { src: "assets/sprites/crew_manager.webp", label: { en: "Directors", pl: "Dyrektorzy" } },
      { src: "assets/sprites/item_private_jet.webp", label: { en: "Executive Gear", pl: "Prestiż" } },
      { src: "assets/sprites/rival_giant.webp", label: { en: "Mega Rivals", pl: "Giganci tech" } }
    ],
    en: {
      eraPill: "STAGE 4 OF 4",
      weeks: "WEEKS 76–100+",
      artBadge: "STAGE 4 // TECH COMPANY HQ",
      artAlt: "Stage 4 pixel art global tech company headquarters scene",
      premises: "Global Tech HQ",
      region: "All 16 Global Cities",
      focus: "Branches & Takeovers",
      title: "Global Tech Company HQ",
      summary:
        "Command a glass-and-steel headquarters spanning Shenzhen, Bangalore, San Francisco, and Tokyo. Appoint regional directors, fend off hostile takeovers, and claim one of eight campaign endings.",
      bullets: [
        "Open international branches and tune regional manager policies between Growth, Balanced, and Safe.",
        "Outbid mega-rivals, buy out competitors, or cash out on a landmark acquisition offer.",
        "Finish the 100-week campaign for a Legacy reward — then keep building in Endless Mode."
      ]
    },
    pl: {
      eraPill: "ETAP 4 Z 4",
      weeks: "TYGODNIE 76–100+",
      artBadge: "ETAP 4 // SIEDZIBA TECH HQ",
      artAlt: "Pikselowa scena globalnej siedziby firmy z Etapu 4",
      premises: "Globalna siedziba",
      region: "Wszystkie 16 miast",
      focus: "Oddziały i przejęcia",
      title: "Globalna siedziba firmy technologicznej",
      summary:
        "Zarządzaj nowoczesną centralą z oddziałami w Shenzhen, Bengaluru, San Francisco i Tokio. Mianuj dyrektorów regionalnych, odpieraj wrogie przejęcia i zdobądź jedno z ośmiu zakończeń.",
      bullets: [
        "Otwieraj zagraniczne oddziały i ustawiaj politykę menedżerów między wzrostem a bezpieczeństwem.",
        "Przelicytuj gigantów rynku, wykup konkurencję albo przyjmij historyczną ofertę przejęcia.",
        "Ukończ 100-tygodniową kampanię po nagrodę Legacy — i graj dalej w Trybie Bez Końca."
      ]
    }
  }
};

const STORAGE_LANG_KEY = "garage_empire_promo_lang";
let currentLang = "en";
let activeStage = 1;
let toastTimer = null;

function resolveRepoUrls() {
  const repoUrl = (BETA_CONFIG.repoUrl || "").replace(/\/+$/, "");
  const email = (BETA_CONFIG.contactEmail || "").trim();

  const apkReleaseUrl =
    (BETA_CONFIG.apkReleaseUrl || "").trim() ||
    (repoUrl ? `${repoUrl}/releases/tag/latest-apk` : "");
  const feedbackUrl =
    (BETA_CONFIG.feedbackUrl || "").trim() ||
    (repoUrl
      ? `${repoUrl}/issues/new?title=${encodeURIComponent("[Beta Feedback] Garage Empire")}`
      : email
        ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Garage Empire Beta Feedback")}`
        : "");

  return {
    repoUrl,
    apkReleaseUrl,
    feedbackUrl,
    playTestingUrl: (BETA_CONFIG.playTestingUrl || "").trim(),
    testerGroupUrl: (BETA_CONFIG.testerGroupUrl || "").trim()
  };
}

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = (params.get("lang") || "").toLowerCase();
  if (queryLang === "pl" || queryLang === "en") return queryLang;

  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "pl" || saved === "en") return saved;
  } catch (_) {
    // Ignore storage access errors in private browsing
  }

  const navLang = (navigator.language || "").toLowerCase();
  return navLang.startsWith("pl") ? "pl" : "en";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    } catch (err) {
      reject(err);
    }
  });
}

function applyTranslations() {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang-btn");
    btn.setAttribute("aria-pressed", btnLang === currentLang ? "true" : "false");
  });

  renderStage(activeStage, false);
  updateEmailLinks();
}

function updateEmailLinks() {
  const email = (BETA_CONFIG.contactEmail || "").trim();
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const emailBtn = document.getElementById("btn-email-invite");
  const emailLine = document.getElementById("beta-contact-email-line");
  if (!email) return;

  if (emailBtn) {
    emailBtn.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(dict.step1EmailSubject)}&body=${encodeURIComponent(dict.inviteTemplate)}`;
    emailBtn.hidden = false;
  }
  if (emailLine) {
    emailLine.textContent = `${dict.step1SendTo} ${email}`;
    emailLine.hidden = false;
  }
}

function renderStage(stageNum, animate) {
  activeStage = stageNum;
  const stage = STAGES[stageNum] || STAGES[1];
  const copy = stage[currentLang] || stage.en;

  document.querySelectorAll(".stage-tile").forEach((tab) => {
    const isSelected = Number(tab.getAttribute("data-stage")) === stageNum;
    tab.setAttribute("aria-selected", isSelected ? "true" : "false");
    tab.tabIndex = isSelected ? 0 : -1;
  });

  const panel = document.getElementById("stage-panel");
  if (panel) {
    panel.setAttribute("aria-labelledby", `stage-tab-${stageNum}`);
  }

  const backdrop = document.getElementById("stage-backdrop");
  if (backdrop) {
    if (animate && backdrop.getAttribute("src") !== stage.backdrop) {
      backdrop.classList.add("is-swapping");
      setTimeout(() => {
        backdrop.src = stage.backdrop;
        backdrop.alt = copy.artAlt;
        backdrop.classList.remove("is-swapping");
      }, 90);
    } else {
      backdrop.src = stage.backdrop;
      backdrop.alt = copy.artAlt;
    }
  }

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  setText("stage-art-badge", copy.artBadge);
  setText("stage-premises", copy.premises);
  setText("stage-region", copy.region);
  setText("stage-focus", copy.focus);
  setText("stage-era-pill", copy.eraPill);
  setText("stage-weeks-pill", copy.weeks);
  setText("stage-title", copy.title);
  setText("stage-summary", copy.summary);

  const bulletsEl = document.getElementById("stage-bullets");
  if (bulletsEl) {
    bulletsEl.innerHTML = "";
    copy.bullets.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      bulletsEl.appendChild(li);
    });
  }

  const spritesEl = document.getElementById("stage-sprites");
  if (spritesEl) {
    spritesEl.innerHTML = "";
    stage.sprites.forEach((sprite) => {
      const chip = document.createElement("div");
      chip.className = "sprite-chip";

      const img = document.createElement("img");
      img.className = "pixel-art";
      img.src = sprite.src;
      img.alt = "";
      img.width = 44;
      img.height = 44;

      const label = document.createElement("span");
      label.textContent = sprite.label[currentLang] || sprite.label.en;

      chip.appendChild(img);
      chip.appendChild(label);
      spritesEl.appendChild(chip);
    });
  }
}

function wireBetaLinks() {
  const urls = resolveRepoUrls();

  const wireVisibleIfSet = (id, href) => {
    const el = document.getElementById(id);
    if (!el) return false;
    if (href) {
      el.href = href;
      el.hidden = false;
      return true;
    }
    el.hidden = true;
    return false;
  };

  wireVisibleIfSet("btn-join-group", urls.testerGroupUrl);
  const hasPlay = wireVisibleIfSet("btn-play-optin", urls.playTestingUrl);
  const hasApk = wireVisibleIfSet("btn-apk-release", urls.apkReleaseUrl);
  wireVisibleIfSet("btn-feedback", urls.feedbackUrl);
  wireVisibleIfSet("footer-repo-link", urls.repoUrl);

  const step2Note = document.getElementById("step2-play-note");
  if (step2Note) {
    step2Note.hidden = hasPlay || hasApk;
  }

  const copyBtn = document.getElementById("btn-copy-invite");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      copyText(dict.inviteTemplate)
        .then(() => showToast(dict.toastCopied))
        .catch(() => showToast(dict.inviteTemplate));
    });
  }
}

function setLanguage(lang) {
  if (lang !== "en" && lang !== "pl") return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch (_) {
    // Ignore storage errors
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  } catch (_) {
    // Ignore history errors on file://
  }
  applyTranslations();
}

function preloadStageAssets() {
  Object.values(STAGES).forEach((stage) => {
    const img = new Image();
    img.src = stage.backdrop;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  currentLang = detectInitialLang();
  applyTranslations();
  wireBetaLinks();
  preloadStageAssets();

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      if (lang) setLanguage(lang);
    });
  });

  const stageTabs = Array.from(document.querySelectorAll(".stage-tile"));
  stageTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      const stageNum = Number(tab.getAttribute("data-stage"));
      if (stageNum) renderStage(stageNum, true);
    });

    tab.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (index + 1) % stageTabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (index - 1 + stageTabs.length) % stageTabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = stageTabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        const target = stageTabs[nextIdx];
        target.focus();
        const stageNum = Number(target.getAttribute("data-stage"));
        if (stageNum) renderStage(stageNum, true);
      }
    });
  });
});
