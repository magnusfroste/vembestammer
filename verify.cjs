#!/usr/bin/env node
/* verify.cjs – oberoende kontroller av Vem bestämmer? Kör: node verify.cjs */
'use strict';
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const PUB = path.join(HERE, 'public');
let fel = 0, ok = 0;
function kolla(namn, villkor, detalj) {
  if (villkor) { ok++; console.log('OK   ' + namn); }
  else { fel++; console.log('FEL  ' + namn + (detalj ? '  -> ' + detalj : '')); }
}

const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');

global.window = {};
require(path.join(PUB, 'data.js'));
const D = global.window.DL;

/* 1. struktur */
kolla('3 nivåer', D.NIV.length === 3, String(D.NIV.length));
const uppgifter = [].concat.apply([], D.NIV.map(n => n.upp));
kolla('15 uppgifter', uppgifter.length === 15, String(uppgifter.length));
kolla('5 uppgifter per nivå', D.NIV.every(n => n.upp.length === 5));
kolla('unika frågor', new Set(uppgifter.map(u => u.fraga)).size === 15);

/* 2. OBEROENDE FACIT – handskrivet här, inte läst ur data.js.
   Varje rad är frågans institution enligt grundlagar och offentlig förvaltning. */
const FACIT = [
  ['Kommunen', 'Kommunen', 'Regionen', 'Regionen', 'Kommunen'],
  ['Riksdagen', 'Riksdagen', 'Regeringen', 'Regeringen', 'Riksdagen'],
  ['EU', 'EU', 'Domstolen', 'Domstolen', 'EU']
];

D.NIV.forEach((n, ni) => {
  n.upp.forEach((u, i) => {
    const id = 'N' + (ni + 1) + '-' + (i + 1);
    kolla(id + ' har fraga/scen/kort/rattText/tips/forkl',
      !!(u.fraga && u.scen && u.rattText && u.tips && u.forkl));
    kolla(id + ' 3 eller 4 olika kort', Array.isArray(u.kort) &&
      (u.kort.length === 3 || u.kort.length === 4) && new Set(u.kort).size === u.kort.length,
      String(u.kort && u.kort.length));
    kolla(id + ' rätt index pekar på ett kort', u.ratt >= 0 && u.ratt < u.kort.length, String(u.ratt));
    kolla(id + ' facit stämmer', u.kort[u.ratt] === FACIT[ni][i],
      u.kort[u.ratt] + ' != ' + FACIT[ni][i]);
    const svarOrd = u.kort[u.ratt].toLowerCase();
    const iFragan = new RegExp('(^|[^a-zåäö])' + svarOrd + '($|[^a-zåäö])').test(u.fraga.toLowerCase());
    kolla(id + ' rätt svar står inte i frågan', !iFragan);
    kolla(id + ' rätt svar nämns i rättText',
      u.rattText.toLowerCase().indexOf(u.kort[u.ratt].toLowerCase().replace('regionen', 'region')) >= 0 ||
      u.rattText.toLowerCase().indexOf(u.kort[u.ratt].toLowerCase().replace('kommunen', 'kommun')) >= 0 ||
      u.rattText.toLowerCase().indexOf(u.kort[u.ratt].toLowerCase().replace('riksdagen', 'riksdag')) >= 0 ||
      u.rattText.toLowerCase().indexOf(u.kort[u.ratt].toLowerCase().replace('regeringen', 'regering')) >= 0 ||
      u.rattText.toLowerCase().indexOf(u.kort[u.ratt].toLowerCase().replace('domstolen', 'domstol')) >= 0,
      u.rattText);
    kolla(id + ' scenen finns i app.js', app.indexOf("'" + u.scen + "'") >= 0 ||
      app.indexOf(u.scen + ':') >= 0, u.scen);
    /* nivå 1 och 2 ska inte ha EU/domstol som lockbete; nivå 3 ska ha fyra kort */
    if (ni < 2) kolla(id + ' bara kommun/region/riksdag/regering', u.kort.every(k =>
      ['Kommunen', 'Regionen', 'Riksdagen', 'Regeringen'].indexOf(k) >= 0), u.kort.join(','));
    if (ni === 2) kolla(id + ' fyra kort i nivå 3', u.kort.length === 4, String(u.kort.length));
  });
});

/* 3. röst och kod */
const meningar = D.allaMeningar();
const texter = meningar.map(m => m.text);
kolla('alla meningar unika', new Set(texter).size === texter.length);
kolla('minst 65 repliker', texter.length >= 65, String(texter.length));
kolla('inga tomma repliker', texter.every(t => t && t.trim().length > 0));
let lines = {};
try {
  const src = fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8');
  lines = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
} catch (e) { kolla('lines.js går att läsa', false, e.message); }
const saknade = texter.filter(t => !lines[t]);
kolla('varje mening har en röstpost', saknade.length === 0, saknade.slice(0, 3).join(' | '));
const saknadeFiler = Object.keys(lines).filter(t => !fs.existsSync(path.join(PUB, 'ljud', lines[t] + '.mp3')));
kolla('varje röstpost har en mp3-fil', saknadeFiler.length === 0, saknadeFiler.slice(0, 3).join(' | '));
kolla('frågorna är inlästa (minst 15 med ?)', texter.filter(t => t.endsWith('?')).length >= 15,
  String(texter.filter(t => t.endsWith('?')).length));

kolla('ingen talsyntes i koden', app.indexOf('speechSynthesis') < 0 && html.indexOf('speechSynthesis') < 0);
kolla('mp3-rastret laddas före appen', html.indexOf('ljud/lines.js') < html.indexOf('app.js'));
kolla('kotten.js finns med', html.indexOf('skolappar.org/kotten.js') > 0);
kolla('appen rapporterar round_start', app.indexOf("'round_start'") > 0);
kolla('appen rapporterar round_done', app.indexOf("'round_done'") > 0);

console.log('\n' + ok + ' OK, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
