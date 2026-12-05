// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria, q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
// m (opcjonalnie): melodia odtwarzana w przeglądarce. bpm: tempo; notes: "NUTA:długość" (długość w ćwierćnutach, domyślnie 1; R = pauza).
window.QUIZ = {
  CATS: { fakty: "Fakty, w które trudno uwierzyć", pierw: "Co było pierwsze?", zwycz: "Dawne zwyczaje", tech: "Nowe technologie", rozr: "Rozrywka", hero: "Superbohaterowie" },
  QUESTIONS: [
    // ---- Fakty, w które trudno uwierzyć ----
    { c: "fakty", q: "Które zwierzę ma trzy serca?", a: ["Ośmiornica", "Żyrafa", "Wieloryb", "Żółw"], f: "Dwa serca pompują krew przez skrzela, a trzecie do reszty ciała. Do tego jej krew jest niebieska." },
    { c: "fakty", q: "Czy mamuty żyły jeszcze, gdy budowano piramidy w Gizie?", a: ["Tak, na jednej z wysp Arktyki", "Nie, wymarły 50 tysięcy lat wcześniej", "Nie, wymarły milion lat wcześniej", "Nie, żyły dopiero po piramidach"], f: "Ostatnie mamuty żyły na Wyspie Wrangla jeszcze około 4 tysięcy lat temu." },
    { c: "fakty", q: "Które z tych wydarzeń było najbliżej w czasie do życia Kleopatry?", a: ["Lądowanie na Księżycu", "Budowa Wielkiej Piramidy", "Budowa Stonehenge", "Wynalezienie pisma"], f: "Od Wielkiej Piramidy dzieliło ją około 2500 lat, a od lądowania na Księżycu około 2000." },
    { c: "fakty", q: "Ile trwała najkrótsza wojna w historii, między Wielką Brytanią a Zanzibarem w 1896 roku?", a: ["Około 40 minut", "6 godzin", "3 dni", "2 tygodnie"], f: "Sułtan Zanzibaru poddał się po niecałej godzinie ostrzału." },
    { c: "fakty", q: "Ile mniej więcej waży średniej wielkości puchata chmura?", a: ["Około 500 ton", "Około 5 kilogramów", "Około 50 kilogramów", "Około 5 ton"], f: "Unosi się, bo ta woda jest rozproszona w maleńkich kropelkach na ogromnej przestrzeni." },
    { c: "fakty", q: "Który z tych owoców jest botanicznie jagodą?", a: ["Banan", "Truskawka", "Malina", "Wiśnia"], f: "Za to truskawka i malina wcale nie są jagodami." },
    { c: "fakty", q: "Na której planecie doba trwa dłużej niż rok?", a: ["Na Wenus", "Na Marsie", "Na Jowiszu", "Na Saturnie"], f: "Obrót Wenus wokół osi trwa 243 dni ziemskie, a okrążenie Słońca tylko 225." },

    // ---- Co było pierwsze? ----
    { c: "pierw", q: "Co pojawiło się na Ziemi najwcześniej?", a: ["Rekiny", "Drzewa", "Dinozaury", "Trawa"], f: "Rekiny pływały w morzach około 450 milionów lat temu, a pierwsze drzewa wyrosły kilkadziesiąt milionów lat później." },
    { c: "pierw", q: "Co powstało najwcześniej?", a: ["Uniwersytet Oksfordzki", "Stolica Azteków Tenochtitlan", "Akademia Krakowska", "Pierwsza wyprawa Kolumba"], f: "Na Oksfordzie uczono już w 1096 roku, a Tenochtitlan założono dopiero w 1325." },
    { c: "pierw", q: "Co wynaleziono najwcześniej?", a: ["Zapalniczkę", "Zapałki do pocierania", "Żarówkę", "Telefon"], f: "Pierwszą zapalniczkę zbudował Johann Döbereiner w 1823 roku, a zapałki do pocierania John Walker w 1826." },
    { c: "pierw", q: "Która z tych firm jest najstarsza?", a: ["Nintendo", "Samsung", "Sony", "Apple"], f: "Nintendo założono w 1889 roku jako producenta kart do gry." },
    { c: "pierw", q: "Co wynaleziono najwcześniej?", a: ["Faks", "Telefon", "Żarówkę", "Radio"], f: "Pierwszy patent na przesyłanie obrazów przewodem Alexander Bain dostał w 1843 roku, ponad 30 lat przed telefonem." },
    { c: "pierw", q: "Co zbudowano najwcześniej?", a: ["Piramidy w Gizie", "Wielki Mur Chiński", "Partenon", "Koloseum"], f: "Wielka Piramida ma około 4500 lat." },
    { c: "pierw", q: "Co było najwcześniej?", a: ["Założenie Uniwersytetu Harvarda", "Narodziny Isaaca Newtona", "Wynalezienie fortepianu", "Niepodległość USA"], f: "Harvard założono w 1636 roku, a Newton urodził się w 1643." },

    // ---- Dawne zwyczaje ----
    { c: "zwycz", q: "Co dawniej podawano kawalerowi, którego oświadczyny odrzucono?", a: ["Czarną polewkę", "Kosz jabłek", "Chleb z solą", "Miód pitny"], f: "Stąd powiedzenie „dostać czarną polewkę”, czyli zostać odrzuconym." },
    { c: "zwycz", q: "Na czym polegały oczepiny na dawnym weselu?", a: ["Pannie młodej zdejmowano wianek i zakładano czepiec", "Młodzi kroili tort", "Panna młoda rzucała bukietem", "Goście przeciągali linę"], f: "Czepiec oznaczał, że kobieta jest już mężatką." },
    { c: "zwycz", q: "Do czego w dawnych czasach służyła „próba wody”?", a: ["Do sprawdzania winy oskarżonego", "Do sprawdzania jakości piwa", "Do wyboru wójta", "Do mierzenia głębokości studni"], f: "Kto unosił się na wodzie, bywał uznawany za winnego, na przykład za czarownicę." },
    { c: "zwycz", q: "Czym zajmował się dawniej swat?", a: ["Kojarzył pary i pomagał w oświadczynach", "Pilnował granic wsi", "Ściągał podatki", "Dzwonił w kościele"], f: "Swat przychodził z kawalerem w odwiedziny do domu panny." },
    { c: "zwycz", q: "Dla kogo w Wigilię zostawia się puste miejsce przy stole?", a: ["Dla niespodziewanego gościa", "Dla Świętego Mikołaja", "Dla zwierząt domowych", "Na prezenty"], f: "Dawniej wierzono też, że to miejsce dla dusz zmarłych bliskich." },
    { c: "zwycz", q: "Z czego w średniowieczu robiono „talerze”, które potem można było zjeść?", a: ["Z czerstwego chleba", "Z liści kapusty", "Z wosku", "Z suszonych ryb"], f: "Po uczcie taki nasiąknięty sosem chleb oddawano biednym albo psom." },
    { c: "zwycz", q: "Po co dawniej obsypywano młodą parę zbożem?", a: ["Na dostatek i liczne potomstwo", "Żeby przegonić ptaki", "Jako zapłatę dla księdza", "Żeby nie poślizgnęli się w kościele"], f: "Dziś zamiast zboża często rzuca się ryż albo drobne monety." },

    // ---- Nowe technologie ----
    { c: "tech", q: "Na jakiej technologii działa bitcoin?", a: ["Blockchain", "Bluetooth", "Chmura obliczeniowa", "Wi-Fi"], f: "To rozproszony rejestr, którego kopie przechowuje jednocześnie wiele komputerów." },
    { c: "tech", q: "Która firma stworzyła ChatGPT?", a: ["OpenAI", "Google", "Meta", "Microsoft"], f: "ChatGPT wystartował w listopadzie 2022 roku i w dwa miesiące miał około 100 milionów użytkowników." },
    { c: "tech", q: "Co oznacza „5G”?", a: ["Piątą generację sieci komórkowej", "5 gigabajtów pamięci", "5 gigaherców procesora", "Pięć anten w telefonie"], f: "5G jest wielokrotnie szybsze niż 4G." },
    { c: "tech", q: "Jak nazywają się gogle Apple do rzeczywistości mieszanej, wydane w 2024 roku?", a: ["Vision Pro", "Quest", "HoloLens", "AirGlass"], f: "Na start kosztowały 3499 dolarów." },
    { c: "tech", q: "Która firma Elona Muska buduje rakiety wielokrotnego użytku?", a: ["SpaceX", "Blue Origin", "Tesla", "Neuralink"], f: "Rakiety Falcon 9 lądują pionowo i mogą polecieć ponownie. Blue Origin to firma Jeffa Bezosa." },
    { c: "tech", q: "Czym jest deepfake?", a: ["Fałszywym nagraniem stworzonym przez AI", "Bardzo pojemną pamięcią", "Rodzajem wirusa komputerowego", "Szyfrowanym czatem"], f: "AI potrafi podmienić twarz albo podrobić głos tak, że trudno to odróżnić od prawdy." },
    { c: "tech", q: "Jak nazywa się urządzenie, które tworzy przedmioty warstwa po warstwie z plastiku?", a: ["Drukarka 3D", "Skaner 3D", "Ploter", "Frezarka"], f: "Na drukarkach 3D drukuje się już nawet domy, z betonu." },

    // ---- Rozrywka ----
    { c: "rozr", q: "Ile pól ma szachownica?", a: ["64", "49", "81", "100"], f: "Każdy gracz zaczyna z 16 bierkami." },
    { c: "rozr", q: "Ile kart ma standardowa talia bez jokerów?", a: ["52", "54", "48", "32"], f: "Talia do tysiąca ma tylko 24 karty." },
    { c: "rozr", q: "W której grze planszowej kupuje się ulice i stawia hotele?", a: ["Monopoly", "Scrabble", "Chińczyk", "Catan"], f: "Jej pierwowzór, „The Landlord's Game” z 1904 roku, miał pokazać, jak szkodliwe są monopole." },
    { c: "rozr", q: "Ile oczek łącznie jest na zwykłej kostce do gry?", a: ["21", "18", "24", "36"], f: "Oczka na przeciwległych ściankach zawsze sumują się do 7." },
    { c: "rozr", q: "Na jakiej platformie z fioletowym logo najczęściej ogląda się gry na żywo?", a: ["Twitch", "Netflix", "Spotify", "TikTok"], f: "Twitch należy do Amazona." },
    { c: "rozr", q: "Jak nazywa się gra, w której pokazuje się hasło bez słów?", a: ["Kalambury", "Państwa-miasta", "Mafia", "Wisielec"], f: "Po angielsku ta gra nazywa się „charades”." },
    { c: "rozr", q: "Ile bil leży na stole na początku gry w bilard „ósemkę”, licząc białą?", a: ["16", "15", "10", "22"], f: "To 15 kolorowych bil i jedna biała." },

    // ---- Superbohaterowie ----
    { c: "hero", q: "Jak naprawdę nazywa się Spider-Man?", a: ["Peter Parker", "Bruce Wayne", "Clark Kent", "Tony Stark"], f: "Swoje moce zyskał po ugryzieniu przez radioaktywnego pająka." },
    { c: "hero", q: "Z jakiej planety pochodzi Superman?", a: ["Z Kryptonu", "Z Asgardu", "Z Xandaru", "Z Tytana"], f: "Jego jedyną słabością jest kryptonit, minerał z jego rodzinnej planety." },
    { c: "hero", q: "Z czego zrobiona jest tarcza Kapitana Ameryki?", a: ["Z vibranium", "Z adamantium", "Z kryptonitu", "Z tytanu"], f: "Adamantium to metal, z którego są pazury Wolverine'a." },
    { c: "hero", q: "Jak nazywa się młot Thora?", a: ["Mjolnir", "Stormbreaker", "Excalibur", "Gungnir"], f: "Stormbreaker to topór, który Thor dostał w „Wojnie bez granic”." },
    { c: "hero", q: "W jakim mieście działa Batman?", a: ["W Gotham", "W Metropolis", "W Star City", "W Central City"], f: "Metropolis to miasto Supermana." },
    { c: "hero", q: "W kogo zmienia się Bruce Banner, kiedy wpada w złość?", a: ["W Hulka", "W Thanosa", "W Groota", "W Draxa"], f: "Banner jest naukowcem, a przemianę wywołało promieniowanie gamma." },
    { c: "hero", q: "Ile Kamieni Nieskończoności zebrał Thanos?", a: ["6", "4", "5", "7"], f: "To kamienie Przestrzeni, Umysłu, Rzeczywistości, Mocy, Czasu i Duszy." }
  ]
};
