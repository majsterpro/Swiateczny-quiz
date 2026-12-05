// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria (wiedza, geo, pop, imp), q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { wiedza: "Wiedza ogólna", geo: "Świat", pop: "Popkultura", imp: "Imprezowe" },
  QUESTIONS: [
    { c: "wiedza", q: "Ile nóg ma pająk?", a: ["8", "6", "10", "12"], f: "Owady mają 6 nóg, więc pająk nie jest owadem, tylko pajęczakiem." },
    { c: "wiedza", q: "Która kość jest najdłuższa w ludzkim ciele?", a: ["Kość udowa", "Kość piszczelowa", "Kość ramienna", "Kość strzałkowa"], f: "Kość udowa to mniej więcej jedna czwarta wzrostu człowieka." },
    { c: "wiedza", q: "Ile stopni Fahrenheita ma wrząca woda na poziomie morza?", a: ["212", "100", "180", "232"], f: "Woda zamarza w 32°F, a wrze w 212°F." },
    { c: "wiedza", q: "W jakiej miejscowości urodził się Fryderyk Chopin?", a: ["W Żelazowej Woli", "W Warszawie", "W Krakowie", "W Paryżu"], f: "Zmarł w Paryżu, a jego serce spoczywa w kościele Świętego Krzyża w Warszawie." },
    { c: "wiedza", q: "Jaki jest największy narząd człowieka?", a: ["Skóra", "Wątroba", "Płuca", "Mózg"], f: "Skóra dorosłego człowieka ma około 2 metrów kwadratowych." },
    { c: "geo", q: "Przez ile stref czasowych rozciąga się Rosja?", a: ["11", "7", "9", "13"], f: "Gdy w Kaliningradzie jest wieczór, na Kamczatce jest już ranek następnego dnia." },
    { c: "geo", q: "Jaka jest stolica Turcji?", a: ["Ankara", "Stambuł", "Izmir", "Antalya"], f: "Stambuł jest największym miastem, ale stolicą od 1923 roku jest Ankara." },
    { c: "geo", q: "W którym kraju leży Machu Picchu?", a: ["W Peru", "W Meksyku", "W Chile", "W Boliwii"], f: "To miasto Inków zbudowane w XV wieku wysoko w Andach." },
    { c: "geo", q: "Który kraj ma najwięcej jezior na świecie?", a: ["Kanada", "Finlandia", "Rosja", "USA"], f: "W Kanadzie jest więcej jezior niż we wszystkich pozostałych krajach razem wziętych." },
    { c: "geo", q: "Jak nazywa się najwyższy wodospad świata?", a: ["Salto Ángel", "Niagara", "Wodospad Wiktorii", "Iguazú"], f: "Leży w Wenezueli i ma prawie kilometr wysokości." },
    { c: "pop", q: "W jakim mieście mieszkają Simpsonowie?", a: ["Springfield", "Shelbyville", "Quahog", "South Park"], f: "Twórcy celowo nie zdradzają, w którym stanie leży to Springfield." },
    { c: "pop", q: "Kto w filmie mówi słynne „I'll be back”?", a: ["Terminator", "Rambo", "Rocky", "RoboCop"], f: "Arnold Schwarzenegger powiedział to w „Terminatorze” z 1984 roku." },
    { c: "pop", q: "Jak nazywa się przyjaciel i pomocnik Sherlocka Holmesa?", a: ["Doktor Watson", "Kapitan Hastings", "Inspektor Lestrade", "Profesor Moriarty"], f: "Moriarty to największy wróg Holmesa, a Hastings pomaga Herkulesowi Poirot." },
    { c: "pop", q: "Z jakiego kraju pochodzi zespół ABBA?", a: ["Ze Szwecji", "Z Norwegii", "Z Danii", "Z Finlandii"], f: "Wygrali Eurowizję w 1974 roku piosenką „Waterloo”." },
    { c: "pop", q: "Jak ma na imię bałwanek z „Krainy lodu”?", a: ["Olaf", "Sven", "Kristoff", "Hans"], f: "Sven to renifer, Kristoff jego właściciel, a Hans okazuje się czarnym charakterem." },
    { c: "imp", q: "Jakiego koloru jest skóra niedźwiedzia polarnego pod białym futrem?", a: ["Czarna", "Biała", "Różowa", "Szara"], f: "Czarna skóra lepiej pochłania ciepło, a futro jest w rzeczywistości przezroczyste." },
    { c: "imp", q: "Co jest najstarsze?", a: ["Uniwersytet Oksfordzki", "Imperium Azteków", "Big Ben", "Wieża Eiffla"], f: "W Oksfordzie uczono już około 1096 roku, a stolicę Azteków założono około 1325 roku." },
    { c: "imp", q: "Ile mniej więcej leci światło ze Słońca do Ziemi?", a: ["Około 8 minut", "Około 8 sekund", "Około godziny", "Około doby"], f: "Gdyby Słońce nagle zgasło, przez 8 minut nic byśmy nie zauważyli." },
    { c: "imp", q: "Jakie zwierzę jest na fladze Walii?", a: ["Smok", "Lew", "Jednorożec", "Orzeł"], f: "Czerwony smok to symbol Walii od setek lat." },
    { c: "imp", q: "W którym z tych krajów jest kilka razy więcej owiec niż ludzi?", a: ["W Nowej Zelandii", "W Wielkiej Brytanii", "W Holandii", "W Japonii"], f: "Na jednego Nowozelandczyka przypada mniej więcej pięć owiec." }
  ]
};
