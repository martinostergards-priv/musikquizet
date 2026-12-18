# Musikquizet

Ett Hitster-inspirerat musikquiz för en telefon. Spelet använder Deezers ljudklipp på 30 sekunder och är bara för privat bruk.

## Filer
- `index.html`: själva spelet. Öppna den i webbläsaren.
- `latar.js`: låtlistan med artist, titel, originalår och kategorier. Den måste ligga i samma mapp som index.html.
- `kategorier.json`: används inte längre. Kategorierna finns nu i index.html och latar.js.

## Regler
- Alla har en egen tidslinje och börjar utan kort.
- På sin tur hör man 30 sekunder av en låt och skriver ett årtal på sifferknappsatsen.
- Hamnar årtalet på samma plats i tidslinjen som låtens riktiga år får man kortet. Den första låten ger alltid ett kort.
- Först till 5, 8 eller 10 kort vinner.
- Bonuspoäng (väljs på startsidan): 1 för exakt rätt år, 1 för rätt artist och 1 för rätt låttitel. Artist och titel gissar man högt, och efter svaret svarar man Ja eller Nej på om man hade rätt. Bonuspoängen avgör inte vem som vinner.

## Barnläge
Skriv ålder bredvid namnet. Utan ålder spelar man som vuxen (årtal).
- Upp till 6 år: gissa låttiteln. Bara barnlåtar.
- 7–9 år: gissa låttiteln, rätt artist ger 1 bonuspoäng. Barnlåtar och kända hits.
- 10–12 år: både låttitel och artist måste vara rätt. Kända hits.
- 13 år och äldre: som vuxen.
Under Inställningar väljer man hur barn svarar: Fyra alternativ (standard) eller Säga högt (tryck Visa svaret och svara Ja eller Nej). Med fyra alternativ får äldre barn ibland en annan låt av samma artist som lurigt alternativ. Barnens kort visas utan årtal. Alla tävlar om samma antal kort.

## Publicera på GitHub Pages
Ladda upp `index.html`, `latar.js`, `manifest.webmanifest`, `favicon.png` och `icon-*.png` till samma mapp i repot. På iPhone: öppna sidan i Safari, tryck Dela och Lägg till på hemskärmen, så får spelet appikonen. Sidan blir offentlig, så sprid inte länken utanför familjen och vännerna (Deezers villkor gäller privat bruk).

## Så fungerar slumpen
Spelet kommer ihåg vilka låtar som har spelats (i webbläsarens lagring). Låtar som aldrig har spelats väljs alltid först. När alla i en kategori har spelats väljs låtar slumpvis bland dem som spelades för längst sedan. Historiken kan nollställas under Inställningar på startsidan.

## Lägga till låtar
Lägg till en rad i `latar.js`: `["Artist", "Titel", år, "taggar"]`.
Taggar: p = pop, k = svensk klassiker, s = svensk pop, o = one-hit wonder, b = barnlåt, e = extra känd (används för barn 7–12 år).
Låtar som bara har taggen b (t.ex. Disney) spelas inte för vuxna.

## Låtlistan
849 låtar (december 2026), varav 59 barnlåtar och 110 extra kända: Svenska klassiker 184, Svensk pop 257, One-hit wonders 181, Pop 431, År 2000 och framåt 291, År 2000 och bakåt 536.
