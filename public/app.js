/* Vem bestämmer? – app. Allt ritas i kod (SVG), ingen talsyntes, bara mp3. */
(function () {
  'use strict';
  var D = window.DL;

  var VBW = 960, VBH = 560;
  var S = {
    play: false, niva: 0, i: 0, fel: 0,
    stjarnorNiva: 0, stjarnorTot: 0,
    ljud: true, svart: false
  };
  window.__game = { S: S, DL: D, startaNiva: function (n) { startaNiva(n); } };

  var el = function (id) { return document.getElementById(id); };

  /* ---------- ljud (mp3 bara) ---------- */
  function sag(t) {
    if (!S.ljud || !t) return;
    if (typeof window.__rost === 'function') {
      if (!window.__rost(t)) console.warn('saknar mp3:', t);
    } else console.warn('saknar mp3:', t);
  }
  var audioCtx = null;
  function blip(freq, tid) {
    if (!S.ljud) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'triangle'; o.frequency.value = freq;
      g.gain.value = 0.06; o.connect(g); g.connect(audioCtx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (tid || 0.25));
      o.stop(audioCtx.currentTime + (tid || 0.25));
    } catch (e) { /* autoplay spärr – tyst */ }
  }
  function rapportera(ev, data) {
    if (window.skolappar && typeof window.skolappar.event === 'function') {
      try { window.skolappar.event(ev, data); } catch (e) {}
    }
  }

  /* ---------- ritteknik ---------- */
  var T = '#2B2A26', KANT = '#C9BFA6', ACC = '#2A7B8C', GUL = '#F2B441', ROD = '#D64545';

  function hus(x, y, b, h, tak, farg) {
    var s = '';
    s += '<rect x="' + x + '" y="' + (y - h) + '" width="' + b + '" height="' + h + '" fill="' + (farg || '#FFFDF7') + '" stroke="' + T + '" stroke-width="5" rx="4"/>';
    if (tak === 'tri') s += '<path d="M' + (x - 14) + ' ' + (y - h) + ' L' + (x + b / 2) + ' ' + (y - h - b * 0.42) + ' L' + (x + b + 14) + ' ' + (y - h) + ' Z" fill="' + ROD + '" stroke="' + T + '" stroke-width="5" stroke-linejoin="round"/>';
    else s += '<rect x="' + (x - 10) + '" y="' + (y - h - 26) + '" width="' + (b + 20) + '" height="26" fill="' + (farg === '#FFFDF7' ? '#EFE7D6' : farg) + '" stroke="' + T + '" stroke-width="5" rx="3"/>';
    return s;
  }
  function fon() {
    return '<rect x="0" y="0" width="' + VBW + '" height="' + VBH + '" fill="#FBF7EF"/>' +
      '<rect x="18" y="18" width="' + (VBW - 36) + '" height="' + (VBH - 36) + '" rx="22" fill="#FFFDF7" stroke="#E3D9C2" stroke-width="3"/>' +
      '<ellipse cx="' + (VBW / 2) + '" cy="470" rx="360" ry="26" fill="#EFE7D6"/>';
  }
  function person(x, y, farg, skala) {
    var s = skala || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-52" r="26" fill="#F6D7B8" stroke="' + T + '" stroke-width="4"/>' +
      '<path d="M-30 20 L-30 -12 Q0 -34 30 -12 L30 20 Z" fill="' + (farg || ACC) + '" stroke="' + T + '" stroke-width="4" stroke-linejoin="round"/>' +
      '</g>';
  }

  var SCENER = {
    mat: function () {
      var s = fon();
      s += '<circle cx="480" cy="260" r="150" fill="#FFFDF7" stroke="' + KANT + '" stroke-width="5"/>';
      s += '<circle cx="480" cy="260" r="112" fill="#F5EEDF" stroke="' + KANT + '" stroke-width="3"/>';
      s += '<path d="M400 220 q30 -40 62 -6 q26 26 58 -2" fill="none" stroke="#E4572E" stroke-width="9" stroke-linecap="round"/>';
      s += '<circle cx="430" cy="300" r="30" fill="#DDE8CE" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="480" y="272" width="76" height="56" rx="10" fill="#F2B441" stroke="' + T + '" stroke-width="4"/>';
      s += '<path d="M650 170 l0 46 M666 170 l0 46 M682 170 l0 46 M650 216 q16 18 32 0 M666 226 l0 120" fill="none" stroke="' + T + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<path d="M716 346 L716 170 Q746 200 738 270 L726 270" fill="#E8E2D6" stroke="' + T + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += person(200, 400, ACC); s += person(760, 400, '#7C9A6B');
      return s;
    },
    bibliotek: function () {
      var s = fon();
      s += hus(340, 420, 280, 190, 'platt', '#FFFDF7');
      s += '<rect x="420" y="330" width="120" height="90" fill="#BBDCE6" stroke="' + T + '" stroke-width="5"/>';
      s += '<rect x="352" y="300" width="46" height="120" fill="#EFE7D6" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="562" y="300" width="46" height="120" fill="#EFE7D6" stroke="' + T + '" stroke-width="4"/>';
      [0, 1, 2].forEach(function (i) {
        s += '<rect x="' + (360 + i * 12) + '" y="' + (310 + i * 22) + '" width="10" height="46" fill="' + ['#E4572E', '#2A7B8C', '#F2B441'][i] + '"/>';
      });
      [0, 1, 2].forEach(function (i) {
        s += '<rect x="' + (570 + i * 12) + '" y="' + (310 + i * 22) + '" width="10" height="46" fill="' + ['#7C9A6B', '#E4572E', '#2A5DB0'][i] + '"/>';
      });
      s += '<text x="480" y="474" text-anchor="middle" font-size="30" font-weight="700" fill="' + T + '">BIBLIOTEK</text>';
      s += person(200, 430, '#7C9A6B'); s += person(770, 430, ACC);
      return s;
    },
    buss: function () {
      var s = fon();
      s += '<rect x="230" y="230" width="500" height="200" rx="26" fill="' + ACC + '" stroke="' + T + '" stroke-width="6"/>';
      s += '<rect x="270" y="270" width="150" height="90" rx="10" fill="#BBDCE6" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="440" y="270" width="150" height="90" rx="10" fill="#BBDCE6" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="610" y="270" width="90" height="90" rx="10" fill="#BBDCE6" stroke="' + T + '" stroke-width="4"/>';
      s += '<circle cx="320" cy="440" r="42" fill="#3B3B3B" stroke="' + T + '" stroke-width="5"/><circle cx="320" cy="440" r="17" fill="#EFE7D6"/>';
      s += '<circle cx="650" cy="440" r="42" fill="#3B3B3B" stroke="' + T + '" stroke-width="5"/><circle cx="650" cy="440" r="17" fill="#EFE7D6"/>';
      s += '<rect x="230" y="186" width="500" height="30" rx="8" fill="#F2B441" stroke="' + T + '" stroke-width="4"/>';
      s += '<text x="480" y="209" text-anchor="middle" font-size="21" font-weight="700" fill="' + T + '">LINJE 4</text>';
      return s;
    },
    vard: function () {
      var s = fon();
      s += hus(330, 430, 300, 200, 'platt', '#FFFDF7');
      s += '<rect x="440" y="300" width="24" height="96" fill="' + ROD + '"/>';
      s += '<rect x="404" y="336" width="96" height="24" fill="' + ROD + '"/>';
      s += '<rect x="450" y="400" width="60" height="30" fill="' + ACC + '" stroke="' + T + '" stroke-width="4"/>';
      s += '<text x="480" y="474" text-anchor="middle" font-size="28" font-weight="700" fill="' + T + '">VÅRDCENTRAL</text>';
      s += person(210, 440, '#7C9A6B'); s += person(760, 440, ACC);
      return s;
    },
    cykel: function () {
      var s = fon();
      s += '<rect x="90" y="150" width="780" height="300" rx="16" fill="#E9E2D2" stroke="' + T + '" stroke-width="5"/>';
      s += '<rect x="90" y="330" width="780" height="120" fill="#C9BFA6"/>';
      s += '<line x1="90" y1="392" x2="870" y2="392" stroke="#FFFDF7" stroke-width="7" stroke-dasharray="34 26"/>';
      s += '<rect x="120" y="360" width="700" height="12" fill="#7C9A6B"/>';
      s += '<circle cx="300" cy="366" r="54" fill="none" stroke="' + T + '" stroke-width="7"/>';
      s += '<circle cx="440" cy="366" r="54" fill="none" stroke="' + T + '" stroke-width="7"/>';
      s += '<path d="M300 366 L350 280 L430 280 L440 366 M350 280 L390 366" fill="none" stroke="' + T + '" stroke-width="7" stroke-linecap="round"/>';
      s += '<path d="M430 280 L470 250" stroke="' + T + '" stroke-width="7" stroke-linecap="round"/>';
      s += '<circle cx="370" cy="250" r="22" fill="#F6D7B8" stroke="' + T + '" stroke-width="4"/>';
      s += '<text x="480" y="480" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">CYKELBANA</text>';
      return s;
    },
    lag: function () {
      var s = fon();
      s += '<path d="M330 170 L620 170 L660 210 L660 430 L330 430 Z" fill="#FFFDF7" stroke="' + T + '" stroke-width="6" stroke-linejoin="round"/>';
      s += '<path d="M620 170 L620 210 L660 210" fill="#EFE7D6" stroke="' + T + '" stroke-width="5"/>';
      s += '<text x="495" y="320" text-anchor="middle" font-size="150" font-weight="700" fill="' + ACC + '">§</text>';
      s += '<line x1="370" y1="380" x2="620" y2="380" stroke="' + KANT + '" stroke-width="6"/>';
      s += '<line x1="370" y1="404" x2="560" y2="404" stroke="' + KANT + '" stroke-width="6"/>';
      s += '<circle cx="480" cy="470" r="46" fill="' + GUL + '" stroke="' + T + '" stroke-width="5"/>';
      s += '<path d="M480 440 l10 22 24 3 -18 17 5 24 -21 -12 -21 12 5 -24 -18 -17 24 -3 z" fill="' + T + '"/>';
      return s;
    },
    budget: function () {
      var s = fon();
      var hojder = [110, 170, 230, 290];
      hojder.forEach(function (h, i) {
        s += '<rect x="' + (270 + i * 110) + '" y="' + (430 - h) + '" width="80" height="' + h + '" rx="8" fill="' + [ACC, '#7C9A6B', GUL, ROD][i] + '" stroke="' + T + '" stroke-width="4"/>';
      });
      s += '<line x1="240" y1="430" x2="730" y2="430" stroke="' + T + '" stroke-width="6"/>';
      s += '<circle cx="560" cy="180" r="52" fill="' + GUL + '" stroke="' + T + '" stroke-width="5"/>';
      s += '<text x="560" y="196" text-anchor="middle" font-size="44" font-weight="700" fill="' + T + '">kr</text>';
      s += '<text x="480" y="490" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">STATENS BUDGET</text>';
      return s;
    },
    eu: function () {
      var s = fon();
      s += '<rect x="250" y="120" width="460" height="300" rx="18" fill="#1B3F8B" stroke="' + T + '" stroke-width="6"/>';
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2 - Math.PI / 2;
        var x = 480 + Math.cos(a) * 108, y = 270 + Math.sin(a) * 108;
        s += '<path transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(0.85)" d="M0 -18 L5 -6 18 -6 8 2 12 15 0 8 -12 15 -8 2 -18 -6 -5 -6 Z" fill="' + GUL + '"/>';
      }
      s += '<text x="480" y="490" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">EUROPEISKA UNIONEN</text>';
      return s;
    },
    forordning: function () {
      var s = fon();
      s += '<path d="M350 150 L590 150 L630 190 L630 430 L350 430 Z" fill="#FFFDF7" stroke="' + T + '" stroke-width="6" stroke-linejoin="round"/>';
      [0, 1, 2, 3, 4].forEach(function (i) {
        s += '<line x1="390" y1="' + (210 + i * 34) + '" x2="' + (560 - (i % 2) * 40) + '" y2="' + (210 + i * 34) + '" stroke="' + KANT + '" stroke-width="7"/>';
      });
      s += '<circle cx="560" cy="392" r="40" fill="' + ROD + '" stroke="' + T + '" stroke-width="5"/>';
      s += '<text x="560" y="404" text-anchor="middle" font-size="34" font-weight="700" fill="#FFFDF7">S</text>';
      s += '<text x="480" y="490" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">FÖRORDNING</text>';
      return s;
    },
    statsminister: function () {
      var s = fon();
      s += '<rect x="300" y="150" width="360" height="280" rx="18" fill="#EFE7D6" stroke="' + T + '" stroke-width="6"/>';
      s += person(480, 360, '#2A5DB0', 1.7);
      s += '<rect x="404" y="196" width="152" height="40" rx="8" fill="' + GUL + '" stroke="' + T + '" stroke-width="4"/>';
      s += '<text x="480" y="224" text-anchor="middle" font-size="24" font-weight="700" fill="' + T + '">RIKSDAGEN</text>';
      s += '<path d="M330 430 L480 470 L630 430" fill="none" stroke="' + KANT + '" stroke-width="6"/>';
      return s;
    },
    gdpr: function () {
      var s = fon();
      s += '<rect x="380" y="160" width="200" height="290" rx="30" fill="#2B2A26" stroke="' + T + '" stroke-width="5"/>';
      s += '<rect x="400" y="190" width="160" height="230" rx="12" fill="#FFFDF7"/>';
      s += '<rect x="440" y="230" width="80" height="80" rx="14" fill="none" stroke="' + ACC + '" stroke-width="8"/>';
      s += '<path d="M456 270 l18 20 30 -38" fill="none" stroke="' + '#2E9E5B' + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<line x1="430" y1="350" x2="530" y2="350" stroke="' + KANT + '" stroke-width="7"/>';
      s += '<line x1="430" y1="376" x2="500" y2="376" stroke="' + KANT + '" stroke-width="7"/>';
      s += '<text x="480" y="500" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">PERSONUPPGIFTER</text>';
      return s;
    },
    roaming: function () {
      var s = fon();
      s += '<rect x="390" y="140" width="180" height="300" rx="26" fill="' + ACC + '" stroke="' + T + '" stroke-width="6"/>';
      s += '<rect x="408" y="180" width="144" height="210" rx="10" fill="#FFFDF7"/>';
      s += '<circle cx="480" cy="250" r="44" fill="none" stroke="' + T + '" stroke-width="6"/>';
      s += '<path d="M436 250 q44 -34 88 0 M450 272 q30 -22 60 0" fill="none" stroke="' + T + '" stroke-width="5"/>';
      s += '<text x="480" y="350" text-anchor="middle" font-size="34" font-weight="700" fill="#2E9E5B">0 kr</text>';
      s += '<text x="480" y="500" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">RING SOM HEMMA</text>';
      return s;
    },
    domstol: function () {
      var s = fon();
      s += '<path d="M300 180 L660 180 L620 220 L340 220 Z" fill="#EFE7D6" stroke="' + T + '" stroke-width="5" stroke-linejoin="round"/>';
      [0, 1, 2, 3].forEach(function (i) {
        s += '<rect x="' + (340 + i * 80) + '" y="220" width="34" height="180" fill="#FFFDF7" stroke="' + T + '" stroke-width="4"/>';
      });
      s += '<rect x="300" y="400" width="360" height="30" fill="#EFE7D6" stroke="' + T + '" stroke-width="5"/>';
      s += '<text x="480" y="490" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">DOMSTOL</text>';
      s += '<rect x="690" y="372" width="96" height="28" rx="8" fill="#8A6A4A" stroke="' + T + '" stroke-width="4"/>';
      s += '<g transform="rotate(-35 740 300)">';
      s += '<rect x="732" y="290" width="16" height="110" rx="6" fill="#B08354" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="700" y="250" width="80" height="44" rx="10" fill="#8A6A4A" stroke="' + T + '" stroke-width="5"/>';
      s += '<rect x="694" y="256" width="12" height="32" rx="4" fill="#6B4F35" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="774" y="256" width="12" height="32" rx="4" fill="#6B4F35" stroke="' + T + '" stroke-width="4"/>';
      s += '</g>';
      return s;
    },
    forvaltning: function () {
      var s = fon();
      s += hus(310, 400, 340, 210, 'platt', '#FFFDF7');
      s += '<rect x="350" y="250" width="70" height="70" fill="#BBDCE6" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="540" y="250" width="70" height="70" fill="#BBDCE6" stroke="' + T + '" stroke-width="4"/>';
      s += '<rect x="440" y="300" width="80" height="100" fill="#EFE7D6" stroke="' + T + '" stroke-width="4"/>';
      s += '<path d="M660 210 l90 0 l0 120 l-90 0 z" fill="#FFFDF7" stroke="' + T + '" stroke-width="5"/>';
      s += '<path d="M680 250 l50 0 M680 280 l50 0 M680 310 l32 0" stroke="' + KANT + '" stroke-width="6"/>';
      s += '<text x="480" y="470" text-anchor="middle" font-size="25" font-weight="700" fill="' + T + '">BESLUT</text>';
      return s;
    },
    kemi: function () {
      var s = fon();
      s += '<path d="M420 160 L420 260 L350 400 Q330 440 375 440 L585 440 Q630 440 610 400 L540 260 L540 160 Z" fill="#DDE8CE" stroke="' + T + '" stroke-width="6" stroke-linejoin="round"/>';
      s += '<path d="M362 350 L598 350 L610 400 Q630 440 585 440 L375 440 Q330 440 350 400 Z" fill="#9FD3B4" opacity="0.9"/>';
      s += '<rect x="410" y="140" width="140" height="26" rx="8" fill="#FFFDF7" stroke="' + T + '" stroke-width="5"/>';
      s += '<circle cx="450" cy="390" r="14" fill="#FFFDF7" stroke="' + ACC + '" stroke-width="4"/>';
      s += '<circle cx="510" cy="410" r="10" fill="#FFFDF7" stroke="' + ACC + '" stroke-width="4"/>';
      s += '<path d="M690 270 L770 270 L730 190 Z" fill="' + GUL + '" stroke="' + T + '" stroke-width="5" stroke-linejoin="round"/>';
      s += '<text x="730" y="260" text-anchor="middle" font-size="34" font-weight="700" fill="' + T + '">!</text>';
      var B = '#B9824F';
      s += '<circle cx="190" cy="262" r="20" fill="' + B + '" stroke="' + T + '" stroke-width="4"/><circle cx="270" cy="262" r="20" fill="' + B + '" stroke="' + T + '" stroke-width="4"/>';
      s += '<ellipse cx="230" cy="380" rx="56" ry="62" fill="' + B + '" stroke="' + T + '" stroke-width="5"/>';
      s += '<ellipse cx="230" cy="390" rx="30" ry="34" fill="#E6C49C"/>';
      s += '<circle cx="230" cy="296" r="46" fill="' + B + '" stroke="' + T + '" stroke-width="5"/>';
      s += '<ellipse cx="230" cy="312" rx="18" ry="13" fill="#E6C49C"/><circle cx="230" cy="306" r="6" fill="' + T + '"/>';
      s += '<circle cx="214" cy="286" r="5" fill="' + T + '"/><circle cx="246" cy="286" r="5" fill="' + T + '"/>';
      s += '<circle cx="186" cy="430" r="18" fill="' + B + '" stroke="' + T + '" stroke-width="4"/><circle cx="274" cy="430" r="18" fill="' + B + '" stroke="' + T + '" stroke-width="4"/>';
      s += '<text x="480" y="500" text-anchor="middle" font-size="26" font-weight="700" fill="' + T + '">KEMIKALIER I LEKSAKER</text>';
      return s;
    }
  };

  function svgScen(namn) {
    var kropp = (SCENER[namn] || SCENER.lag)();
    return '<svg viewBox="0 0 ' + VBW + ' ' + VBH + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Tecknad bild av beslutet">' + kropp + '</svg>';
  }

  /* ---------- render ---------- */
  function render() {
    var n = D.NIV[S.niva], u = n.upp[S.i];
    el('fragText').textContent = u.fraga;
    el('svarText').textContent = '';
    el('nasta').hidden = true;
    S.svart = false; S.fel = 0;
    el('nivaKnapp').textContent = 'Nivå ' + n.nr;
    el('stjarnText').textContent = String(S.stjarnorNiva);
    el('scen').innerHTML = svgScen(u.scen);

    var k = el('kort');
    k.innerHTML = '';
    u.kort.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'svarskort'; b.textContent = text;
      b.addEventListener('click', function () { svarKort(i); });
      k.appendChild(b);
    });
    sag(u.fraga);
  }

  function ratta(u) {
    S.svart = true;
    S.stjarnorNiva++; S.stjarnorTot++;
    el('stjarnText').textContent = String(S.stjarnorNiva);
    el('svarText').textContent = u.rattText;
    sag(u.rattText);
    blip(880, 0.3);
    el('nasta').hidden = false;
    var ratt = el('kort').children[u.ratt];
    if (ratt) ratt.classList.add('ratt');
  }

  function fel(u, knappEl) {
    S.fel++;
    rapportera('hint', 1);
    if (S.fel === 1) {
      el('svarText').textContent = u.tips;
      sag(u.tips);
      blip(300, 0.2);
      if (knappEl) knappEl.classList.add('lagre');
      setTimeout(function () { if (knappEl) knappEl.classList.remove('lagre'); }, 700);
    } else {
      S.svart = true;
      el('svarText').textContent = u.rattText + ' ' + u.forkl;
      sag(u.rattText);
      blip(330, 0.35);
      el('nasta').hidden = false;
      var ratt = el('kort').children[u.ratt];
      if (ratt) ratt.classList.add('ratt', 'pulseraknapp');
    }
  }

  function svarKort(i) {
    if (S.svart) return;
    var u = D.NIV[S.niva].upp[S.i];
    if (i === u.ratt) { ratta(u); }
    else {
      var knapp = el('kort').children[i];
      if (knapp) knapp.classList.add('fel');
      setTimeout(function () { if (knapp) knapp.classList.remove('fel'); }, 650);
      fel(u, knapp);
    }
  }

  /* ---------- nivåer ---------- */
  function startaNiva(n) {
    S.niva = n; S.i = 0; S.stjarnorNiva = 0; S.fel = 0;
    var nv = D.NIV[n];
    render();
    sag(nv.intro);
    rapportera('level', nv.nr);
  }

  function nasta() {
    var n = D.NIV[S.niva];
    if (S.i < n.upp.length - 1) {
      S.i++;
      render();
      return;
    }
    var ruta = el('ruta');
    el('rutaSiffra').textContent = S.stjarnorNiva + ' av ' + n.upp.length + ' stjärnor';
    if (S.niva < D.NIV.length - 1) {
      el('rutaText').textContent = n.slut;
      el('rutaKnapp').textContent = 'Nivå ' + D.NIV[S.niva + 1].nr;
      sag(n.slut);
      window.__slutKnapp = 'niv';
    } else {
      el('rutaText').textContent = D.SLUTLINJE;
      el('rutaSiffra').textContent = S.stjarnorTot + ' av 15 stjärnor';
      el('rutaKnapp').textContent = 'Spela igen';
      sag(D.SLUTLINJE);
      window.__slutKnapp = 'igen';
      rapportera('round_done', Math.round(S.stjarnorTot / 15 * 100));
    }
    ruta.hidden = false;
    blip(1046, 0.4);
  }

  /* ---------- start ---------- */
  function spela() {
    el('startskarm').hidden = true;
    el('hud').hidden = false;
    el('spel').hidden = false;
    S.play = true;
    S.stjarnorTot = 0;
    rapportera('round_start', 1);
    startaNiva(0);
  }

  document.addEventListener('DOMContentLoaded', function () {
    el('spela').addEventListener('click', spela);
    el('nasta').addEventListener('click', nasta);
    el('rutaKnapp').addEventListener('click', function () {
      el('ruta').hidden = true;
      if (window.__slutKnapp === 'igen') { S.stjarnorTot = 0; startaNiva(0); }
      else startaNiva(S.niva + 1);
    });
    el('ljud').addEventListener('click', function () {
      S.ljud = !S.ljud;
      el('ljud').textContent = S.ljud ? '🔊' : '🔇';
      el('ljud').setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
      el('ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Slå på ljudet');
      if (!S.ljud && window.__rostStopp) window.__rostStopp();
      if (!S.ljud) rapportera('sound_off', 1);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !el('nasta').hidden) { el('nasta').click(); return; }
      var i = ['1', '2', '3', '4'].indexOf(e.key);
      if (i >= 0 && el('kort').children[i]) el('kort').children[i].click();
    });
  });
})();
