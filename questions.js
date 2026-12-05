// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria, q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { bajki: "Bajki", mat: "Matematyka", fiz: "Fizyka", swiat: "Ciekawostki ze świata", staro: "Starożytność", kuch: "Kuchnie świata" },
  QUESTIONS: [
    // ---- Bajki ----
    { c: "bajki", q: "Który przyjaciel Kubusia Puchatka jest smutnym osiołkiem?", a: ["Kłapouchy", "Prosiaczek", "Królik", "Mała Mi"], f: "Kłapouchy wiecznie gubi swój ogon. Mała Mi to postać z Muminków." },
    { c: "bajki", q: "Co zgubiła Kopciuszek, uciekając z balu?", a: ["Pantofelek", "Koronę", "Rękawiczkę", "Naszyjnik"], f: "U Perraulta pantofelek był szklany, a u braci Grimm złoty." },
    { c: "bajki", q: "Ilu krasnoludków mieszkało z Królewną Śnieżką?", a: ["Siedmiu", "Pięciu", "Sześciu", "Dziewięciu"], f: "W filmie Disneya z 1937 roku każdy dostał swoje imię, np. Gburek i Apsik." },
    { c: "bajki", q: "Jak ma na imię pies z kultowej polskiej kreskówki ze studia w Bielsku-Białej?", a: ["Reksio", "Filemon", "Pankracy", "Burek"], f: "Pierwszy odcinek powstał w 1967 roku. Filemon to kot z innej polskiej kreskówki." },
    { c: "bajki", q: "Jak mają na imię dwaj chłopcy podróżujący dookoła świata w polskiej kreskówce?", a: ["Bolek i Lolek", "Jacek i Placek", "Tytus i Romek", "Wacek i Felek"], f: "Jacek i Placek to bohaterowie książki Makuszyńskiego „O dwóch takich, co ukradli księżyc”." },
    { c: "bajki", q: "Jakie zwierzę jest sumieniem Pinokia w filmie Disneya?", a: ["Świerszcz", "Kot", "Lis", "Złota rybka"], f: "Lis i kot to oszuści, którzy wpędzają Pinokia w kłopoty." },
    { c: "bajki", q: "Jak ma na imię Mała Syrenka z filmu Disneya?", a: ["Ariel", "Roszpunka", "Bella", "Aurora"], f: "Film powstał na podstawie baśni Andersena z 1837 roku." },
    { c: "bajki", q: "Kto napisał baśń „Brzydkie kaczątko”?", a: ["Hans Christian Andersen", "Bracia Grimm", "Charles Perrault", "Ezop"], f: "Andersen był Duńczykiem i napisał ponad 150 baśni." },
    { c: "bajki", q: "Kto wymyślił Muminki?", a: ["Tove Jansson", "Astrid Lindgren", "Selma Lagerlöf", "Maria Konopnicka"], f: "Tove Jansson była Finką, ale pisała po szwedzku." },
    { c: "bajki", q: "Jak nazywa się zły czarownik, który poluje na Smerfy?", a: ["Gargamel", "Klakier", "Ważniak", "Papa Smerf"], f: "Klakier to jego kot, a Ważniak i Papa Smerf to Smerfy." },

    // ---- Matematyka ----
    { c: "mat", q: "Ile to jest 7 × 8?", a: ["56", "54", "63", "48"], f: "Łatwo zapamiętać: 5, 6, 7, 8, czyli 56 = 7 × 8." },
    { c: "mat", q: "Ile w przybliżeniu wynosi liczba π?", a: ["3,14", "2,72", "1,41", "3,41"], f: "2,72 to liczba e, a 1,41 to pierwiastek z 2." },
    { c: "mat", q: "Ile to jest 2 do potęgi 10?", a: ["1024", "1000", "512", "2048"], f: "Dlatego kilobajt przez lata oznaczał 1024 bajty." },
    { c: "mat", q: "Która z tych liczb jest pierwsza?", a: ["17", "21", "27", "51"], f: "51 tylko wygląda na pierwszą, bo 51 = 3 × 17." },
    { c: "mat", q: "Ile przekątnych ma sześciokąt?", a: ["9", "6", "12", "8"], f: "Wzór na liczbę przekątnych to n × (n − 3) / 2, czyli 6 × 3 / 2 = 9." },
    { c: "mat", q: "Ile to jest połowa z jednej czwartej?", a: ["1/8", "1/6", "1/2", "3/4"], f: "1/2 × 1/4 = 1/8." },
    { c: "mat", q: "Jak nazywa się najdłuższy bok trójkąta prostokątnego?", a: ["Przeciwprostokątna", "Przyprostokątna", "Wysokość", "Środkowa"], f: "Z twierdzenia Pitagorasa: a² + b² = c², gdzie c to przeciwprostokątna." },
    { c: "mat", q: "Ile to jest 4! (cztery silnia)?", a: ["24", "16", "10", "12"], f: "4! = 1 × 2 × 3 × 4 = 24." },
    { c: "mat", q: "Jakie pole ma kwadrat o boku 5 cm?", a: ["25 cm²", "20 cm²", "10 cm²", "125 cm²"], f: "20 cm to jego obwód, a 125 cm³ to objętość sześcianu o tym boku." },
    { c: "mat", q: "Ile zer ma milion?", a: ["6", "5", "7", "9"], f: "Miliard ma 9 zer, a polski bilion aż 12." },

    // ---- Fizyka ----
    { c: "fiz", q: "W jakiej jednostce mierzy się siłę?", a: ["W niutonach", "W dżulach", "W watach", "W paskalach"], f: "Dżul to jednostka energii, wat mocy, a paskal ciśnienia." },
    { c: "fiz", q: "Ile w przybliżeniu wynosi prędkość światła w próżni?", a: ["300 000 km/s", "300 km/s", "3000 km/s", "30 000 km/s"], f: "Światło okrążyłoby Ziemię w ciągu sekundy ponad 7 razy." },
    { c: "fiz", q: "Kto sformułował trzy zasady dynamiki?", a: ["Isaac Newton", "Galileusz", "Albert Einstein", "Archimedes"], f: "Newton opisał je w 1687 roku w dziele „Principia”." },
    { c: "fiz", q: "Ile stopni Celsjusza ma zero absolutne?", a: ["−273,15", "−100", "0", "−459,67"], f: "−459,67 to zero absolutne w stopniach Fahrenheita. Zimniej już być nie może." },
    { c: "fiz", q: "Co mierzy amperomierz?", a: ["Natężenie prądu", "Napięcie", "Opór", "Moc"], f: "Napięcie mierzy woltomierz, a opór omomierz." },
    { c: "fiz", q: "Dlaczego niebo jest niebieskie?", a: ["Bo powietrze najmocniej rozprasza światło niebieskie", "Bo odbija się w nim ocean", "Bo tlen ma niebieski kolor", "Bo ozon świeci na niebiesko"], f: "To zjawisko to rozpraszanie Rayleigha. Wieczorem światło idzie dłuższą drogą, dlatego zachody są czerwone." },
    { c: "fiz", q: "Co spadnie szybciej w próżni: młotek czy piórko?", a: ["Spadną w tym samym czasie", "Młotek", "Piórko", "To zależy od wysokości"], f: "Astronauta David Scott pokazał to na Księżycu w 1971 roku." },
    { c: "fiz", q: "Jak nazywa się zmiana kierunku światła przy przejściu z powietrza do wody?", a: ["Załamanie", "Odbicie", "Dyfrakcja", "Polaryzacja"], f: "Dlatego łyżeczka w szklance wody wygląda na złamaną." },
    { c: "fiz", q: "W jakiej temperaturze wrze woda wysoko w górach w porównaniu z nadmorskim miastem?", a: ["W niższej", "W wyższej", "W tej samej", "To zależy od pory roku"], f: "Na szczycie Mount Everestu woda wrze w około 70°C, bo ciśnienie jest tam dużo niższe." },
    { c: "fiz", q: "Która cząstka ma ładunek ujemny?", a: ["Elektron", "Proton", "Neutron", "Foton"], f: "Proton ma ładunek dodatni, a neutron i foton nie mają ładunku." },

    // ---- Ciekawostki ze świata ----
    { c: "swiat", q: "W którym kraju jest więcej piramid niż w Egipcie?", a: ["W Sudanie", "W Meksyku", "W Peru", "W Chinach"], f: "Sudańskie piramidy zbudowali władcy Kusz. Są mniejsze, ale jest ich ponad 200." },
    { c: "swiat", q: "W którym mieście jeżdżą słynne czarne taksówki, tzw. black cabs?", a: ["W Londynie", "W Paryżu", "W Nowym Jorku", "W Berlinie"], f: "Londyńscy taksówkarze muszą zdać egzamin „The Knowledge” z tysięcy ulic." },
    { c: "swiat", q: "Ile języków urzędowych ma Szwajcaria?", a: ["4", "2", "3", "5"], f: "Niemiecki, francuski, włoski i retoromański." },
    { c: "swiat", q: "W którym z tych krajów jeździ się lewą stroną drogi?", a: ["W Japonii", "W Niemczech", "We Włoszech", "W Hiszpanii"], f: "Lewostronny ruch jest też m.in. w Wielkiej Brytanii, Australii i Indiach." },
    { c: "swiat", q: "Flaga którego kraju nie jest prostokątem?", a: ["Nepalu", "Japonii", "Kanady", "Brazylii"], f: "Flaga Nepalu składa się z dwóch trójkątów ułożonych jeden na drugim." },
    { c: "swiat", q: "W jakim kraju stoi Stonehenge?", a: ["W Anglii", "W Irlandii", "We Francji", "W Szkocji"], f: "Kamienny krąg ma około 5000 lat, a jego przeznaczenie wciąż budzi spory." },
    { c: "swiat", q: "Gdzie obchodzi się Día de Muertos z kolorowymi czaszkami?", a: ["W Meksyku", "W Hiszpanii", "W Brazylii", "W Argentynie"], f: "To radosne święto pamięci o zmarłych, obchodzone na początku listopada." },
    { c: "swiat", q: "Ilu mniej więcej ludzi mieszka na Ziemi?", a: ["Ponad 8 miliardów", "Około 6 miliardów", "Około 10 miliardów", "Około 4 miliardów"], f: "Według ONZ granicę 8 miliardów przekroczyliśmy w listopadzie 2022 roku." },
    { c: "swiat", q: "Czy Wielki Mur Chiński widać gołym okiem z Księżyca?", a: ["Nie", "Tak", "Tylko w nocy", "Tylko zimą"], f: "To popularny mit. Mur jest zbyt wąski, trudno go dostrzec nawet z niskiej orbity." },
    { c: "swiat", q: "Która stolica ma bardzo długą ceremonialną nazwę, a lokalnie mówi się na nią Krung Thep?", a: ["Bangkok", "Hanoi", "Dżakarta", "Manila"], f: "Pełna nazwa stolicy Tajlandii ma ponad 160 liter w zapisie łacińskim." },

    // ---- Starożytność ----
    { c: "staro", q: "Kto był pierwszym cesarzem rzymskim?", a: ["Oktawian August", "Juliusz Cezar", "Neron", "Kaligula"], f: "Juliusz Cezar był dyktatorem, ale nigdy nie został cesarzem." },
    { c: "staro", q: "W jakim kraju powstały igrzyska olimpijskie?", a: ["W Grecji", "We Włoszech", "W Egipcie", "W Persji"], f: "Pierwsze igrzyska w Olimpii odbyły się według tradycji w 776 roku p.n.e." },
    { c: "staro", q: "Jak nazywano władców starożytnego Egiptu?", a: ["Faraonami", "Cesarzami", "Szachami", "Kalifami"], f: "Słowo „faraon” oznaczało pierwotnie „wielki dom”, czyli pałac." },
    { c: "staro", q: "Które miasto zasypał wybuch Wezuwiusza w 79 roku?", a: ["Pompeje", "Rzym", "Ateny", "Kartaginę"], f: "Popiół tak dobrze zachował miasto, że widać w nim nawet napisy na ścianach." },
    { c: "staro", q: "Jakim pismem posługiwali się starożytni Egipcjanie?", a: ["Hieroglifami", "Pismem klinowym", "Runami", "Alfabetem łacińskim"], f: "Pismem klinowym pisano w Mezopotamii, a runami w Skandynawii." },
    { c: "staro", q: "Kto według legendy założył Rzym?", a: ["Romulus", "Juliusz Cezar", "Eneasz", "Herkules"], f: "Romulus i jego brat Remus mieli zostać wykarmieni przez wilczycę." },
    { c: "staro", q: "Który z siedmiu cudów świata starożytnego przetrwał do dziś?", a: ["Piramida Cheopsa", "Kolos Rodyjski", "Latarnia na Faros", "Wiszące Ogrody Semiramidy"], f: "Jest też najstarszym z siedmiu cudów, ma około 4500 lat." },
    { c: "staro", q: "Który wódz z Kartaginy przeprawił się przez Alpy ze słoniami?", a: ["Hannibal", "Spartakus", "Leonidas", "Attyla"], f: "Zrobił to w 218 roku p.n.e., żeby zaatakować Rzym od północy." },
    { c: "staro", q: "Którego greckiego filozofa skazano na wypicie cykuty?", a: ["Sokratesa", "Platona", "Arystotelesa", "Pitagorasa"], f: "Sokrates zmarł w 399 roku p.n.e. Jego myśli znamy głównie z pism Platona." },
    { c: "staro", q: "Jakim językiem mówili starożytni Rzymianie?", a: ["Łaciną", "Greką", "Aramejskim", "Etruskim"], f: "Z łaciny wywodzą się m.in. włoski, hiszpański, francuski i rumuński." },

    // ---- Kuchnie świata ----
    { c: "kuch", q: "Jak nazywa się japońskie danie z cienkich plastrów surowej ryby, podawane bez ryżu?", a: ["Sashimi", "Sushi", "Ramen", "Tempura"], f: "Sushi zawsze zawiera ryż, a sashimi to sama ryba." },
    { c: "kuch", q: "Z jakiego kraju pochodzi paella?", a: ["Z Hiszpanii", "Z Włoch", "Z Portugalii", "Z Meksyku"], f: "Pochodzi z okolic Walencji, a jej nazwa to po prostu nazwa patelni." },
    { c: "kuch", q: "Jaki jest główny składnik hummusu?", a: ["Ciecierzyca", "Soczewica", "Fasola", "Groch"], f: "Do ciecierzycy dodaje się pastę sezamową tahini, czosnek i cytrynę." },
    { c: "kuch", q: "Z czego robi się guacamole?", a: ["Z awokado", "Z ogórka", "Z cukinii", "Z zielonego groszku"], f: "Przepis pochodzi z Meksyku, z czasów Azteków." },
    { c: "kuch", q: "Jak nazywa się włoski deser z biszkoptów nasączonych kawą i kremu z mascarpone?", a: ["Tiramisu", "Panna cotta", "Cannoli", "Gelato"], f: "„Tiramisù” znaczy po włosku „podnieś mnie”." },
    { c: "kuch", q: "Z jakiego kraju pochodzi gulasz?", a: ["Z Węgier", "Z Czech", "Z Austrii", "Z Polski"], f: "Słowo „gulyás” oznacza po węgiersku pasterza bydła." },
    { c: "kuch", q: "Jak nazywa się koreańska ostra kiszona kapusta?", a: ["Kimchi", "Bibimbap", "Bulgogi", "Tteokbokki"], f: "Koreańczycy jedzą kimchi niemal do każdego posiłku." },
    { c: "kuch", q: "Która przyprawa jest najdroższa na świecie?", a: ["Szafran", "Wanilia", "Kardamon", "Cynamon"], f: "To wysuszone znamiona krokusa. Na kilogram trzeba ich zebrać ręcznie z ponad 150 tysięcy kwiatów." },
    { c: "kuch", q: "Z jakiego kraju pochodzi pad thai?", a: ["Z Tajlandii", "Z Wietnamu", "Z Chin", "Z Indii"], f: "To smażony makaron ryżowy, często z krewetkami i orzeszkami." },
    { c: "kuch", q: "Jak nazywa się francuski rogalik z ciasta francuskiego?", a: ["Croissant", "Bagietka", "Brioche", "Éclair"], f: "Podobno wzorowano go na austriackim kipferlu." }
  ]
};
