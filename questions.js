// Pytania quizu. Pierwsza odpowiedź w tablicy "a" jest poprawna (kolejność jest losowana w grze).
// c: kategoria (wiedza, geo, pop, imp), q: pytanie, a: odpowiedzi, f: ciekawostka po odkryciu odpowiedzi.
window.QUIZ = {
  CATS: { wiedza: "Wiedza ogólna", geo: "Świat", pop: "Popkultura", imp: "Imprezowe" },
  QUESTIONS: [
    // ---- Wiedza ogólna ----
    { c: "wiedza", q: "Ile zębów ma dorosły człowiek, licząc zęby mądrości?", a: ["32", "28", "30", "36"], f: "Bez zębów mądrości jest ich 28. Dzieci mają 20 zębów mlecznych." },
    { c: "wiedza", q: "Który metal jest płynny w temperaturze pokojowej?", a: ["Rtęć", "Ołów", "Cyna", "Glin"], f: "Dlatego dawniej używano jej w termometrach." },
    { c: "wiedza", q: "Ile to jest 15% z 200?", a: ["30", "15", "20", "35"], f: "10% to 20, a 5% to 10. Razem 30." },
    { c: "wiedza", q: "Kto odkrył penicylinę?", a: ["Alexander Fleming", "Ludwik Pasteur", "Robert Koch", "Maria Skłodowska-Curie"], f: "W 1928 roku zauważył, że pleśń na zapomnianej szalce zabija bakterie." },
    { c: "wiedza", q: "Która grupa krwi to „uniwersalny dawca”?", a: ["0 Rh−", "AB Rh+", "A Rh+", "B Rh−"], f: "AB Rh+ to z kolei „uniwersalny biorca”." },
    { c: "wiedza", q: "Kto napisał „Romea i Julię”?", a: ["William Szekspir", "Charles Dickens", "Molier", "Dante Alighieri"], f: "Akcja dramatu rozgrywa się w Weronie we Włoszech." },
    { c: "wiedza", q: "Która gwiazda, nie licząc Słońca, jest najbliżej Ziemi?", a: ["Proxima Centauri", "Syriusz", "Gwiazda Polarna", "Betelgeza"], f: "Światło leci od niej do nas ponad 4 lata." },
    { c: "wiedza", q: "W którym roku Polska weszła do Unii Europejskiej?", a: ["W 2004", "W 1999", "W 2007", "W 1989"], f: "Stało się to 1 maja 2004 roku. Do NATO Polska wstąpiła w 1999." },

    // ---- Świat ----
    { c: "geo", q: "Jaka jest stolica Norwegii?", a: ["Oslo", "Bergen", "Sztokholm", "Helsinki"], f: "Sztokholm to stolica Szwecji, a Helsinki Finlandii." },
    { c: "geo", q: "Które miasto nazywa się „Wielkim Jabłkiem”?", a: ["Nowy Jork", "Los Angeles", "Chicago", "Londyn"], f: "Przydomek spopularyzowali w latach 20. dziennikarze piszący o wyścigach konnych." },
    { c: "geo", q: "Jakie jest najdłuższe pasmo górskie na lądzie?", a: ["Andy", "Himalaje", "Góry Skaliste", "Alpy"], f: "Andy ciągną się wzdłuż Ameryki Południowej przez około 7000 km." },
    { c: "geo", q: "Jaka jest największa gorąca pustynia świata?", a: ["Sahara", "Gobi", "Kalahari", "Atakama"], f: "Największą pustynią w ogóle jest lodowa Antarktyda." },
    { c: "geo", q: "W którym kraju płaci się forintami?", a: ["Na Węgrzech", "W Czechach", "W Rumunii", "W Chorwacji"], f: "Czesi płacą koronami, Rumuni lejami, a Chorwaci od 2023 roku euro." },
    { c: "geo", q: "Który kraj ma najwięcej wysp na świecie?", a: ["Szwecja", "Norwegia", "Indonezja", "Grecja"], f: "Szwecja ma ich ponad 200 tysięcy, większość to małe skaliste wysepki." },
    { c: "geo", q: "Który kontynent jest najmniejszy?", a: ["Australia", "Europa", "Antarktyda", "Ameryka Południowa"], f: "Europa jest druga od końca." },
    { c: "geo", q: "Jaka rzeka przepływa przez Paryż?", a: ["Sekwana", "Loara", "Ren", "Rodan"], f: "Loara to najdłuższa rzeka Francji, ale omija Paryż." },

    // ---- Popkultura ----
    { c: "pop", q: "Jak ma na imię młody lew, główny bohater „Króla Lwa”?", a: ["Simba", "Mufasa", "Skaza", "Nala"], f: "Mufasa to jego tata, Skaza zły wujek, a Nala przyjaciółka." },
    { c: "pop", q: "Kto napisała serię o Harrym Potterze?", a: ["J.K. Rowling", "Suzanne Collins", "Stephenie Meyer", "Astrid Lindgren"], f: "Pierwszy tom ukazał się w 1997 roku." },
    { c: "pop", q: "Który film dostał Oscara dla najlepszego filmu na gali w 2020 roku?", a: ["„Parasite”", "„1917”", "„Joker”", "„Pewnego razu… w Hollywood”"], f: "To pierwszy film nieanglojęzyczny, który zdobył tę nagrodę." },
    { c: "pop", q: "Jak nazywa się główny bohater gier „The Legend of Zelda”?", a: ["Link", "Zelda", "Ganon", "Epona"], f: "Zelda to księżniczka, a nie bohater, którym się gra." },
    { c: "pop", q: "Kto śpiewa „Rolling in the Deep”?", a: ["Adele", "Amy Winehouse", "Rihanna", "Duffy"], f: "Piosenka z 2010 roku otwierała album „21”." },
    { c: "pop", q: "W którym serialu występuje Walter White?", a: ["„Breaking Bad”", "„Ozark”", "„Narcos”", "„Dexter”"], f: "Nauczyciel chemii zamienia się w gangstera." },
    { c: "pop", q: "Ile filmów liczy główna saga „Gwiezdnych wojen” o Skywalkerach?", a: ["9", "6", "8", "12"], f: "To trzy trylogie, od „Nowej nadziei” z 1977 roku do „Skywalker. Odrodzenie” z 2019." },

    // ---- Imprezowe ----
    { c: "imp", q: "U którego zwierzęcia lądowego ciąża trwa najdłużej?", a: ["U słonia", "U żyrafy", "U nosorożca", "U konia"], f: "Słonica nosi młode prawie 2 lata, około 22 miesięcy." },
    { c: "imp", q: "Który z tych ssaków składa jaja?", a: ["Dziobak", "Kangur", "Nietoperz", "Jeż"], f: "Dziobak ma też dziób jak kaczka i jad na tylnych nogach." },
    { c: "imp", q: "Które jedzenie praktycznie się nie psuje?", a: ["Miód", "Chleb", "Ser", "Czekolada"], f: "W egipskich grobowcach znaleziono miód sprzed tysięcy lat, wciąż jadalny." },
    { c: "imp", q: "Ile godzin na dobę śpi przeciętny kot?", a: ["12–16", "4–6", "Około 8", "20–22"], f: "Czyli kot przesypia około dwóch trzecich życia." },
    { c: "imp", q: "Który napój wymyślono jako lekarstwo i sprzedawano w aptece?", a: ["Coca-Colę", "Fantę", "Sprite'a", "Red Bulla"], f: "Wymyślił ją w 1886 roku aptekarz John Pemberton." },
    { c: "imp", q: "Które z tych zwierząt ma najsilniejsze zmierzone ugryzienie?", a: ["Krokodyl", "Lew", "Hiena", "Niedźwiedź grizzly"], f: "Za to mięśnie otwierające jego paszczę są tak słabe, że da się ją przytrzymać ręką." },
    { c: "imp", q: "Czego podobno używano w starożytnym Rzymie do wybielania zębów?", a: ["Moczu", "Octu", "Wina", "Oliwy"], f: "Amoniak w moczu faktycznie działa wybielająco. Na szczęście mamy dziś pastę." }
  ]
};
