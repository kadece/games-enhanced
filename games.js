const games = [
  {
    "name": "Street Rod 64",
    "original": "Street Rod • SE • Street Rod 2",
    "year": 1989,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#ffa080",
    "url": "https://kadece.github.io/StreetRod64/",
    "plUrl": "https://kadece.github.io/StreetRod64/index-pl.html",
    "en": "Tune a hot rod and race for pink slips. One launcher runs all three DOS games with original graphics modes and AdLib sound in the sequel.",
    "pl": "Tuninguj auta i ścigaj się o samochody rywali. Jeden program uruchamia trzy gry z DOS-a w oryginalnych trybach graficznych, a w drugiej części z muzyką AdLib."
  },
  {
    "name": "Polanie 64",
    "original": "Polanie",
    "year": 1996,
    "genre": "strategy",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "castle",
    "color": "#b8da89",
    "url": "https://kadece.github.io/Polanie-Win64/",
    "plUrl": "https://kadece.github.io/Polanie-Win64/index-pl.html",
    "en": "Command a village in widescreen with control groups and attack-move. Switch to the 1996 preset for the original controls and layout.",
    "pl": "Dowódź osadą na szerokim ekranie, grupuj jednostki i atakuj w marszu. Tryb z 1996 roku przywraca oryginalne sterowanie i układ ekranu."
  },
  {
    "name": "Civ64",
    "original": "Sid Meier’s Civilization for Windows",
    "year": 1992,
    "genre": "strategy",
    "platforms": [
      "Windows",
      "macOS"
    ],
    "art": "globe",
    "color": "#91d5f8",
    "url": "https://github.com/Buyukcaglar/Civ64",
    "en": "Take a civilization from its first settlement to the space age. Swap between Windows and DOS graphics without leaving your turn.",
    "pl": "Poprowadź cywilizację od pierwszej osady do ery kosmicznej. Zmieniaj grafikę między wersją Windows i DOS w trakcie tury."
  },
  {
    "name": "Rails",
    "original": "Railroad Tycoon",
    "year": 1990,
    "genre": "management",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "train",
    "color": "#f6cb68",
    "url": "https://github.com/bluddy/rails",
    "discussion": "https://www.reddit.com/r/GamesEnhanced/comments/1yuzlck/open_railroad_tycoon/",
    "alias": "Open Railroad Tycoon",
    "en": "Lay track, plan routes and outmaneuver rival rail barons in this OCaml remake of Railroad Tycoon.",
    "pl": "Kładź tory, planuj trasy i przechytrz kolejowych potentatów w nowej wersji Railroad Tycoon napisanej w języku OCaml."
  },
  {
    "name": "Knights of the Sky Enhanced",
    "original": "Knights of the Sky",
    "year": 1990,
    "genre": "flight",
    "platforms": [
      "Windows"
    ],
    "art": "plane",
    "color": "#a3c4ff",
    "url": "https://github.com/Zwarteziel/KnightsoftheSky.Enhanced",
    "en": "Fly over the Western Front with a higher-resolution 3D view and modern controller support. Bring your original DOS game files.",
    "pl": "Lataj nad frontem zachodnim z widokiem 3D w wyższej rozdzielczości i obsługą współczesnych kontrolerów. Potrzebujesz plików gry z DOS-a."
  },
  {
    "name": "Nelumbo",
    "original": "Lotus trilogy",
    "year": 1990,
    "genre": "racing",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "sport",
    "color": "#eeb6ec",
    "url": "https://almost-there-games.itch.io/nelumbo",
    "en": "Race through all three Amiga Lotus campaigns with ultrawide support, longer sightlines and a choice of three renderers.",
    "pl": "Przejedź trzy kampanie serii Lotus z Amigi. Gra obsługuje ultraszerokie ekrany, zwiększa zasięg widzenia i oferuje trzy tryby grafiki."
  },
  {
    "name": "OpenTTD",
    "original": "Transport Tycoon Deluxe",
    "year": 1995,
    "genre": "management",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "ship",
    "color": "#77d6bf",
    "url": "https://www.openttd.org/",
    "en": "Connect towns by road, rail, sea and air. Build a transport network with friends and expand it with community add-ons.",
    "pl": "Połącz miasta drogami, koleją, szlakami morskimi i lotniczymi. Buduj sieć ze znajomymi i rozbudowuj ją dodatkami społeczności."
  },
  {
    "name": "OpenRA",
    "original": "Red Alert • Tiberian Dawn • Dune 2000",
    "year": 1995,
    "genre": "strategy",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "tank",
    "color": "#edab94",
    "url": "https://www.openra.net/",
    "en": "Revisit three Westwood strategy games in a shared engine with modern controls, multiplayer and replays.",
    "pl": "Wróć do trzech strategii studia Westwood na wspólnym silniku ze współczesnym sterowaniem, trybem sieciowym i powtórkami."
  },
  {
    "name": "OpenPrivateer",
    "original": "Wing Commander: Privateer",
    "year": 1993,
    "genre": "space",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "rocket",
    "color": "#91d5f8",
    "url": "https://openprivateer.org/",
    "source": "reddit",
    "en": "Trade cargo, hunt bounties or turn pirate in the Gemini Sector with a new SDL3 engine.",
    "pl": "Handluj, ścigaj przestępców lub zostań piratem w sektorze Gemini na nowym silniku SDL3."
  },
  {
    "name": "SEAL Team Source Port",
    "original": "SEAL Team",
    "year": 1993,
    "genre": "tactics",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "tank",
    "color": "#b8da89",
    "url": "https://github.com/PlasticCog/SealTeam-Source-Port",
    "source": "reddit",
    "en": "Lead a squad through the Mekong Delta. Choose the original controls and presentation or switch to the enhanced preset.",
    "pl": "Poprowadź oddział przez deltę Mekongu. Wybierz ustawienia klasyczne lub ulepszone."
  },
  {
    "name": "Wing Commander 1 Reloaded",
    "original": "Wing Commander",
    "year": 1990,
    "genre": "space",
    "platforms": [
      "Windows"
    ],
    "art": "rocket",
    "color": "#ffa080",
    "url": "https://wingcomreloaded.itch.io/wingcommander1reloaded",
    "source": "reddit",
    "alias": "Wing Commander 1",
    "en": "Fly the Vega campaign in a Unity remake with a rebuilt cockpit and space combat. Available in beta.",
    "pl": "Wróć do kampanii Vega w wersji beta na silniku Unity, z odtworzonym kokpitem i walką w kosmosie."
  },
  {
    "name": "Gunboat Source Port",
    "original": "Gunboat: River Combat Simulation",
    "year": 1990,
    "genre": "simulation",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "ship",
    "color": "#77d6bf",
    "url": "https://github.com/PlasticCog/Gunboat",
    "source": "reddit",
    "en": "Patrol rivers in a gunboat using the original DOS missions and assets. This SDL3 port reads your game files directly.",
    "pl": "Patroluj rzeki na pokładzie kanonierki. Port SDL3 wczytuje misje i grafikę bezpośrednio z plików gry na DOS-a."
  },
  {
    "name": "Magic Carpet 2 HD",
    "original": "Magic Carpet 2",
    "year": 1995,
    "genre": "action",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "castle",
    "color": "#eeb6ec",
    "url": "https://github.com/thobbsinteractive/magic-carpet-2-hd",
    "source": "reddit",
    "en": "Cast spells from a flying carpet and defend your castle. This HD project builds on the remc2 engine.",
    "pl": "Rzucaj zaklęcia z latającego dywanu i broń zamku. Wersja HD rozwija silnik remc2."
  },
  {
    "name": "OpenSC2K",
    "original": "SimCity 2000",
    "year": 1993,
    "genre": "management",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "city",
    "color": "#f6cb68",
    "url": "https://github.com/OpenSC2K/OpenSC2K",
    "source": "reddit",
    "en": "Zone neighborhoods and connect utilities in an open-source reconstruction of SimCity 2000.",
    "pl": "Wyznaczaj strefy zabudowy i rozbudowuj sieci miejskie w otwartej wersji SimCity 2000."
  },
  {
    "name": "cruisin-usa",
    "original": "Cruis'n USA",
    "year": 1994,
    "genre": "racing",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "sport",
    "color": "#a3c4ff",
    "url": "https://github.com/jeff-1amstudios/cruisin-usa",
    "source": "reddit",
    "en": "An arcade port in progress. The developers are translating the original assembly into C and matching the arcade board’s behavior. Gameplay is still incomplete.",
    "pl": "Port automatu w trakcie prac. Twórcy przenoszą kod z asemblera do C i odtwarzają działanie sprzętu. Rozgrywka jest jeszcze niepełna."
  },
  {
    "name": "Dethrace",
    "original": "Carmageddon",
    "year": 1997,
    "genre": "racing",
    "platforms": [
      "Windows",
      "Linux"
    ],
    "art": "car",
    "color": "#91d5f8",
    "url": "https://github.com/dethrace-labs/dethrace",
    "source": "reddit",
    "en": "Race through destructible streets in a native SDL2 port that uses your original Carmageddon installation.",
    "pl": "Pędź ulicami i siej zniszczenie. Natywny port SDL2 korzysta z plików zainstalowanego Carmageddonu."
  },
  {
    "name": "Interstate '82 Widescreen / 4K Fix",
    "original": "Interstate '82",
    "year": 1999,
    "genre": "action",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#b8da89",
    "url": "https://github.com/SputnikKaputtnik/interstate82-widescreen-4k-fix",
    "source": "reddit",
    "en": "Patch the GOG edition for a wider field of view, 1080p or 4K output and better compatibility with Windows 11.",
    "pl": "Poprawka do wydania GOG poszerza pole widzenia, dodaje obsługę 1080p i 4K oraz poprawia zgodność z Windows 11."
  },
  {
    "name": "Stormhold Remastered",
    "original": "The Elder Scrolls Travels: Stormhold",
    "year": 2003,
    "genre": "RPG",
    "platforms": [
      "Windows"
    ],
    "art": "sword",
    "color": "#ffa080",
    "url": "https://zeggoro.itch.io/the-elder-scrolls-travels-stormhold-remastered",
    "source": "reddit",
    "alias": "TES Travels",
    "en": "Explore the prison mines of Stormhold in a native Windows adaptation of the mobile dungeon crawler.",
    "pl": "Zwiedzaj więzienne kopalnie Stormhold w wersji mobilnego RPG przeniesionej na Windows."
  },
  {
    "name": "Dawnstar Remastered",
    "original": "The Elder Scrolls Travels: Dawnstar",
    "year": 2004,
    "genre": "RPG",
    "platforms": [
      "Windows"
    ],
    "art": "sword",
    "color": "#77d6bf",
    "url": "https://zeggoro.itch.io/the-elder-scrolls-travels-dawnstar-remastered",
    "source": "reddit",
    "alias": "TES Travels",
    "en": "Find the traitor in a besieged settlement. This Windows remake brings the mobile adventure back to the desktop.",
    "pl": "Znajdź zdrajcę w oblężonej osadzie. Nowa wersja mobilnej przygody działa bezpośrednio w systemie Windows."
  },
  {
    "name": "Shadowkey Remastered",
    "original": "The Elder Scrolls Travels: Shadowkey",
    "year": 2004,
    "genre": "RPG",
    "platforms": [
      "Windows"
    ],
    "art": "sword",
    "color": "#eeb6ec",
    "url": "https://zeggoro.itch.io/the-elder-scrolls-travels-shadowkey-remastered",
    "source": "reddit",
    "alias": "TES Travels",
    "en": "Explore the borderlands of Tamriel in a Windows reconstruction of the N-Gage role-playing game.",
    "pl": "Przemierzaj pogranicze Tamriel w odtworzonej na Windows wersji RPG z konsoli N-Gage."
  },
  {
    "name": "OpenTIE",
    "original": "Star Wars: TIE Fighter",
    "year": 1994,
    "genre": "space",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "rocket",
    "color": "#f6cb68",
    "url": "https://github.com/elyosh/OpenTIE",
    "source": "reddit",
    "en": "Fly Imperial missions with modern lighting and adaptive music. Supports the Collector’s CD and Windows editions.",
    "pl": "Lataj na misje Imperium z nowym oświetleniem i muzyką reagującą na akcję. Działa z edycjami Collector’s CD i Windows."
  },
  {
    "name": "Scale Miniatures",
    "original": "Micro Machines",
    "year": 1994,
    "genre": "racing",
    "platforms": [
      "Browser"
    ],
    "art": "car",
    "color": "#a3c4ff",
    "url": "https://github.com/hivvu/scale-miniatures",
    "source": "reddit",
    "en": "Race tiny cars across oversized household obstacles in a browser with widescreen and online multiplayer support.",
    "pl": "Ścigaj się miniaturowymi autami po domowych torach przeszkód. Wersja przeglądarkowa obsługuje szeroki ekran i grę sieciową."
  },
  {
    "name": "Play Stunts",
    "original": "Stunts / 4D Sports Driving",
    "year": 1990,
    "genre": "racing",
    "platforms": [
      "Browser"
    ],
    "art": "sport",
    "color": "#91d5f8",
    "url": "https://github.com/ACatWithEbola/playstunts",
    "source": "reddit",
    "en": "Tackle loops and jumps in a WebGL reconstruction of the DOS stunt racer. Play in a desktop browser with a keyboard.",
    "pl": "Pokonuj pętle i skocznie w wersji WebGL. Na komputerze wystarczy przeglądarka i klawiatura."
  },
  {
    "name": "Test Drive SDL3",
    "original": "Test Drive",
    "year": 1987,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#b8da89",
    "url": "https://github.com/kylofon/test-drive-sdl3",
    "source": "reddit",
    "alias": "Test Drive 1",
    "en": "Drive the original mountain road with period timing. Choose between the Amiga version and several DOS display modes.",
    "pl": "Pokonaj górską trasę w oryginalnym tempie. Wybierz wersję z Amigi lub jeden z trybów graficznych DOS-a."
  },
  {
    "name": "Test Drive Enhanced",
    "original": "Test Drive",
    "year": 1987,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "sport",
    "color": "#ffa080",
    "url": "https://github.com/kylofon/testdrive-enhanced",
    "source": "reddit",
    "alias": "Test Drive 1",
    "en": "See farther down the mountain road with a higher-resolution windshield view and smooth 60 fps motion.",
    "pl": "Zobacz więcej górskiej drogi dzięki wyższej rozdzielczości widoku zza kierownicy i płynności 60 klatek na sekundę."
  },
  {
    "name": "Test Drive II SDL3",
    "original": "Test Drive II: The Duel",
    "year": 1989,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#77d6bf",
    "url": "https://github.com/kylofon/test-drive-2-sdl3",
    "source": "reddit",
    "alias": "Test Drive 2",
    "en": "Race a rival along the highway in a native port of the EGA edition with support for The Collection expansion disks.",
    "pl": "Zmierz się z rywalem na szosie. Port wydania EGA obsługuje dodatkowe dyskietki z zestawu The Collection."
  },
  {
    "name": "Test Drive II Enhanced",
    "original": "Test Drive II: The Duel",
    "year": 1989,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "sport",
    "color": "#eeb6ec",
    "url": "https://github.com/kylofon/testdrive2-enhanced",
    "source": "reddit",
    "alias": "Test Drive 2",
    "en": "The original scenery stretches farther toward the horizon in a sharper, smoother 60 fps road view.",
    "pl": "Oryginalną scenerię widać dalej na horyzoncie dzięki ostrzejszemu obrazowi i płynności 60 klatek na sekundę."
  },
  {
    "name": "Test Drive III SDL3",
    "original": "Test Drive III: The Passion",
    "year": 1990,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#f6cb68",
    "url": "https://github.com/kylofon/test-drive-3-sdl3",
    "source": "reddit",
    "alias": "Test Drive 3",
    "en": "Explore open 3D terrain in a native recreation with a launcher for selecting the game folder and settings.",
    "pl": "Zwiedzaj otwarty teren w 3D. Program startowy pozwala wskazać katalog gry i dobrać ustawienia."
  },
  {
    "name": "Test Drive III Enhanced",
    "original": "Test Drive III: The Passion",
    "year": 1990,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "sport",
    "color": "#a3c4ff",
    "url": "https://github.com/kylofon/testdrive3-enhanced",
    "source": "reddit",
    "alias": "Test Drive 3",
    "en": "Drive through fog with longer sightlines, anti-aliasing and a race clock synchronized to real time.",
    "pl": "Jedź we mgle z większym zasięgiem widzenia, wygładzaniem krawędzi i zegarem wyścigu działającym w czasie rzeczywistym."
  },
  {
    "name": "Aces of the Pacific SDL3",
    "original": "Aces of the Pacific",
    "year": 1992,
    "genre": "flight",
    "platforms": [
      "Windows"
    ],
    "art": "plane",
    "color": "#91d5f8",
    "url": "https://github.com/kylofon/aces-of-the-pacific-sdl3",
    "source": "reddit",
    "en": "Move between the squadron roster, mission briefings and airborne combat in a single program built from three DOS components.",
    "pl": "Przechodź od listy pilotów przez odprawę do walki w powietrzu w jednym programie łączącym trzy części wersji DOS."
  },
  {
    "name": "Aces of the Pacific Enhanced",
    "original": "Aces of the Pacific",
    "year": 1992,
    "genre": "flight",
    "platforms": [
      "Windows"
    ],
    "art": "plane",
    "color": "#b8da89",
    "url": "https://github.com/kylofon/acesofthepacific-enhanced",
    "source": "reddit",
    "en": "Spot distant aircraft with a longer view range, optional widescreen rendering and configurable flight controls.",
    "pl": "Wypatruj samolotów z większej odległości, włącz widok panoramiczny i przypisz klawisze do sterowania lotem."
  },
  {
    "name": "Street Rod SDL3",
    "original": "Street Rod",
    "year": 1989,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "car",
    "color": "#ffa080",
    "url": "https://github.com/kylofon/street-rod-sdl3",
    "source": "reddit",
    "en": "Kylofon’s SDL3 port runs the first game and its SE data set from your original files.",
    "pl": "Port SDL3 autorstwa kylofona uruchamia pierwszą część i zestaw danych SE z oryginalnych plików."
  },
  {
    "name": "Street Rod Enhanced",
    "original": "Street Rod",
    "year": 1989,
    "genre": "racing",
    "platforms": [
      "Windows"
    ],
    "art": "sport",
    "color": "#77d6bf",
    "url": "https://github.com/kylofon/streetrod-enhanced",
    "source": "reddit",
    "en": "Kylofon’s version redraws the road at higher resolutions and adds separate controls for music and sound effects.",
    "pl": "Wersja kylofona rysuje drogę w wyższej rozdzielczości i pozwala osobno ustawić głośność muzyki i efektów."
  },
  {
    "name": "FS1 SDL3 Port",
    "original": "Microsoft Flight Simulator 1.0",
    "year": 1982,
    "genre": "flight",
    "platforms": [
      "Windows"
    ],
    "art": "plane",
    "color": "#eeb6ec",
    "url": "https://github.com/kylofon/fs1-sdl3-port",
    "source": "reddit",
    "alias": "FS1",
    "en": "Fly the first Microsoft Flight Simulator for IBM PCs in a C port that can compare its behavior with an emulated 8088.",
    "pl": "Zasiądź za sterami pierwszego symulatora Microsoftu na IBM PC. Port w C potrafi porównać działanie z emulowanym procesorem 8088."
  },
  {
    "name": "OpenSE4",
    "original": "Space Empires IV Deluxe",
    "year": 2000,
    "genre": "strategy",
    "platforms": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "art": "globe",
    "color": "#f6cb68",
    "url": "https://github.com/lowlevelmetal/OpenSE4",
    "source": "reddit",
    "en": "Manage an interstellar empire in a new engine with Vulkan and OpenGL rendering. The macOS version requires a source build.",
    "pl": "Zarządzaj międzygwiezdnym imperium na nowym silniku z obsługą Vulkan i OpenGL. Wersja macOS wymaga kompilacji ze źródeł."
  },
  {
    "name": "Pizza Syndicate Modern",
    "original": "Pizza Syndicate • Fast Food Tycoon",
    "year": 1999,
    "genre": "management",
    "platforms": [
      "Windows"
    ],
    "art": "city",
    "color": "#f6cb68",
    "url": "https://github.com/explay/pizza-syndicate-fast-food-tycoon-modern",
    "discussion": "https://www.reddit.com/r/abandonware/comments/1yrtdah/i_made_a_mod_for_fast_food_tycoon_pizza_syndicate/",
    "source": "reddit",
    "en": "Run the 1999 tycoon sequel on modern Windows in true widescreen with city zoom, cleaner 32-bit graphics and up to 240 fps. Needs your own copy of the game.",
    "pl": "Uruchom grę ekonomiczną z 1999 roku na współczesnym Windowsie: panoramiczny obraz, zoom miasta, czystsza grafika 32-bitowa i do 240 FPS. Wymaga własnej kopii gry, obsługuje polską wersję 1.02."
  }
];
