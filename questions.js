// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria (film, muz, trad, cie), q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { film: "Filmy", muz: "Muzyka", trad: "Tradycje", cie: "Ciekawostki" },
  QUESTIONS: [
    { c: "film", q: "Jak nazywają się dwaj włamywacze z filmu „Kevin sam w domu”?", a: ["Harry i Marv", "Joe i Bob", "Larry i Moe", "Mick i Rick"], f: "W oryginale nazywają siebie „Mokrymi bandytami” (Wet Bandits), bo zostawiają odkręcone krany." },
    { c: "film", q: "Ile lat ma Kevin McCallister w pierwszej części filmu?", a: ["8", "6", "10", "12"], f: "Macaulay Culkin miał w czasie zdjęć 9 lat." },
    { c: "film", q: "W jakim mieście Kevin gubi się w filmie „Kevin sam w Nowym Jorku”?", a: ["Nowy Jork", "Chicago", "Miami", "Boston"], f: "Rodzina leci na Florydę, a Kevin wsiada do złego samolotu." },
    { c: "film", q: "Który przyszły prezydent USA pojawia się na chwilę w „Kevin sam w Nowym Jorku”?", a: ["Donald Trump", "Bill Clinton", "George W. Bush", "Joe Biden"], f: "Był wtedy właścicielem hotelu Plaza i wskazuje Kevinowi drogę do recepcji." },
    { c: "film", q: "Jak brzmi polski tytuł gangsterskiego filmu, który ogląda Kevin, żeby wystraszyć intruzów?", a: ["Anioły o brudnych duszach", "Brudne anioły", "Ojciec chrzestny", "Chłopcy z ferajny"], f: "To fikcyjny film, nakręcony specjalnie na potrzeby „Kevina”." },
    { c: "film", q: "Kogo gra Hugh Grant w filmie „To właśnie miłość”?", a: ["Premiera Wielkiej Brytanii", "Pisarza", "Księcia Walii", "Właściciela księgarni"], f: "Jego taniec do „Jump (For My Love)” po Downing Street to jedna z najsłynniejszych scen filmu." },
    { c: "film", q: "Dokąd leci Colin z „To właśnie miłość”, bo wierzy, że tam łatwo poderwać dziewczynę?", a: ["Do USA", "Do Francji", "Do Australii", "Do Portugalii"], f: "Ląduje w stanie Wisconsin i, ku zdziwieniu wszystkich, ma rację." },
    { c: "film", q: "Kto zagrał Grincha w filmie „Grinch: Świąt nie będzie” z 2000 roku?", a: ["Jim Carrey", "Robin Williams", "Eddie Murphy", "Mike Myers"], f: "Charakteryzacja zajmowała kilka godzin dziennie." },
    { c: "film", q: "Jak ma na imię bohater grany przez Willa Ferrella w filmie „Elf”?", a: ["Buddy", "Jingle", "Charlie", "Kris"], f: "Buddy jako niemowlę wczołgał się do worka Mikołaja i dorastał na biegunie." },
    { c: "film", q: "W jakim budynku rozgrywa się akcja „Szklanej pułapki”?", a: ["Nakatomi Plaza", "Empire State Building", "Trump Tower", "Stark Tower"], f: "Akcja dzieje się w Wigilię w Los Angeles. Spór, czy to film świąteczny, trwa do dziś." },
    { c: "film", q: "Dokąd jedzie pociąg w filmie „Ekspres polarny”?", a: ["Na biegun północny", "Do Laponii", "Na Alaskę", "Do fabryki zabawek w Kanadzie"], f: "Tom Hanks użyczył w nim głosu i ruchu aż kilku postaciom." },
    { c: "film", q: "Jak ma na imię Król Dyni z „Miasteczka Halloween”?", a: ["Jack Skellington", "Sally Finkelstein", "Oogie Boogie", "Zero"], f: "Jack odkrywa Miasteczko Bożego Narodzenia i postanawia „przejąć” święta." },
    { c: "film", q: "W filmie „Holiday” dwie kobiety zamieniają się domami. Skąd pochodzi Iris, grana przez Kate Winslet?", a: ["Z Anglii", "Z Irlandii", "Ze Szkocji", "Z Kanady"], f: "Iris mieszka w uroczym domku w Surrey, a Amanda w willi w Los Angeles." },
    { c: "film", q: "W jakim mieście rozgrywa się akcja polskiego filmu „Listy do M.” (2011)?", a: ["W Warszawie", "W Krakowie", "We Wrocławiu", "W Gdańsku"], f: "Film doczekał się kilku kontynuacji i stał się polską tradycją świąteczną." },
    { c: "film", q: "Ilu duchów (nie licząc Marleya) odwiedza Scrooge'a w „Opowieści wigilijnej”?", a: ["Trzy", "Dwa", "Cztery", "Pięć"], f: "Duch Wigilijnej Przeszłości, Teraźniejszości i Przyszłości. Powieść Dickensa wydano w 1843 roku." },
    { c: "muz", q: "Kto śpiewa „All I Want for Christmas Is You”?", a: ["Mariah Carey", "Whitney Houston", "Celine Dion", "Christina Aguilera"], f: "Piosenka z 1994 roku co grudzień wraca na szczyty list przebojów." },
    { c: "muz", q: "Który zespół nagrał „Last Christmas”?", a: ["Wham!", "Duran Duran", "Spandau Ballet", "Culture Club"], f: "Napisał ją George Michael. Singiel ukazał się w 1984 roku." },
    { c: "muz", q: "Który świąteczny utwór jest uznawany za najlepiej sprzedający się singiel w historii?", a: ["„White Christmas” Binga Crosby'ego", "„Jingle Bell Rock”", "„Last Christmas”", "„Feliz Navidad”"], f: "Według Księgi Rekordów Guinnessa sprzedano ponad 50 milionów egzemplarzy." },
    { c: "muz", q: "W jakim kraju powstała kolęda „Cicha noc”?", a: ["W Austrii", "W Niemczech", "W Szwajcarii", "W Polsce"], f: "Pierwszy raz zaśpiewano ją w Wigilię 1818 roku w Oberndorfie koło Salzburga." },
    { c: "muz", q: "Kto napisał słowa kolędy „Bóg się rodzi”?", a: ["Franciszek Karpiński", "Adam Mickiewicz", "Ignacy Krasicki", "Jan Kochanowski"], f: "Tekst nosił tytuł „Pieśń o Narodzeniu Pańskim” i ukazał się w 1792 roku." },
    { c: "muz", q: "Kto śpiewa „Santa Tell Me”?", a: ["Ariana Grande", "Taylor Swift", "Sabrina Carpenter", "Dua Lipa"], f: "Piosenka wyszła w 2014 roku i co roku wraca na playlisty." },
    { c: "muz", q: "Jak ma na imię renifer z czerwonym nosem ze słynnej piosenki?", a: ["Rudolf", "Kometa", "Błyskawica", "Fircyk"], f: "Rudolf powstał w 1939 roku jako bohater książeczki dla sieci domów towarowych." },
    { c: "trad", q: "Ile potraw tradycyjnie podaje się na wigilijnym stole?", a: ["12", "7", "9", "13"], f: "Liczba jest symboliczna: tyle co apostołów i miesięcy w roku." },
    { c: "trad", q: "Na co tradycyjnie czeka się, zanim zasiądzie się do wieczerzy wigilijnej?", a: ["Na pierwszą gwiazdkę", "Na dzwony kościelne", "Na zachód słońca", "Na Mikołaja"], f: "Upamiętnia gwiazdę betlejemską, która prowadziła Mędrców." },
    { c: "trad", q: "Kto przynosi prezenty dzieciom w Wielkopolsce?", a: ["Gwiazdor", "Dzieciątko", "Aniołek", "Dziadek Mróz"], f: "Na Śląsku prezenty przynosi Dzieciątko, a w Małopolsce bywa nim Aniołek." },
    { c: "trad", q: "W jakim kraju świąteczny obiad z KFC to popularna tradycja?", a: ["W Japonii", "W Korei Południowej", "W USA", "W Brazylii"], f: "To efekt kampanii reklamowej „Kentucky na święta” z lat 70." },
    { c: "trad", q: "Który kraj co roku daruje Londynowi choinkę stawianą na Trafalgar Square?", a: ["Norwegia", "Szwecja", "Dania", "Kanada"], f: "Od 1947 roku to podziękowanie Oslo za pomoc Brytyjczyków w czasie II wojny światowej." },
    { c: "trad", q: "Z jakiego kraju wywodzi się zwyczaj ubierania choinki w domach?", a: ["Z Niemiec", "Z Anglii", "Z Polski", "Z Finlandii"], f: "Do Polski przyszedł na przełomie XVIII i XIX wieku." },
    { c: "cie", q: "W jakim mieście był biskupem historyczny święty Mikołaj?", a: ["W Mirze", "W Rzymie", "W Betlejem", "W Konstantynopolu"], f: "Mira leżała w Licji, na terenie dzisiejszej Turcji." },
    { c: "cie", q: "Które fińskie miasto reklamuje się jako oficjalny dom Świętego Mikołaja?", a: ["Rovaniemi", "Helsinki", "Tampere", "Oulu"], f: "Wioska Świętego Mikołaja leży tuż przy kole podbiegunowym." },
    { c: "cie", q: "Jak miał na imię zmarły wspólnik Ebenezera Scrooge'a z „Opowieści wigilijnej”?", a: ["Jacob Marley", "Bob Cratchit", "Tiny Tim", "Fred"], f: "Marley jako duch zakuty w łańcuchy zapowiada Scrooge'owi wizytę trzech kolejnych duchów." },
    { c: "cie", q: "Jaką datę Kościół prawosławny w Polsce zwykle obchodzi jako Boże Narodzenie?", a: ["7 stycznia", "6 stycznia", "25 grudnia", "1 stycznia"], f: "Wynika to z używania kalendarza juliańskiego." }
  ]
};
