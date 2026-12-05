// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria, q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
// m (opcjonalnie): melodia odtwarzana w przeglądarce. bpm: tempo; notes: "NUTA:długość" (długość w ćwierćnutach, domyślnie 1; R = pauza).
window.QUIZ = {
  CATS: { krym: "Kryminologia", logika: "Zagadki logiczne", sred: "Średniowiecze", muz: "Muzyka", pop: "Popkultura", przys: "Przysłowia i powiedzenia" },
  QUESTIONS: [
    // ---- Kryminologia ----
    { c: "krym", q: "Jak nazywa się metoda identyfikacji ludzi po odciskach palców?", a: ["Daktyloskopia", "Daktylografia", "Dendrologia", "Antropometria"], f: "Odciski palców są niepowtarzalne. Różnią się nawet u bliźniąt jednojajowych." },
    { c: "krym", q: "Którą autorkę kryminałów nazywa się „królową kryminału”?", a: ["Agathę Christie", "Dorothy L. Sayers", "P.D. James", "Patricię Highsmith"], f: "Jej książki sprzedały się w ponad 2 miliardach egzemplarzy." },
    { c: "krym", q: "Jak nazywano nieuchwytnego mordercę, który grasował w Londynie w 1888 roku?", a: ["Kuba Rozpruwacz", "Zodiak", "Ted Bundy", "Al Capone"], f: "Działał w dzielnicy Whitechapel. Jego tożsamości do dziś nie ustalono." },
    { c: "krym", q: "Za co ostatecznie skazano gangstera Ala Capone?", a: ["Za uchylanie się od podatków", "Za morderstwo", "Za przemyt alkoholu", "Za napad na bank"], f: "W 1931 roku dostał 11 lat więzienia. Gangstera pokonali księgowi." },
    { c: "krym", q: "Z jakiego roku pochodzi pierwszy wyrok skazujący oparty na badaniu DNA?", a: ["Z 1988", "Z 1955", "Z 1972", "Z 2001"], f: "Dzięki DNA skazano Colina Pitchforka w Wielkiej Brytanii." },

    // ---- Zagadki logiczne ----
    { c: "logika", q: "Co jest cięższe: kilogram pierza czy kilogram żelaza?", a: ["Ważą tyle samo", "Żelazo", "Pierze", "Zależy od wilgotności"], f: "Kilogram to kilogram. Pierze zajmuje tylko dużo więcej miejsca." },
    { c: "logika", q: "Tata Marysi ma pięć córek: Lalę, Lelę, Lilę i Lolę. Jak ma na imię piąta córka?", a: ["Marysia", "Lula", "Lyla", "Lela"], f: "Odpowiedź była w pierwszych słowach zagadki." },
    { c: "logika", q: "Ile miesięcy w roku ma 28 dni?", a: ["Wszystkie", "Jeden", "Dwa", "Zależy od roku"], f: "Każdy miesiąc ma co najmniej 28 dni, nie tylko luty." },
    { c: "logika", q: "Biegniesz w wyścigu i wyprzedzasz osobę na drugim miejscu. Na którym jesteś miejscu?", a: ["Na drugim", "Na pierwszym", "Na trzecim", "Na ostatnim"], f: "Zająłeś jej miejsce, a pierwszy wciąż jest przed tobą." },
    { c: "logika", q: "Jaka liczba jest następna: 1, 1, 2, 3, 5, 8, …?", a: ["13", "11", "12", "16"], f: "To ciąg Fibonacciego: każda liczba to suma dwóch poprzednich." },

    // ---- Średniowiecze ----
    { c: "sred", q: "W którym roku odbyła się bitwa pod Grunwaldem?", a: ["W 1410", "W 1466", "W 1385", "W 1525"], f: "Wojska polsko-litewskie pokonały Krzyżaków 15 lipca 1410 roku." },
    { c: "sred", q: "Kto był pierwszym koronowanym królem Polski?", a: ["Bolesław Chrobry", "Mieszko I", "Kazimierz Wielki", "Władysław Łokietek"], f: "Koronował się w 1025 roku, krótko przed śmiercią." },
    { c: "sred", q: "Jak nazywano epidemię, która w XIV wieku zabiła około jednej trzeciej mieszkańców Europy?", a: ["Czarna śmierć", "Hiszpanka", "Cholera", "Ospa"], f: "To była dżuma, roznoszona przez pchły szczurów." },
    { c: "sred", q: "Który król „zastał Polskę drewnianą, a zostawił murowaną”?", a: ["Kazimierz Wielki", "Bolesław Chrobry", "Władysław Jagiełło", "Zygmunt Stary"], f: "Założył też w 1364 roku Akademię Krakowską, dziś Uniwersytet Jagielloński." },
    { c: "sred", q: "Kto około 1450 roku wynalazł w Europie druk ruchomą czcionką?", a: ["Jan Gutenberg", "Leonardo da Vinci", "Galileusz", "Mikołaj Kopernik"], f: "Jego najsłynniejsze dzieło to Biblia Gutenberga." },

    // ---- Muzyka (z melodiami) ----
    { c: "muz", q: "Posłuchaj melodii. Kto ją skomponował?", a: ["Ludwig van Beethoven", "Wolfgang Amadeusz Mozart", "Fryderyk Chopin", "Jan Sebastian Bach"], f: "To „Oda do radości” z IX Symfonii, dziś hymn Unii Europejskiej.",
      m: { bpm: 112, notes: "E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2" } },
    { c: "muz", q: "Posłuchaj melodii. Jak nazywa się ten utwór?", a: ["„Dla Elizy”", "„Sonata księżycowa”", "„Marsz turecki”", "„Cztery pory roku”"], f: "Beethoven napisał go około 1810 roku, a odnaleziono go dopiero po jego śmierci.",
      m: { bpm: 72, notes: "E5:.25 D#5:.25 E5:.25 D#5:.25 E5:.25 B4:.25 D5:.25 C5:.25 A4:.75 C4:.25 E4:.25 A4:.25 B4:.75 E4:.25 G#4:.25 B4:.25 C5:.75 E4:.25 E5:.25 D#5:.25 E5:.25 D#5:.25 E5:.25 B4:.25 D5:.25 C5:.25 A4:1.5" } },
    { c: "muz", q: "Posłuchaj melodii. Kto ją skomponował?", a: ["Wolfgang Amadeusz Mozart", "Ludwig van Beethoven", "Antonio Vivaldi", "Johann Strauss"], f: "To „Eine kleine Nachtmusik”, czyli „Mała serenada nocna” z 1787 roku.",
      m: { bpm: 132, notes: "G4 R:.5 D4:.5 G4 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5 R:.5 A4:.5 C5 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2" } },
    { c: "muz", q: "Posłuchaj melodii. Jak nazywa się ten utwór?", a: ["„Marsz turecki”", "„Dla Elizy”", "„Lot trzmiela”", "„Marsz weselny”"], f: "To finał Sonaty fortepianowej A-dur Mozarta.",
      m: { bpm: 116, notes: "B4:.25 A4:.25 G#4:.25 A4:.25 C5 D5:.25 C5:.25 B4:.25 C5:.25 E5 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 C6:2" } },
    { c: "muz", q: "Posłuchaj melodii. Z jakiego cyklu pochodzi?", a: ["„Cztery pory roku” Vivaldiego", "„Dziadek do orzechów” Czajkowskiego", "„Peer Gynt” Griega", "„Karnawał zwierząt” Saint-Saënsa"], f: "To początek „Wiosny”, pierwszego z czterech koncertów skrzypcowych Vivaldiego.",
      m: { bpm: 100, notes: "E5 G#5 G#5 G#5 F#5:.5 E5:.5 B5:3 B5:.5 A5:.5 G#5 G#5 G#5 F#5:.5 E5:.5 B5:3" } },

    // ---- Popkultura ----
    { c: "pop", q: "Jak nazywa się wieś, w której toczy się akcja serialu „Ranczo”?", a: ["Wilkowyje", "Pcim", "Kozia Wólka", "Lipce"], f: "Serial kręcono w prawdziwej wsi Jeruzal na Mazowszu." },
    { c: "pop", q: "Kto zagrał Jokera w filmie „Mroczny Rycerz” z 2008 roku?", a: ["Heath Ledger", "Joaquin Phoenix", "Jared Leto", "Jack Nicholson"], f: "Za tę rolę dostał pośmiertnie Oscara." },
    { c: "pop", q: "Która gra mobilna z 2016 roku wyciągnęła ludzi na ulice na polowanie na stworki?", a: ["Pokémon GO", "Angry Birds", "Candy Crush", "Clash of Clans"], f: "W pierwszych tygodniach grały w nią dziesiątki milionów ludzi na całym świecie." },
    { c: "pop", q: "Jak nazywa się dziewczynka z nadprzyrodzonymi mocami ze „Stranger Things”?", a: ["Jedenastka", "Max", "Nancy", "Robin"], f: "W oryginale nazywa się Eleven, a jej ulubione jedzenie to gofry." },
    { c: "pop", q: "W jakim mieście mieszkają Kiepscy ze „Świata według Kiepskich”?", a: ["We Wrocławiu", "W Łodzi", "W Warszawie", "W Krakowie"], f: "Kamienica przy fikcyjnej ulicy Ćwiartki 3/4 stoi naprawdę we Wrocławiu." },

    // ---- Przysłowia i powiedzenia ----
    { c: "przys", q: "Dokończ przysłowie: „Gdzie kucharek sześć…”", a: ["…tam nie ma co jeść", "…tam obiad gotowy", "…tam bigos najlepszy", "…tam kłótni nie ma końca"], f: "Gdy za dużo osób się rządzi, nic z tego nie wychodzi." },
    { c: "przys", q: "Dokończ przysłowie: „Kto pod kim dołki kopie…”", a: ["…ten sam w nie wpada", "…ten łopatę złamie", "…ten zmęczy się pierwszy", "…ten znajdzie skarb"], f: "Kto szkodzi innym, często sam na tym traci." },
    { c: "przys", q: "Dokończ przysłowie: „Nie chwal dnia…”", a: ["…przed zachodem słońca", "…przed śniadaniem", "…bez kawy", "…w poniedziałek"], f: "Nie ciesz się zawczasu, bo wszystko jeszcze może się zmienić." },
    { c: "przys", q: "Co znaczy powiedzenie „wziąć nogi za pas”?", a: ["Uciec", "Zatańczyć", "Zdrzemnąć się", "Zabrać się do pracy"], f: "Dawniej przy szybkim biegu podkasywano długie poły ubrania za pas." },
    { c: "przys", q: "Dokończ przysłowie: „Co nagle…”", a: ["…to po diable", "…to na pewno", "…to dwa razy", "…to bez sensu"], f: "Pośpiech jest złym doradcą." }
  ]
};
