// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria (wiedza, geo, pop, imp), q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { wiedza: "Wiedza ogólna", geo: "Świat", pop: "Popkultura", imp: "Imprezowe" },
  QUESTIONS: [
    // ---- Wiedza ogólna ----
    { c: "wiedza", q: "Ile kości ma dorosły człowiek?", a: ["206", "186", "226", "256"], f: "Noworodek ma ich około 300, ale z wiekiem część się zrasta." },
    { c: "wiedza", q: "Jaki pierwiastek ma symbol „Au”?", a: ["Złoto", "Srebro", "Glin", "Argon"], f: "Symbol pochodzi od łacińskiego słowa aurum." },
    { c: "wiedza", q: "Która planeta jest najbliżej Słońca?", a: ["Merkury", "Wenus", "Mars", "Ziemia"], f: "Rok na Merkurym trwa tylko 88 ziemskich dni." },
    { c: "wiedza", q: "Ile serc ma ośmiornica?", a: ["Trzy", "Jedno", "Dwa", "Osiem"], f: "Dwa pompują krew przez skrzela, trzecie do reszty ciała. A krew ma niebieską." },
    { c: "wiedza", q: "Kto namalował „Damę z gronostajem”?", a: ["Leonardo da Vinci", "Rafael", "Rembrandt", "Jan Matejko"], f: "Obraz można zobaczyć w Muzeum Książąt Czartoryskich w Krakowie." },
    { c: "wiedza", q: "W którym roku człowiek pierwszy raz stanął na Księżycu?", a: ["1969", "1961", "1972", "1959"], f: "Neil Armstrong zrobił to podczas misji Apollo 11." },
    { c: "wiedza", q: "Jaki naturalny minerał jest najtwardszy?", a: ["Diament", "Kwarc", "Korund", "Topaz"], f: "W skali twardości Mohsa diament ma najwyższą ocenę, 10." },
    { c: "wiedza", q: "Ile wynosi pierwiastek kwadratowy ze 144?", a: ["12", "14", "11", "16"], f: "12 × 12 = 144, czyli tuzin tuzinów, zwany grosem." },
    { c: "wiedza", q: "Kto napisał „Pana Tadeusza”?", a: ["Adam Mickiewicz", "Juliusz Słowacki", "Henryk Sienkiewicz", "Bolesław Prus"], f: "Epopeja ukazała się w 1834 roku w Paryżu." },
    { c: "wiedza", q: "Jaki gaz rośliny pobierają z powietrza do fotosyntezy?", a: ["Dwutlenek węgla", "Tlen", "Azot", "Hel"], f: "Tlen jest produktem ubocznym fotosyntezy." },
    { c: "wiedza", q: "Ile minut ma doba?", a: ["1440", "1240", "1600", "3600"], f: "24 godziny × 60 minut. A sekund jest 86 400." },
    { c: "wiedza", q: "Maria Skłodowska-Curie dostała Nagrodę Nobla z fizyki i z…", a: ["Chemii", "Medycyny", "Literatury", "Pokojowej"], f: "Była pierwszą osobą z dwoma Noblami: w 1903 i 1911 roku." },

    // ---- Świat ----
    { c: "geo", q: "Jaka jest stolica Australii?", a: ["Canberra", "Sydney", "Melbourne", "Perth"], f: "Canberrę zbudowano jako kompromis, bo Sydney i Melbourne nie mogły się dogadać." },
    { c: "geo", q: "Jaka jest najdłuższa rzeka w Polsce?", a: ["Wisła", "Odra", "Warta", "Bug"], f: "Wisła ma ponad 1000 km i płynie od Beskidów do Bałtyku." },
    { c: "geo", q: "Który kraj ma najwięcej mieszkańców na świecie?", a: ["Indie", "Chiny", "USA", "Indonezja"], f: "Według ONZ Indie wyprzedziły Chiny w 2023 roku." },
    { c: "geo", q: "Jaki jest najwyższy szczyt w Polsce?", a: ["Rysy", "Śnieżka", "Giewont", "Babia Góra"], f: "Polski wierzchołek Rysów ma 2499 m n.p.m." },
    { c: "geo", q: "Z iloma państwami graniczy Polska?", a: ["7", "5", "6", "8"], f: "Niemcy, Czechy, Słowacja, Ukraina, Białoruś, Litwa i Rosja." },
    { c: "geo", q: "Jakie jest najmniejsze państwo świata?", a: ["Watykan", "Monako", "San Marino", "Liechtenstein"], f: "Watykan ma niecały kilometr kwadratowy powierzchni." },
    { c: "geo", q: "Jaka jest waluta Japonii?", a: ["Jen", "Juan", "Won", "Ringgit"], f: "Juan to waluta Chin, a won Korei." },
    { c: "geo", q: "Który ocean jest największy?", a: ["Spokojny", "Atlantycki", "Indyjski", "Arktyczny"], f: "Ocean Spokojny zajmuje mniej więcej jedną trzecią powierzchni Ziemi." },
    { c: "geo", q: "W jakim mieście stoi Krzywa Wieża?", a: ["W Pizie", "W Rzymie", "We Florencji", "W Wenecji"], f: "Zaczęła się przechylać już w trakcie budowy, w XII wieku." },
    { c: "geo", q: "Na którym kontynencie jest najwięcej państw?", a: ["W Afryce", "W Azji", "W Europie", "W Ameryce Południowej"], f: "Afryka ma 54 państwa." },
    { c: "geo", q: "Jaka jest stolica Kanady?", a: ["Ottawa", "Toronto", "Vancouver", "Montreal"], f: "Toronto jest największym miastem, ale stolicą jest Ottawa." },
    { c: "geo", q: "W którym morzu woda jest tak słona, że można się w niej unosić bez wysiłku?", a: ["W Morzu Martwym", "W Morzu Czerwonym", "W Morzu Kaspijskim", "W Morzu Egejskim"], f: "Jego brzeg to najniżej położony ląd na Ziemi, ponad 400 m poniżej poziomu morza." },

    // ---- Popkultura ----
    { c: "pop", q: "Jak nazywa się kawiarnia, w której przesiadują bohaterowie „Przyjaciół”?", a: ["Central Perk", "Central Park Café", "Monica's", "The Coffee Bean"], f: "Nazwa to gra słów: Central Park i „perk” (pobudzenie po kawie)." },
    { c: "pop", q: "Jak nazywa się szkoła magii, do której chodzi Harry Potter?", a: ["Hogwart", "Durmstrang", "Beauxbatons", "Ilvermorny"], f: "Pozostałe trzy to też szkoły magii z tego samego świata." },
    { c: "pop", q: "Który zespół nagrał „Bohemian Rhapsody”?", a: ["Queen", "The Beatles", "ABBA", "Led Zeppelin"], f: "Utwór z 1975 roku trwa prawie 6 minut i nie ma klasycznego refrenu." },
    { c: "pop", q: "Ile Pierścieni Władzy dostali krasnoludowie we „Władcy Pierścieni”?", a: ["Siedem", "Dziewięć", "Trzy", "Jeden"], f: "Trzy dla elfów, siedem dla krasnoludów, dziewięć dla ludzi i Jedyny dla Saurona." },
    { c: "pop", q: "Jak nazywa się żółty Pokémon, który towarzyszy Ashowi?", a: ["Pikachu", "Psyduck", "Bulbasaur", "Jigglypuff"], f: "Psyduck też jest żółty, ale głównie boli go głowa." },
    { c: "pop", q: "Kto jest autorem sagi o Wiedźminie?", a: ["Andrzej Sapkowski", "Stanisław Lem", "Jacek Dukaj", "Jarosław Grzędowicz"], f: "Pierwsze opowiadanie o Geralcie ukazało się w 1986 roku w „Fantastyce”." },
    { c: "pop", q: "W której grze buduje się z bloków i ucieka przed creeperami?", a: ["Minecraft", "Roblox", "Terraria", "Fortnite"], f: "Minecraft to najlepiej sprzedająca się gra wideo w historii." },
    { c: "pop", q: "Jak ma na imię brat Mario z gier Nintendo?", a: ["Luigi", "Wario", "Toad", "Yoshi"], f: "Luigi jest wyższy, nosi zielony strój i jest młodszym bratem." },
    { c: "pop", q: "Jak nazywa się statek kapitana Jacka Sparrowa?", a: ["Czarna Perła", "Latający Holender", "Zemsta Królowej Anny", "Sokół Millennium"], f: "Sokół Millennium to statek Hana Solo z „Gwiezdnych wojen”." },
    { c: "pop", q: "Kto śpiewa „Shape of You”?", a: ["Ed Sheeran", "Justin Bieber", "Shawn Mendes", "Harry Styles"], f: "Piosenka z 2017 roku była jedną z najczęściej odtwarzanych w historii Spotify." },
    { c: "pop", q: "Ile sezonów ma serial „Gra o tron”?", a: ["8", "6", "7", "10"], f: "Serial był emitowany w latach 2011–2019." },
    { c: "pop", q: "Jak ma na imię ukochana Shreka?", a: ["Fiona", "Roszpunka", "Bella", "Elsa"], f: "Za dnia jest księżniczką, a po zachodzie słońca zamienia się w ogrzycę." },

    // ---- Imprezowe ----
    { c: "imp", q: "Czego boi się osoba z arachibutyrofobią?", a: ["Że masło orzechowe przyklei się jej do podniebienia", "Pająków", "Długich słów", "Klaunów"], f: "Strach przed długimi słowami ma, oczywiście, bardzo długą nazwę: hipopotomonstroseskwipedaliofobia." },
    { c: "imp", q: "Które zwierzę, jako jedno z niewielu ssaków, nie potrafi skakać?", a: ["Słoń", "Kangur", "Koń", "Kot"], f: "Słoń zawsze trzyma przynajmniej jedną nogę na ziemi, nawet gdy szybko idzie." },
    { c: "imp", q: "Ile mniej więcej razy dziennie mruga człowiek?", a: ["Około 15–20 tysięcy", "Około 500", "Około 2 tysięcy", "Około 100 tysięcy"], f: "To kilkanaście mrugnięć na minutę, gdy nie śpimy." },
    { c: "imp", q: "Które zwierzę ma odciski palców prawie nie do odróżnienia od ludzkich?", a: ["Koala", "Szympans", "Panda", "Wydra"], f: "Podobno nawet pod mikroskopem trudno je odróżnić od naszych." },
    { c: "imp", q: "Ile trwała najkrótsza wojna w historii, między Wielką Brytanią a Zanzibarem w 1896 roku?", a: ["Około 40 minut", "6 godzin", "3 dni", "2 tygodnie"], f: "Zanzibar poddał się po niecałej godzinie ostrzału." },
    { c: "imp", q: "Który z tych owoców jest według botaników jagodą?", a: ["Banan", "Truskawka", "Malina", "Wiśnia"], f: "Truskawka i malina wcale nie są jagodami, a banan, pomidor i ogórek tak." },
    { c: "imp", q: "Jakie jest narodowe zwierzę Szkocji?", a: ["Jednorożec", "Lew", "Jeleń", "Orzeł"], f: "Jednorożec jest w szkockim herbie od XV wieku." },
    { c: "imp", q: "Które zwierzę robi kupy w kształcie kostek?", a: ["Wombat", "Kangur", "Koala", "Dziobak"], f: "Wombaty układają je na kamieniach, żeby oznaczyć teren. Kostki się nie toczą." },
    { c: "imp", q: "Gdzie wymyślono pizzę hawajską?", a: ["W Kanadzie", "Na Hawajach", "W USA", "We Włoszech"], f: "Wymyślił ją w 1962 roku Sam Panopoulos, Grek prowadzący restaurację w Ontario." },
    { c: "imp", q: "Jak długo pamięta złota rybka według badań?", a: ["Nawet kilka miesięcy", "3 sekundy", "Około minuty", "Jeden dzień"], f: "Historia o 3-sekundowej pamięci to mit. Rybki da się nawet tresować." },
    { c: "imp", q: "Co oznacza słowo „hipopotam” w tłumaczeniu z greki?", a: ["Koń rzeczny", "Wielka świnia", "Gruby słoń", "Wodny byk"], f: "Hippos to koń, a potamos to rzeka." },
    { c: "imp", q: "Jaką część życia człowiek przesypia?", a: ["Około jednej trzeciej", "Około połowy", "Około jednej dziesiątej", "Około jednej piątej"], f: "Przy 80 latach życia to mniej więcej 26 lat snu." }
  ]
};
