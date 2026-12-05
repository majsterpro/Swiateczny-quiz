// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria (wiedza, geo, pop, imp), q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { wiedza: "Wiedza ogólna", geo: "Świat", pop: "Popkultura", imp: "Imprezowe" },
  QUESTIONS: [
    // ---- Wiedza ogólna ----
    { c: "wiedza", q: "Ile wynosi suma kątów w trójkącie?", a: ["180°", "360°", "90°", "270°"], f: "W każdym czworokącie suma kątów to 360°." },
    { c: "wiedza", q: "Jaki ptak jest symbolem pokoju?", a: ["Gołąb", "Orzeł", "Łabędź", "Bocian"], f: "Słynnego gołębia pokoju narysował Pablo Picasso w 1949 roku." },
    { c: "wiedza", q: "Ile chromosomów ma zdrowy człowiek?", a: ["46", "23", "48", "44"], f: "To 23 pary: połowa od mamy, połowa od taty." },
    { c: "wiedza", q: "Kto stworzył teorię względności?", a: ["Albert Einstein", "Isaac Newton", "Nikola Tesla", "Mikołaj Kopernik"], f: "Słynny wzór E = mc² pochodzi z 1905 roku." },
    { c: "wiedza", q: "Która planeta Układu Słonecznego jest największa?", a: ["Jowisz", "Saturn", "Neptun", "Uran"], f: "Zmieściłoby się w nim ponad 1300 Ziem." },

    // ---- Świat ----
    { c: "geo", q: "Które miasto pełni funkcję stolicy Szwajcarii?", a: ["Berno", "Zurych", "Genewa", "Bazylea"], f: "Formalnie Szwajcaria nie ma stolicy: Berno nazywa się „miastem federalnym”." },
    { c: "geo", q: "W którym kraju leży Transylwania?", a: ["W Rumunii", "Na Węgrzech", "W Bułgarii", "W Serbii"], f: "To tam rozgrywa się część powieści „Drakula”." },
    { c: "geo", q: "Jak nazywa się najwyższa góra Afryki?", a: ["Kilimandżaro", "Mount Kenya", "Ruwenzori", "Tubkal"], f: "Kilimandżaro leży w Tanzanii i ma 5895 m wysokości." },
    { c: "geo", q: "Ile województw ma Polska?", a: ["16", "14", "18", "49"], f: "Tak jest od 1999 roku. Wcześniej województw było 49." },
    { c: "geo", q: "Przez które miasto przepływa Tamiza?", a: ["Przez Londyn", "Przez Dublin", "Przez Edynburg", "Przez Manchester"], f: "Nad Tamizą stoją między innymi Tower Bridge i Big Ben." },

    // ---- Popkultura ----
    { c: "pop", q: "Kto zagrał Jacka w „Titanicu”?", a: ["Leonardo DiCaprio", "Brad Pitt", "Matt Damon", "Johnny Depp"], f: "Film zdobył 11 Oscarów." },
    { c: "pop", q: "Jak ma na imię najlepszy przyjaciel SpongeBoba?", a: ["Patryk", "Skalmar", "Pan Krab", "Plankton"], f: "Patryk jest rozgwiazdą i mieszka pod kamieniem." },
    { c: "pop", q: "Który zespół nagrał „Wonderwall”?", a: ["Oasis", "Blur", "Coldplay", "Radiohead"], f: "Piosenka z 1995 roku to jeden z najbardziej znanych utworów brytyjskiego popu." },
    { c: "pop", q: "Ile kolorów ma klasyczna kostka Rubika?", a: ["6", "4", "8", "9"], f: "Wymyślił ją węgierski architekt Ernő Rubik w 1974 roku." },
    { c: "pop", q: "Jak ma na imię dziewczyna Myszki Miki?", a: ["Minnie", "Daisy", "Klarabella", "Mulan"], f: "Daisy to dziewczyna Kaczora Donalda." },

    // ---- Imprezowe ----
    { c: "imp", q: "Które zwierzę śpi tak, że połowa jego mózgu cały czas czuwa?", a: ["Delfin", "Kot", "Pies", "Koń"], f: "Delfin musi pamiętać o wypływaniu po powietrze, więc śpi „na zmianę” półkulami." },
    { c: "imp", q: "U której ryby to samiec „rodzi” młode?", a: ["U konika morskiego", "U rekina", "U węgorza", "U płaszczki"], f: "Samica składa jaja do torby samca, a on nosi je aż do wyklucia." },
    { c: "imp", q: "Która budowla latem jest o kilkanaście centymetrów wyższa niż zimą?", a: ["Wieża Eiffla", "Big Ben", "Koloseum", "Piramida Cheopsa"], f: "Metal rozszerza się w cieple, więc wieża „rośnie” w upały." },
    { c: "imp", q: "Jaki kolor miały marchewki, zanim stały się pomarańczowe?", a: ["Fioletowy", "Czerwony", "Niebieski", "Biały"], f: "Pomarańczowe odmiany rozpowszechnili Holendrzy w XVII wieku. Wcześniej były fioletowe i żółte." },
    { c: "imp", q: "Czego jest więcej?", a: ["Drzew na Ziemi", "Gwiazd w Drodze Mlecznej", "Mniej więcej tyle samo", "Nie da się tego oszacować"], f: "Drzew jest około 3 bilionów, a gwiazd w naszej galaktyce 100–400 miliardów." }
  ]
};
