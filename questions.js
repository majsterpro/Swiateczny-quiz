// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria, q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
// m (opcjonalnie): melodia odtwarzana w przeglądarce. bpm: tempo; notes: "NUTA:długość" (długość w ćwierćnutach, domyślnie 1; R = pauza).
window.QUIZ = {
  CATS: { cialo: "Sekrety ludzkiego ciała", mit: "Mitologia grecka", polmord: "Polscy mordercy", elek: "Elektronika", lotr: "Władca Pierścieni", instr: "Instrumenty" },
  QUESTIONS: [
    // ---- Sekrety ludzkiego ciała ----
    { c: "cialo", q: "Jaki jest największy narząd człowieka?", a: ["Skóra", "Wątroba", "Płuca", "Mózg"], f: "Skóra dorosłego ma powierzchnię około 1,5–2 m²." },
    { c: "cialo", q: "Ile kości ma dorosły człowiek?", a: ["206", "186", "226", "306"], f: "Noworodek ma ich prawie 300. Część z nich z wiekiem się zrasta." },
    { c: "cialo", q: "Jak nazywa się najmniejsza kość w ciele człowieka?", a: ["Strzemiączko", "Kowadełko", "Rzepka", "Kość gnykowa"], f: "Siedzi w uchu środkowym i ma około 3 milimetrów." },
    { c: "cialo", q: "Który narząd potrafi odrosnąć nawet po utracie dużej części?", a: ["Wątroba", "Serce", "Nerka", "Trzustka"], f: "Wątroba może się odbudować nawet z około jednej czwartej swojej masy." },
    { c: "cialo", q: "Ile mniej więcej razy na dobę bije serce dorosłego człowieka?", a: ["Około 100 tysięcy", "Około 10 tysięcy", "Około 500 tysięcy", "Około miliona"], f: "W ciągu całego życia to ponad 2,5 miliarda uderzeń." },
    { c: "cialo", q: "Ile mniej więcej energii całego organizmu zużywa mózg?", a: ["Około 20%", "Około 2%", "Około 5%", "Około 50%"], f: "A waży tylko około 2% masy ciała." },
    { c: "cialo", q: "Która część ciała nie ma naczyń krwionośnych i pobiera tlen prosto z powietrza?", a: ["Rogówka oka", "Język", "Warga", "Płatek ucha"], f: "Dzięki temu rogówka jest przezroczysta." },

    // ---- Mitologia grecka ----
    { c: "mit", q: "Kto ukradł bogom ogień i dał go ludziom?", a: ["Prometeusz", "Herakles", "Hermes", "Ikar"], f: "Za karę orzeł codziennie wyjadał mu wątrobę, która co noc odrastała." },
    { c: "mit", q: "Który bohater zabił Minotaura w labiryncie?", a: ["Tezeusz", "Perseusz", "Achilles", "Odyseusz"], f: "Z labiryntu wyprowadziła go nić Ariadny." },
    { c: "mit", q: "Kto samym spojrzeniem zamieniał ludzi w kamień?", a: ["Meduza", "Hydra", "Chimera", "Sfinks"], f: "Perseusz ściął jej głowę, patrząc tylko na jej odbicie w tarczy." },
    { c: "mit", q: "Ile prac wykonał Herakles?", a: ["12", "7", "9", "10"], f: "Pierwszą było zabicie lwa nemejskiego." },
    { c: "mit", q: "Jak nazywał się skrzydlaty koń z mitów?", a: ["Pegaz", "Bucefał", "Kentaur", "Cerber"], f: "Według mitu narodził się z krwi Meduzy." },
    { c: "mit", q: "Która bogini wyskoczyła w pełnej zbroi z głowy Zeusa?", a: ["Atena", "Afrodyta", "Hera", "Artemida"], f: "Była boginią mądrości i patronką Aten." },
    { c: "mit", q: "Gdzie był jedyny słaby punkt Achillesa?", a: ["W pięcie", "W kolanie", "W karku", "W łokciu"], f: "Matka zanurzyła go w rzece Styks, trzymając za piętę, więc tylko ona nie była chroniona." },

    // ---- Polscy mordercy ----
    { c: "polmord", q: "Jak nazywano Karola Kota, który w latach 60. atakował ludzi w Krakowie?", a: ["Wampir z Krakowa", "Wampir z Zagłębia", "Skorpion", "Szatan z Piotrkowa"], f: "Gdy go zatrzymano, miał zaledwie 19 lat." },
    { c: "polmord", q: "Kto przyznał się do kilkudziesięciu zabójstw, ale skazano go tylko za jedno?", a: ["Leszek Pękalski", "Karol Kot", "Joachim Knychała", "Mariusz Trynkiewicz"], f: "Nazywano go „Wampirem z Bytowa”. Część przyznań później odwołał." },
    { c: "polmord", q: "Jaki przydomek nadano Joachimowi Knychale, mordercy kobiet ze Śląska?", a: ["Frankenstein", "Skorpion", "Wampir z Bytowa", "Szatan z Piotrkowa"], f: "Nazywano go też „Wampirem z Bytomia”. Stracono go w 1985 roku." },
    { c: "polmord", q: "Jaki przydomek nosi Mariusz Trynkiewicz?", a: ["Szatan z Piotrkowa", "Wampir z Krakowa", "Frankenstein", "Skorpion"], f: "Po odbyciu kary w 2014 roku nie wyszedł na wolność, tylko trafił do zamkniętego ośrodka w Gostyninie." },
    { c: "polmord", q: "Jaki przydomek miał Paweł Tuchlin, który napadał na kobiety na Pomorzu?", a: ["Skorpion", "Frankenstein", "Wampir z Bytowa", "Wampir z Krakowa"], f: "Działał od połowy lat 70. do 1983 roku. Stracono go w 1987 roku." },
    { c: "polmord", q: "Kto w 1922 roku zastrzelił prezydenta Gabriela Narutowicza?", a: ["Eligiusz Niewiadomski", "Stefan Okrzeja", "Ludwik Waryński", "Józef Hauke"], f: "Zrobił to w warszawskiej Zachęcie, zaledwie kilka dni po objęciu urzędu przez prezydenta." },
    { c: "polmord", q: "W którym roku w Polsce ostatni raz wykonano karę śmierci?", a: ["W 1988", "W 1956", "W 1975", "W 1998"], f: "Formalnie karę śmierci zniesiono w 1998 roku." },

    // ---- Elektronika ----
    { c: "elek", q: "Który element przepuszcza prąd tylko w jedną stronę?", a: ["Dioda", "Rezystor", "Kondensator", "Transformator"], f: "Strzałka w symbolu diody pokazuje kierunek przepływu prądu." },
    { c: "elek", q: "Co oznacza skrót LED?", a: ["Dioda elektroluminescencyjna", "Lampa elektryczna długotrwała", "Lekki element diodowy", "Laserowy emiter dźwięku"], f: "Diody LED zużywają kilka razy mniej prądu niż zwykłe żarówki." },
    { c: "elek", q: "Który element elektroniczny gromadzi ładunek elektryczny?", a: ["Kondensator", "Rezystor", "Dioda", "Bezpiecznik"], f: "Kondensatory są w prawie każdym urządzeniu, od ładowarki po komputer." },
    { c: "elek", q: "Jakie napięcie jest w zwykłym gniazdku w Polsce?", a: ["230 V", "110 V", "400 V", "12 V"], f: "400 V to tak zwana „siła”, używana np. w kuchenkach elektrycznych." },
    { c: "elek", q: "Jak nazywa się prawo opisane wzorem U = R · I?", a: ["Prawo Ohma", "Prawo Kirchhoffa", "Prawo Newtona", "Prawo Coulomba"], f: "Opór elektryczny mierzy się w omach, od nazwiska Georga Ohma." },
    { c: "elek", q: "Kto spopularyzował trwałą żarówkę do użytku w domach?", a: ["Thomas Edison", "Nikola Tesla", "Alessandro Volta", "Michael Faraday"], f: "Żarówki budowano już przed nim, ale dopiero jego wersja świeciła długo i była praktyczna." },
    { c: "elek", q: "Jak rozwija się skrót USB?", a: ["Universal Serial Bus", "Ultra Speed Bus", "Unified System Board", "Universal Signal Box"], f: "Pierwsza wersja USB pojawiła się w 1996 roku." },

    // ---- Władca Pierścieni (filmy) ----
    { c: "lotr", q: "Kto niesie Pierścień do Mordoru?", a: ["Frodo Baggins", "Bilbo Baggins", "Aragorn", "Pippin"], f: "Towarzyszy mu wierny ogrodnik Samwise Gamgee." },
    { c: "lotr", q: "Gdzie trzeba wrzucić Pierścień, żeby go zniszczyć?", a: ["Do ognia Góry Przeznaczenia", "Do morza", "Do wieży w Isengardzie", "Do rzeki w Rivendell"], f: "Pierścień można zniszczyć tylko tam, gdzie go wykuto." },
    { c: "lotr", q: "Jak Gollum mówi do Pierścienia?", a: ["„Mój skarbie”", "„Mój klejnocie”", "„Moje złoto”", "„Moja śliczności”"], f: "Zanim stał się Gollumem, nazywał się Sméagol." },
    { c: "lotr", q: "Kto wyreżyserował filmową trylogię „Władca Pierścieni”?", a: ["Peter Jackson", "Steven Spielberg", "James Cameron", "Ridley Scott"], f: "Wszystkie trzy części kręcono w Nowej Zelandii." },
    { c: "lotr", q: "Co woła Gandalf do Balroga na moście w Morii?", a: ["„Nie przejdziesz!”", "„Zginiesz tutaj!”", "„Precz z drogi!”", "„Jestem światłem!”"], f: "Chwilę później spada z Balrogiem w przepaść, wołając „Uciekajcie, głupcy!”." },
    { c: "lotr", q: "Ile Oscarów zdobył „Powrót króla”?", a: ["11", "7", "3", "14"], f: "Wygrał we wszystkich 11 kategoriach, w których był nominowany." },
    { c: "lotr", q: "Kto zagrał Aragorna?", a: ["Viggo Mortensen", "Orlando Bloom", "Sean Bean", "Elijah Wood"], f: "Orlando Bloom grał Legolasa, Sean Bean Boromira, a Elijah Wood Froda." },

    // ---- Instrumenty ----
    { c: "instr", q: "Ile strun ma klasyczna gitara?", a: ["6", "4", "5", "7"], f: "Gitara basowa ma ich zwykle cztery." },
    { c: "instr", q: "Ile klawiszy ma standardowy fortepian?", a: ["88", "76", "96", "100"], f: "52 białe i 36 czarnych." },
    { c: "instr", q: "Do jakiej grupy należy saksofon, choć jest zrobiony z metalu?", a: ["Do dętych drewnianych", "Do dętych blaszanych", "Do strunowych", "Do perkusyjnych"], f: "Dźwięk powstaje w nim dzięki drewnianemu stroikowi, jak w klarnecie." },
    { c: "instr", q: "Który instrument jest największy i gra najniżej w rodzinie skrzypiec?", a: ["Kontrabas", "Wiolonczela", "Altówka", "Tuba"], f: "Gra się na nim na stojąco albo siedząc na wysokim stołku." },
    { c: "instr", q: "Jaki instrument kojarzy się przede wszystkim ze Szkocją?", a: ["Dudy", "Harfa", "Mandolina", "Banjo"], f: "Harfa to z kolei symbol Irlandii. Jest nawet na irlandzkich monetach euro." },
    { c: "instr", q: "Jak nazywa się instrument Aborygenów zrobiony z pnia wydrążonego przez termity?", a: ["Didgeridoo", "Ukulele", "Sitar", "Bandżo"], f: "Grający oddychają tak zwanym oddechem okrężnym, żeby dźwięk się nie urywał." },
    { c: "instr", q: "Gdzie powstało ukulele?", a: ["Na Hawajach", "W Hiszpanii", "W Brazylii", "W Japonii"], f: "Wzorowano je na małej gitarze przywiezionej przez portugalskich imigrantów." }
  ]
};
