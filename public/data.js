/* Vem bestämmer? – uppgifterna. All text byggs här så generate.py kan spela in exakt det appen säger. */
(function () {
  'use strict';

  var NIV = [
    {
      nr: 1,
      intro: 'Nivå 1. Kommun och region.',
      slut: 'Bra! Nu vet du vad kommunen och regionen bestämmer.',
      upp: [
        {
          scen: 'mat', fraga: 'Vem bestämmer vad som serveras till skollunch i din kommun?',
          kort: ['Kommunen', 'Regionen', 'Riksdagen'], ratt: 0,
          rattText: 'Kommunen bestämmer om skollunchen.',
          tips: 'Tänk på vem som driver grundskolan i din kommun.',
          forkl: 'Grundskolan är kommunens ansvar, och kommunen bestämmer meny och budget för skolmaten.'
        },
        {
          scen: 'bibliotek', fraga: 'Vem bestämmer om det ska byggas ett nytt bibliotek i din kommun?',
          kort: ['Kommunen', 'Regionen', 'Riksdagen'], ratt: 0,
          rattText: 'Kommunen bestämmer om biblioteket.',
          tips: 'Biblioteket ligger i kommunen och drivs av kommunen.',
          forkl: 'Biblioteken är en kommunal verksamhet. Kommunfullmäktige beslutar om nya lokaler och om bibliotekets budget.'
        },
        {
          scen: 'buss', fraga: 'Vem ansvarar för bussarna och tågen i kollektivtrafiken i ditt län?',
          kort: ['Kommunen', 'Regionen', 'Riksdagen'], ratt: 1,
          rattText: 'Regionen ansvarar för kollektivtrafiken.',
          tips: 'Det är länets politiker, inte kommunens, som sköter bussarna.',
          forkl: 'Regionen är regional kollektivtrafikmyndighet och bestämmer om linjer, tidtabeller och biljetter.'
        },
        {
          scen: 'vard', fraga: 'Vem bestämmer om en ny vårdcentral ska öppna i länet?',
          kort: ['Kommunen', 'Regionen', 'Riksdagen'], ratt: 1,
          rattText: 'Regionen bestämmer om vårdcentralen.',
          tips: 'Sjukvården sköts av regionen, inte av kommunen.',
          forkl: 'Regionen ansvarar för hälso- och sjukvården och planerar var vårdcentralerna ska ligga.'
        },
        {
          scen: 'cykel', fraga: 'Vem bestämmer om en gata i din stad ska få en cykelbana?',
          kort: ['Kommunen', 'Regionen', 'Riksdagen'], ratt: 0,
          rattText: 'Kommunen bestämmer om cykelbanan.',
          tips: 'Det är kommunen som sköter gatorna inne i staden.',
          forkl: 'Kommunen ansvarar för gator och vägar inom kommunen. Staten sköter de stora europavägarna.'
        }
      ]
    },
    {
      nr: 2,
      intro: 'Nivå 2. Riksdagen och regeringen.',
      slut: 'Bra! Du kan skillnaden mellan riksdagen och regeringen.',
      upp: [
        {
          scen: 'lag', fraga: 'Vem stiftar en ny lag om hjälm på elsparkcykel?',
          kort: ['Riksdagen', 'Regeringen', 'Kommunen'], ratt: 0,
          rattText: 'Riksdagen stiftar lagen.',
          tips: 'Lagar beslutas av de folkvalda i riksdagen.',
          forkl: 'Riksdagen stiftar Sveriges lagar. Regeringen föreslår ofta en lag, men det är riksdagen som beslutar.'
        },
        {
          scen: 'budget', fraga: 'Vem beslutar hur mycket pengar staten ska satsa på skolan nästa år?',
          kort: ['Riksdagen', 'Regeringen', 'Kommunen'], ratt: 0,
          rattText: 'Riksdagen beslutar om statsbudgeten.',
          tips: 'Budgeten för hela staten beslutas i riksdagen.',
          forkl: 'Regeringen lägger ett förslag till statsbudget, men riksdagen beslutar om den.'
        },
        {
          scen: 'eu', fraga: 'Vem leder Sveriges förhandlingar med EU och skriver avtal med andra länder?',
          kort: ['Riksdagen', 'Regeringen', 'Kommunen'], ratt: 1,
          rattText: 'Regeringen leder förhandlingarna.',
          tips: 'Det är regeringen som styr landet och talar med andra länder.',
          forkl: 'Regeringen leder utrikespolitiken och förhandlar med EU och andra länder.'
        },
        {
          scen: 'forordning', fraga: 'Vem skriver de detaljerade förordningar som säger hur en lag ska tillämpas?',
          kort: ['Riksdagen', 'Regeringen', 'Kommunen'], ratt: 1,
          rattText: 'Regeringen skriver förordningarna.',
          tips: 'Riksdagen stiftar lagen – någon måste fylla i detaljerna.',
          forkl: 'Riksdagen stiftar lagen och regeringen utfärdar förordningar som säger hur den ska följas.'
        },
        {
          scen: 'statsminister', fraga: 'Vem röstar fram Sveriges statsminister?',
          kort: ['Riksdagen', 'Regeringen', 'Kommunen'], ratt: 0,
          rattText: 'Riksdagen röstar fram statsministern.',
          tips: 'Statsministern måste godkännas av de folkvalda.',
          forkl: 'Talmannen föreslår en statsminister och riksdagen röstar om förslaget.'
        }
      ]
    },
    {
      nr: 3,
      intro: 'Nivå 3. EU, domstolen och myndigheterna.',
      slut: 'Snyggt! Du vet var besluten fattas.',
      upp: [
        {
          scen: 'gdpr', fraga: 'Vem bestämmer reglerna för hur företag får spara våra personuppgifter?',
          kort: ['EU', 'Riksdagen', 'Regeringen', 'Domstolen'], ratt: 0,
          rattText: 'EU bestämmer reglerna om personuppgifter.',
          tips: 'Reglerna heter GDPR och gäller i hela Europa.',
          forkl: 'GDPR är en EU-förordning som gäller direkt i alla medlemsländer, även Sverige.'
        },
        {
          scen: 'roaming', fraga: 'Vem bestämmer att det inte ska kosta extra att ringa med mobilen i ett annat europeiskt land?',
          kort: ['EU', 'Riksdagen', 'Regeringen', 'Domstolen'], ratt: 0,
          rattText: 'EU bestämmer om roamingavgifterna.',
          tips: 'Det är en regel som gäller i alla EU-länder samtidigt.',
          forkl: 'EU har beslutat att roaming ska kosta som hemma inom unionen. Det gäller i alla medlemsländer.'
        },
        {
          scen: 'domstol', fraga: 'Vem avgör om en person är skyldig till ett brott?',
          kort: ['EU', 'Riksdagen', 'Regeringen', 'Domstolen'], ratt: 3,
          rattText: 'Domstolen avgör om personen är skyldig.',
          tips: 'Det är inte politikerna som dömer i ett enskilt mål.',
          forkl: 'Domstolen dömer i enskilda mål. Riksdagen skriver lagen, men domstolen prövar varje fall.'
        },
        {
          scen: 'forvaltning', fraga: 'Vem prövar om en kommun har brutit mot lagen när den avslagit en ansökan?',
          kort: ['EU', 'Riksdagen', 'Regeringen', 'Domstolen'], ratt: 3,
          rattText: 'Domstolen prövar kommunens beslut.',
          tips: 'Den som är missnöjd med ett beslut kan överklaga till en domstol.',
          forkl: 'Förvaltningsrätten prövar om myndigheter och kommuner har följt lagen.'
        },
        {
          scen: 'kemi', fraga: 'Vem bestämmer vilka kemikalier som får användas i leksaker som säljs i Europa?',
          kort: ['EU', 'Riksdagen', 'Regeringen', 'Domstolen'], ratt: 0,
          rattText: 'EU bestämmer om kemikalierna.',
          tips: 'Reglerna gäller för leksaker i hela EU.',
          forkl: 'EU:s kemikalielagstiftning Reach bestämmer vilka ämnen som får finnas i varor, till exempel leksaker.'
        }
      ]
    }
  ];

  var SLUTLINJE = 'Alla tre nivåerna är klara! Du vet vem som bestämmer.';

  function allaMeningar() {
    var ut = [];
    NIV.forEach(function (n) {
      ut.push({ text: n.intro, röst: 'sv' });
      ut.push({ text: n.slut, röst: 'sv' });
      n.upp.forEach(function (u) {
        ut.push({ text: u.fraga, röst: 'sv' });
        ut.push({ text: u.rattText, röst: 'sv' });
        ut.push({ text: u.tips, röst: 'sv' });
        ut.push({ text: u.forkl, röst: 'sv' });
      });
    });
    ut.push({ text: SLUTLINJE, röst: 'sv' });
    return ut;
  }

  window.DL = { NIV: NIV, SLUTLINJE: SLUTLINJE, allaMeningar: allaMeningar };
})();
