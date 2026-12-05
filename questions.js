// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria, q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
// m (opcjonalnie): melodia odtwarzana w przeglądarce. bpm: tempo; notes: "NUTA:długość" (długość w ćwierćnutach, domyślnie 1; R = pauza).
window.QUIZ = {
  CATS: { mord: "Mordercy ze świata", mozg: "Dziwactwa mózgu", akt: "Aktorzy XXI wieku", ser: "Seriale", hp: "Harry Potter", gry: "Gry" },
  QUESTIONS: [
    // ---- Mordercy ze świata ----
    { c: "mord", q: "Który seryjny morderca występował na przyjęciach dla dzieci jako klaun Pogo?", a: ["John Wayne Gacy", "Ted Bundy", "Jeffrey Dahmer", "Charles Manson"], f: "Został stracony w 1994 roku w stanie Illinois." },
    { c: "mord", q: "Jak nazywano mordercę z Kalifornii, który wysyłał do gazet listy z szyframi?", a: ["Zodiak", "Kuba Rozpruwacz", "BTK", "Syn Sama"], f: "Jeden z jego szyfrów, Z340, amatorzy rozwiązali dopiero w 2020 roku. Jego tożsamość wciąż nie jest znana." },
    { c: "mord", q: "Która węgierska hrabina uchodzi za najkrwawszą morderczynię w historii?", a: ["Elżbieta Batory", "Lukrecja Borgia", "Katarzyna Medycejska", "Maria Antonina"], f: "Legenda mówi, że kąpała się w krwi dziewcząt, ale historycy uważają to za mit." },
    { c: "mord", q: "Który brytyjski lekarz rodzinny zabił prawdopodobnie ponad 200 swoich pacjentów?", a: ["Harold Shipman", "Hawley Crippen", "Joseph Bell", "John Snow"], f: "To jeden z najbardziej płodnych seryjnych morderców w historii. Po jego sprawie zmieniono przepisy w brytyjskiej służbie zdrowia." },
    { c: "mord", q: "Jak nazywano Zdzisława Marchwickiego, skazanego za serię morderstw na Śląsku?", a: ["Wampir z Zagłębia", "Wampir z Krakowa", "Bestia z Bytomia", "Skorpion"], f: "Do dziś trwają spory, czy naprawdę był sprawcą wszystkich tych zbrodni." },
    { c: "mord", q: "Jak nazywał się przywódca sekty, której członkowie w 1969 roku zamordowali m.in. aktorkę Sharon Tate?", a: ["Charles Manson", "Jim Jones", "David Koresh", "Ted Kaczynski"], f: "Sharon Tate była żoną Romana Polańskiego." },
    { c: "mord", q: "Który morderca sam bronił się w sądzie i dwa razy uciekł z aresztu?", a: ["Ted Bundy", "John Wayne Gacy", "Harold Shipman", "Jeffrey Dahmer"], f: "Ted Bundy studiował wcześniej prawo. Stracono go w 1989 roku na Florydzie." },

    // ---- Dziwactwa ludzkiego mózgu ----
    { c: "mozg", q: "Jak nazywa się uczucie, że to, co teraz przeżywasz, już kiedyś się wydarzyło?", a: ["Déjà vu", "Jamais vu", "Amnezja", "Synestezja"], f: "Jamais vu to odwrotność: dobrze znana rzecz nagle wydaje się obca." },
    { c: "mozg", q: "Jak nazywa się zjawisko, gdy ktoś „słyszy kolory” albo widzi litery w stałych barwach?", a: ["Synestezja", "Prozopagnozja", "Afazja", "Apofenia"], f: "Synestezję miało wielu artystów, np. kompozytor Franz Liszt." },
    { c: "mozg", q: "Jak nazywa się niezdolność do rozpoznawania twarzy, nawet bliskich osób?", a: ["Prozopagnozja", "Dysleksja", "Agorafobia", "Akrofobia"], f: "Ma ją około 2% ludzi, często nawet o tym nie wiedząc." },
    { c: "mozg", q: "Dlaczego nie da się połaskotać samego siebie?", a: ["Mózg przewiduje własny ruch i wycisza odczucie", "Skóra jest wtedy mniej czuła", "Własne palce są za ciepłe", "To mit, da się bez problemu"], f: "Za to przewidywanie odpowiada głównie móżdżek." },
    { c: "mozg", q: "Jak nazywa się skłonność do widzenia twarzy w przedmiotach, np. w gniazdku elektrycznym?", a: ["Pareidolia", "Hipochondria", "Klaustrofobia", "Déjà vu"], f: "Mózg tak bardzo szuka twarzy, że widzi je w chmurach, na tostach i w przodach samochodów." },
    { c: "mozg", q: "Jak nazywa się zjawisko, gdy wchodzisz do pokoju i zapominasz, po co przyszedłeś?", a: ["Efekt drzwi", "Efekt motyla", "Efekt placebo", "Efekt Streisand"], f: "Przejście przez drzwi działa na mózg jak granica, która „zamyka” poprzedni rozdział." },
    { c: "mozg", q: "Jak nazywa się zjawisko, gdy wielu ludzi tak samo „pamięta” coś, co się nie wydarzyło?", a: ["Efekt Mandeli", "Efekt Dunninga-Krugera", "Efekt halo", "Efekt domina"], f: "Nazwa wzięła się stąd, że wielu ludzi „pamiętało” śmierć Nelsona Mandeli w więzieniu w latach 80." },

    // ---- Aktorzy XXI wieku ----
    { c: "akt", q: "Który aktor po latach czekania dostał w końcu Oscara za „Zjawę”?", a: ["Leonardo DiCaprio", "Brad Pitt", "Tom Cruise", "Johnny Depp"], f: "Wcześniej był nominowany za aktorstwo cztery razy i ani razu nie wygrał." },
    { c: "akt", q: "Kto zagrał Iron Mana w filmach Marvela?", a: ["Robert Downey Jr.", "Chris Evans", "Chris Hemsworth", "Mark Ruffalo"], f: "Grał tę postać od 2008 do 2019 roku." },
    { c: "akt", q: "Kto zagrał główną rolę w „Oppenheimerze” Christophera Nolana?", a: ["Cillian Murphy", "Matt Damon", "Tom Hardy", "Robert Pattinson"], f: "Dostał za tę rolę Oscara w 2024 roku." },
    { c: "akt", q: "Która aktorka zagrała Katniss Everdeen w „Igrzyskach śmierci”?", a: ["Jennifer Lawrence", "Emma Stone", "Emma Watson", "Kristen Stewart"], f: "Oscara zdobyła w 2013 roku za film „Poradnik pozytywnego myślenia”." },
    { c: "akt", q: "Który aktor gra Johna Wicka?", a: ["Keanu Reeves", "Jason Statham", "Liam Neeson", "Tom Hardy"], f: "W pierwszej części Wick mści się za zabitego psa." },
    { c: "akt", q: "Kto zagrał tytułową rolę w filmie „Joker” z 2019 roku?", a: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Jake Gyllenhaal"], f: "Schudł do tej roli ponad 20 kilogramów i dostał za nią Oscara." },
    { c: "akt", q: "Która aktorka zagrała Barbie w filmie z 2023 roku?", a: ["Margot Robbie", "Anya Taylor-Joy", "Scarlett Johansson", "Florence Pugh"], f: "„Barbie” była najbardziej kasowym filmem 2023 roku." },

    // ---- Seriale ----
    { c: "ser", q: "Jak nazywa się nauczyciel chemii, który w „Breaking Bad” zaczyna produkować narkotyki?", a: ["Walter White", "Jesse Pinkman", "Saul Goodman", "Hank Schrader"], f: "W przestępczym świecie posługiwał się pseudonimem Heisenberg." },
    { c: "ser", q: "Jak nazywa się kawiarnia, w której przesiadują bohaterowie „Przyjaciół”?", a: ["Central Perk", "MacLaren's", "Luke's Diner", "Monk's Café"], f: "Serial trwał 10 sezonów, od 1994 do 2004 roku." },
    { c: "ser", q: "Jak nazywa się kontynent, na którym toczy się większość akcji „Gry o tron”?", a: ["Westeros", "Essos", "Śródziemie", "Narnia"], f: "Serial powstał na podstawie książek George'a R.R. Martina." },
    { c: "ser", q: "W jakim miasteczku dzieje się akcja „Stranger Things”?", a: ["Hawkins", "Riverdale", "Springfield", "Derry"], f: "To fikcyjne miasteczko w stanie Indiana." },
    { c: "ser", q: "Jakiego koloru dresy noszą gracze w „Squid Game”?", a: ["Zielone", "Czerwone", "Niebieskie", "Żółte"], f: "Strażnicy noszą różowe kombinezony. To jeden z najchętniej oglądanych seriali w historii Netflixa." },
    { c: "ser", q: "Jak ma na imię doktor House z serialu „Dr House”?", a: ["Gregory", "George", "Gerald", "Graham"], f: "Postać wzorowano na Sherlocku Holmesie: House brzmi podobnie do Holmes." },
    { c: "ser", q: "W jakiej firmie pracują bohaterowie amerykańskiego „The Office”?", a: ["Dunder Mifflin", "Wernham Hogg", "Initech", "Sterling Cooper"], f: "Firma sprzedaje papier, a oddział z serialu mieści się w Scranton w Pensylwanii." },

    // ---- Harry Potter (filmy) ----
    { c: "hp", q: "Z którego peronu odjeżdża Ekspres Hogwart?", a: ["9 i ¾", "7 i ½", "10 i ¼", "13"], f: "Na dworcu King's Cross w Londynie jest dziś tabliczka i wózek „wjeżdżający” w ścianę." },
    { c: "hp", q: "Kto zagrał Severusa Snape'a?", a: ["Alan Rickman", "Gary Oldman", "Ralph Fiennes", "Kenneth Branagh"], f: "Gary Oldman zagrał Syriusza Blacka, Ralph Fiennes Voldemorta, a Kenneth Branagh Lockharta." },
    { c: "hp", q: "Jak nazywa się sowa Harry'ego?", a: ["Hedwiga", "Errol", "Świstoświnka", "Fawkes"], f: "Errol to sowa Weasleyów, a Fawkes to feniks Dumbledore'a." },
    { c: "hp", q: "Jaką postać przybiera patronus Harry'ego?", a: ["Jelenia", "Łani", "Wydry", "Feniksa"], f: "Jeleń to też postać, w którą zmieniał się jego ojciec, James." },
    { c: "hp", q: "Które zaklęcie służy do rozbrojenia przeciwnika?", a: ["Expelliarmus", "Avada Kedavra", "Wingardium Leviosa", "Lumos"], f: "Tym zaklęciem Harry pokonał Voldemorta w ostatnim pojedynku." },
    { c: "hp", q: "Jak nazywa się sport czarodziejów rozgrywany na miotłach?", a: ["Quidditch", "Gargulki", "Eksplodujący dureń", "Czarodziejskie szachy"], f: "Złapanie złotego znicza daje 150 punktów i kończy mecz." },
    { c: "hp", q: "Czym Harry zniszczył dziennik Toma Riddle'a w „Komnacie tajemnic”?", a: ["Kłem bazyliszka", "Mieczem Gryffindora", "Różdżką Dumbledore'a", "Zaklęciem Expelliarmus"], f: "Dopiero później okazało się, że ten dziennik był horkruksem." },

    // ---- Gry ----
    { c: "gry", q: "Jak nazywa się główny bohater gier „Wiedźmin”?", a: ["Geralt z Rivii", "Vesemir", "Eskel", "Lambert"], f: "Postać wymyślił Andrzej Sapkowski. Pierwsze opowiadanie o Geralcie ukazało się w 1986 roku." },
    { c: "gry", q: "Która gra jest najlepiej sprzedającą się grą wideo wszech czasów?", a: ["Minecraft", "GTA V", "Super Mario Bros.", "Pac-Man"], f: "Sprzedała się w ponad 300 milionach egzemplarzy." },
    { c: "gry", q: "Jak ma na imię księżniczka, którą zwykle ratuje Mario?", a: ["Peach", "Zelda", "Daisy", "Rosalina"], f: "Zelda to księżniczka z innej serii Nintendo." },
    { c: "gry", q: "W jakim fikcyjnym mieście toczy się akcja GTA V?", a: ["Los Santos", "Vice City", "Liberty City", "San Fierro"], f: "Los Santos jest wzorowane na Los Angeles." },
    { c: "gry", q: "Która polska gra pokazuje cywilów próbujących przetrwać w oblężonym mieście?", a: ["This War of Mine", "Frostpunk", "Dying Light", "Cyberpunk 2077"], f: "Studio 11 bit studios inspirowało się oblężeniem Sarajewa." },
    { c: "gry", q: "Jak nazywa się zielony, wybuchający potwór z Minecrafta?", a: ["Creeper", "Enderman", "Ghast", "Zombie"], f: "Powstał przez pomyłkę przy modelowaniu świni." },
    { c: "gry", q: "Jak nazywa się szybki niebieski jeż z gier Segi?", a: ["Sonic", "Shadow", "Tails", "Knuckles"], f: "Jego przyjaciel Tails to lis z dwoma ogonami." }
  ]
};
