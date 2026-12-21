// Musikquizet – sökning hos Deezer. Används av både spelet (index.html) och kontrollsidan (kontroll.html).
// Deezers API saknar CORS, därför används JSONP.
(function () {
  'use strict';

  let raknare = 0;
  function jsonp(url, ms) {
    return new Promise((resolve, reject) => {
      const namn = '__dz' + (++raknare) + '_' + Date.now();
      const skript = document.createElement('script');
      const timer = setTimeout(() => { stada(); reject(new Error('timeout')); }, ms || 10000);
      function stada() { clearTimeout(timer); window[namn] = function () {}; skript.remove(); }
      window[namn] = data => { stada(); resolve(data); };
      skript.onerror = () => { stada(); reject(new Error('natverk')); };
      skript.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + namn;
      document.head.appendChild(skript);
    });
  }

  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  const huvudartist = a => a.split(/\s+(?:feat\.?|ft\.?)\s+/i)[0];
  const rensaTitel = t => t.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const STRAFFORD = ['karaoke', 'instrumental', 'cover', 'tribute', 'remix', 'live', 'acoustic', 'originally', 'famous', 'version by', 'remaster', 'remastered', 'edit'];

  // Poäng för hur väl en träff hos Deezer stämmer med låten i listan. -1 = inte samma låt.
  const arTrad = lat => lat.trad || lat.artist === 'Traditionell';
  // Extra sökord för sånger som söks på titel: jul eller svenska versionen
  const sokTillagg = tg => tg.has('svjul') ? ' jul' : (tg.has('svdisney') || (tg.has('sv') && tg.has('film'))) ? ' svenska' : '';
  function poang(tr, lat) {
    if (!tr || !tr.preview || !tr.artist) return -1;
    const a = norm(tr.artist.name), qa = norm(huvudartist(lat.artist));
    const t = norm(tr.title), qtHel = norm(lat.titel), qt = norm(rensaTitel(lat.titel)) || qtHel;
    let p = 0;
    if (arTrad(lat)) {
      // Traditionell sång: vilken artist som helst, men titeln ska stämma och versionen vara populär
      if (t === qt || t === qtHel) p += 60; else if (t.startsWith(qt)) p += 40; else return -1;
      for (const ord of STRAFFORD.concat(['karaoke version', 'piano', 'lullaby', 'music box', 'sing along'])) {
        if ((' ' + t + ' ').includes(' ' + ord + ' ') || (' ' + a + ' ').includes(' ' + ord + ' ')) p -= 30;
      }
      return p + Math.min(30, (tr.rank || 0) / 20000);
    }
    if (a === qa) p += 50;
    else if (a.includes(qa) || qa.includes(a)) p += 35;
    else {
      const ord = qa.split(' ').filter(w => w.length > 2);
      if (ord.length && ord.some(w => a.split(' ').includes(w))) p += 15; else return -1;
    }
    if (t === qt || t === qtHel) p += 40;
    else if (t.startsWith(qt) || t.includes(qt)) p += 28;
    else return -1;
    for (const ord of STRAFFORD) {
      if ((' ' + t + ' ').includes(' ' + ord + ' ') && !(' ' + qtHel + ' ').includes(' ' + ord + ' ')) p -= (ord === 'remaster' || ord === 'remastered' || ord === 'edit') ? 5 : 30;
    }
    p += Math.min(8, (tr.rank || 0) / 100000);
    return p;
  }

  // Söker låten. Svarar med { preview, omslag, poang, artist, titel } eller null. Kastar 'natverk' om Deezer inte svarar alls.
  async function hitta(lat, ms) {
    const artist = huvudartist(lat.artist), titel = rensaTitel(lat.titel) || lat.titel;
    const fragor = arTrad(lat) ? ['track:"' + titel + '"' + (lat.sok ? ' ' + lat.sok.trim() : ''), 'track:"' + titel + '"', titel + (lat.sok || '')]
      : ['artist:"' + artist + '" track:"' + titel + '"', artist + ' ' + titel];
    let natverksfel = 0;
    for (const q of fragor) {
      try {
        const d = await jsonp('https://api.deezer.com/search?limit=' + (arTrad(lat) ? 25 : 15) + '&q=' + encodeURIComponent(q), ms);
        if (d && d.error) { natverksfel++; continue; }
        let bast = null, bastP = 0;
        for (const tr of (d && d.data) || []) { const p = poang(tr, lat); if (p > bastP) { bastP = p; bast = tr; } }
        if (bast) return {
          preview: bast.preview,
          omslag: (bast.album && (bast.album.cover_medium || bast.album.cover)) || '',
          poang: Math.round(bastP), artist: bast.artist.name, titel: bast.title
        };
      } catch (e) { natverksfel++; }
    }
    if (natverksfel === fragor.length) throw new Error('natverk');
    return null;
  }

  // Låtar som kontrollsidan har markerat som saknade hos Deezer. Spelet hoppar över dem.
  const N_SAKNAS = 'musikquizet.saknas.v1';
  function hamtaSaknade() { try { return new Set(JSON.parse(localStorage.getItem(N_SAKNAS) || '[]')); } catch (e) { return new Set(); } }
  function sparaSaknade(set) { try { localStorage.setItem(N_SAKNAS, JSON.stringify([...set])); } catch (e) {} }

  window.MQDeezer = { jsonp, hitta, poang, norm, hamtaSaknade, sparaSaknade, sokTillagg };
})();
