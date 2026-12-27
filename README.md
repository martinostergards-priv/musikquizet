# Musikquizet

Ett Hitster-inspirerat musikquiz för en telefon. Spelet använder Deezers ljudklipp på 30 sekunder och är bara för privat bruk.

## Filer
- `index.html`: själva spelet. Öppna den i webbläsaren.
- `latar.js`: låtlistan med artist, titel, originalår och taggar. Den måste ligga i samma mapp som index.html.
- `deezer.js`: sökningen hos Deezer, som används av både spelet och kontrollsidan.
- `kontroll.html`: kontrollsidan som söker varje låt hos Deezer och listar dem som saknas.
- `kategorier.json`: används inte längre. Kategorierna finns nu i index.html och latar.js.

## Regler
- Alla har en egen tidslinje och börjar utan kort.
- På sin tur hör man 30 sekunder av en låt och skriver ett årtal på sifferknappsatsen.
- Hamnar årtalet på samma plats i tidslinjen som låtens riktiga år får man kortet. Den första låten ger alltid ett kort.
- Målet är 5, 8 eller 10 kort. När någon når det får alla spela klart rundan. Går flera i mål i samma runda delar de på segern. Vid namnet syns "1 kvar!" och sedan "I mål", och sista rundan visas tydligt.
- Bonuspoäng (väljs på startsidan): 1 för exakt rätt år, 1 för rätt artist och 1 för rätt låttitel. Artist och titel gissar man högt, och efter svaret svarar man Ja eller Nej på om man hade rätt. Bonuspoängen avgör inte vem som vinner. Knappen "Bonus: på/av" högst upp stänger av eller på gissa artist och titel; ändringen gäller senast från nästa låt och finns inte i familjespel.
- Varje bonuspoäng flyger som "+1" från knappen till bonussiffran vid namnet, och siffran räknas upp när den landar.
- När man skriver ett årtal flyger ett genomskinligt platshållarkort ner till sin plats i tidslinjen och skakar lite.

## Familjespel
Välj ålder bredvid namnet: 0–17 år eller Vuxen (förvalt).
Är någon 17 år eller yngre blir det familjespel: ingen gissar årtal, alla gissar låttitel och artist.
- 0–6 år: rätt låttitel ger kortet. Barnlåtar och Mello.
- 7–9 år: rätt låttitel ger kortet, rätt artist ger 1 bonuspoäng. Barnlåtar, Mello och kända hits.
- 10–12 år: både låttitel och artist måste vara rätt. Kända hits.
- 13–17 år: både låttitel och artist måste vara rätt. Nyare och kända låtar.
- Vuxna: både låttitel och artist måste vara rätt. Alla låtar i kategorin.
I familjespel visas bara kategorierna Helt blandad, Mello, Partyhits, Sommarhits, Film och TV, Svensk pop, Pop, Pudelrock, One-hit wonders, Covers, Din tonårsmusik och Jul. Instrumentala låtar spelas inte i familjespel. Låtarna följer vald kategori.
Svarssätt väljs på startsidan: Fyra alternativ eller Säga högt (tryck Visa svaret och svara Ja eller Nej). Fyra alternativ gäller bara barn upp till 12 år, vuxna och 13–17 år säger alltid svaret högt.
Med fyra alternativ visas frågorna om titel och artist samtidigt. Byt låt finns kvar även när svaret visas; då räknas ingenting.
Barn får tidlösa barnlåtar (taggen barn) och låtar som kommit sedan de var ungefär 4 år, t.ex. en 8-åring låtar från 2022 och framåt. Väljer man Mello får barnen oftast (3 av 4) låtar från de senaste fem åren.
Bara vuxna: man gissar årtal och placerar i sin tidslinje som vanligt.

## Kategorier
- Helt blandad
- Årtionden: 60-talet, 70-talet, 80-talet, 90-talet, 00-talet, 10-talet, 20-talet (räknas fram ur årtalet)
- Svenskt: Svensk pop, Svenska klassiker, Mello, Schlagerparty (schlager + Mello)
- Stämning och sammanhang: Partyhits, Sommarhits, Guilty pleasures, Ballader, Film och TV, One-hit wonders, Covers, Jul (visas bara i november och december)
- Genre: Pop, Rock, Pudelrock, Hiphop och R&B
- Din tonårsmusik (se nedan)
Kategorier med färre än 40 låtar visas inte.
Man kan välja flera kategorier samtidigt. Varje vald kategori får lika stor chans. "Helt blandad" går bara att kombinera med Din tonårsmusik.

## Låt och artist eller årtal
När bara vuxna spelar väljer ni på startsidan "Vad ska ni gissa?". Årtal är förvalt, men Låt och artist när Din tonårsmusik är vald.
Låt och artist: man säger svaret högt, trycker Visa svaret och svarar Ja eller Nej. Rätt låttitel eller rätt artist ger kortet, båda rätt ger också en bonuspoäng. Korten samlas med omslag och årtal, det senaste överst, utan tidslinje. Spelet väljer kända låtar (k2–k3). Tillsammans-läget har egna rekord för Låt och artist.

## Din tonårsmusik
Vuxna får låtar från åren då de var 13–19 (året minus åldern). Alla vuxna måste ange ålder: fältet blinkar och spelet startar inte förrän det är ifyllt. Åldern sparas till nästa gång. Tar låtarna slut vidgas åren lite i taget. 13–17 år får låtar från de senaste fem åren. Är någon 0–12 år måste en kategori till väljas, och barnen får bara låtar från den.

## Pudelrock
Taggen pudel. 7–12 år får ungefär hälften kända pudelrocklåtar (k3) och hälften svenska barnlåtar, 0–6 år får barnlåtar och 13–17 år får k2–k3.

## Svenska artister och covers
I blandade kategorier får vuxna och 13–17-åringar ungefär 6 av 10 låtar med svenska artister (taggen se). Covers har taggen cover och ett femte fält med originalet, som visas efter svaret. Årtalet är coverns.

## Kändhet och svårighet
Varje låt har k3 (nästan alla kan den), k2 (känd) eller k1 (mindre känd).
- Vuxna (bara vuxna): alla låtar. Proffs-läget under Inställningar ger k1–k2.
- Vuxna i familjespel och 13–17 år: k2–k3.
- 10–12 år: k3. 7–9 år: barnlåtar och k3. 0–6 år: barnlåtar.

## Kontrollsidan
Öppna `kontroll.html` (länk finns under Inställningar). Den söker efter alla låtar hos Deezer, ungefär 7 minuter. Låtar som saknas sparas i webbläsaren och spelet hoppar över dem. Med Kopiera listan kan listan klistras in i chatten för att rättas.
Obs: resultatet sparas per webbläsare och adress. Kör sidan på samma adress som du spelar på (t.ex. GitHub Pages i telefonen).

## Svenska låtar med barn
När barn är med gäller i alla kategorier: 0–6 år får i stort sett bara låtar på svenska, 7–9 år ungefär 6 av 10 och 10–12 år ungefär 4 av 10 (taggen sv). Har kategorin för få svenska låtar hämtas svenska barnlåtar utanför kategorin. Nya Mello-låtar, barnvisor och Disney på svenska får extra stor plats.
Amerikanska barnlåtar (t.ex. Happy, Baby Shark, Y.M.C.A.) går inte till barn.
För Disney, Pokémon, barnvisor och julsånger frågar spelet bara efter titeln, eftersom ingen kan artisten. Barn får svenska barnvisor och Disney på svenska, aldrig Disney på engelska (taggen disneyeng). I Jul får barnen svenska julsånger så länge det finns kvar.
Barnvisorna och de svenska Disney-låtarna söks på titeln hos Deezer – kör kontrollsidan för att se vilka som hittas.

## Under spelet
- Vid frågorna står vad som krävs för kortet (t.ex. "Rätt låttitel ger kortet. Rätt artist ger en bonuspoäng.").
- Kortet läggs i listan direkt när svaret är rätt, och efter svaret står t.ex. "Ebbe har nu 3 av 5 kort".
- Vid fel står varför: "Låttiteln var fel", "Artisten var fel" eller "Året hamnade på fel plats i din tidslinje".

## Turordning
Den som står först i spelarlistan börjar, sedan går turen nedåt. Pilen till vänster om namnet flyttar en spelare uppåt.

## Svenska julsånger
Klassiska svenska julsånger (artist "Traditionell", taggarna svjul och trad) spelas bara i kategorin Jul i familjespel. Barnen får dem i första hand, vuxna kan få både dem och vanliga julhits. Spelet söker på titeln hos Deezer och tar den mest spelade versionen, men undviker karaoke. För dem frågas bara efter titeln.
Julsånger spelas i andra kategorier bara i november och december.

## Pågående spel
Om ett spel är sparat visar startsidan bara Fortsätt pågående spel och Avsluta pågående spel. Avsluta raderar det sparade spelet och visar den vanliga startsidan.

## Spellägen
- Mot varandra: först till 5, 8 eller 10 kort. Samma mål för alla, oavsett ålder.
- Tillsammans (familjen mot musiken): alla kort räknas ihop och ni spelar tills ni når målet (10, 15 eller 20 kort). Det syns inte vem som missar. Slutskärmen visar hur många låtar det tog, och rekordet (färst låtar) sparas per mål.

- Bara för kul: ingen vinner och inga poäng räknas. Spelarna turas om. Vuxna gissar årtal utan tidslinje och ser hur nära de var (Exakt rätt!, Nära! upp till 2 år ifrån, annars antal år ifrån). Barn och familjespel gissar titel och artist som vanligt. Man spelar tills man trycker Avsluta.
  Läget väljs automatiskt när någon får åldern 0–6 år, med en tydlig text under Spelläge. Har man själv valt ett läge byts det inte.

## Publicera på GitHub Pages
Ladda upp `index.html`, `latar.js`, `deezer.js`, `kontroll.html`, `manifest.webmanifest`, `favicon.png` och `icon-*.png` till samma mapp i repot. På iPhone: öppna sidan i Safari, tryck Dela och Lägg till på hemskärmen, så får spelet appikonen. Sidan blir offentlig, så sprid inte länken utanför familjen och vännerna (Deezers villkor gäller privat bruk).

## Så fungerar slumpen
Spelet kommer ihåg vilka låtar som har spelats (i webbläsarens lagring). Låtar som aldrig har spelats väljs alltid först. När alla i en kategori har spelats väljs låtar slumpvis bland dem som spelades för längst sedan. Historiken kan nollställas under Inställningar på startsidan.

## Lägga till låtar
Lägg till en rad i `latar.js`: `["Artist", "Titel", år, "taggar"]`, t.ex. `["ABBA", "Waterloo", 1974, "pop svpop mello schlager k3"]`.
Taggar skrivs med mellanslag, t.ex. "pop party k3". Se listan överst i latar.js.
Låtar som bara har taggen barn spelas inte för vuxna.

## Låtlistan
2 529 låtar (december 2026). Årtalen för de nyaste tilläggen är skrivna ur minnet och kan behöva rättas.
