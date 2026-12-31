// Trenéři z beethovendc.com (26. 11. 2026), týmy podle rozvrhu klubu od 2. 9. 2026 (grafiky z WhatsAppu 5. 12.). Nechat klub zkontrolovat.
window.T = [
 {nick:'Eva',name:'Mgr. Eva Vlková',cls:'Trenér I. třídy disciplín CDO, porotce CDO',role:'Zakladatelka klubu, prezident TK BEETHOVEN D.C., prezident CDO',teams:['Přípravka','MINI D1','MINI D2'],more:['Mezinárodní porotkyně IDO','Manažerka organizačního týmu'],motto:'vizionář, workoholik, pyšná mamča syna Adama',img:'eva',alt:'eva-les'},
 {nick:'Liduš',name:'Mgr. Lída Karlík Fišrová',cls:'Trenér III. třídy disciplín CDO (studium Trenér II. třídy od 2027), porotce CDO, mezinárodní porotce IDO, předseda komise CDO, viceprezident CDO Ústeckého kraje',role:'Choreografka a trenérka',teams:['J1','HVK'],more:['Sóla, dua, malé skupiny, formace; specialistka na extraligu','PR manažerka klubu'],motto:'kloboučník, kočkomil, lidumil, kápo přes sociální sítě',img:'lida',alt:'lida-les'},
 {nick:'Pája',name:'Mgr. Pavla Hlavatá',cls:'Trenér I. třídy, porotce CDO',role:'Choreografka a trenérka',teams:['HVK 2'],more:['Pedagožka na 1. stupni ZŠ'],motto:'pyšná máma dcery Emmy, expert na pletení a domácí kutilství',img:'paja',pos:'50% 32%',alt:'paja-2'},
 {nick:'Ája',name:'Alexandra Štejnarová',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027), porotce CDO',role:'Choreografka a trenérka',teams:['D1'],more:['Sóla, dua, malé skupiny; MINI, DĚTI, JVK, HVK'],motto:'hvězda, akrobatka, nejupovídanější beethoveňák',img:'aja',pos:'50% 29%',alt:'aja-les'},
 {nick:'Alička',name:'Mgr. Alice Svobodová',cls:'Trenér II. třídy disciplín CDO, porotce CDO',role:'Choreografka a trenérka',teams:['J1'],more:['Sóla, dua, malé skupiny; DĚTI, JVK, HVK'],motto:'sporťák, kočka, svérázný hlas',img:'alice',pos:'45% 29%',alt:'alice-2'}
];
window.D = [
 {name:'Mgr. Michaela Vostrá',cls:'Trenér IV. třídy disciplín CDO, porotce CDO',teams:['MINI D1'],img:'sachova',what:'sóla, dua, malé skupiny; MINI, DĚTI'},
 {name:'Eliška Francová',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',teams:['D1'],img:'eliska',about:'Studentka speciální pedagogiky, pejskařka',what:'sóla, dua, malé skupiny; MINI, DĚTI, JVK, HVK'},
 {name:'Niky Gajarská',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',teams:['MINI D1'],img:'niky',what:'sóla, dua, malé skupiny; MINI, DĚTI, JVK, HVK'},
 {name:'Terka Svobodová',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',teams:['MINI D2','Dance Mix'],img:'terka',what:'sóla, dua, malé skupiny; MINI, DĚTI'},
 {name:'Ing. Nela Bušovská',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',teams:['Přípravka'],img:'nela',what:'sóla, dua; MINI 2'}
];
window.N = [
 {name:'Tereza Schatzová',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',img:'schatzova',teams:['MINI D2'],what:'sóla, dua; MINI, DĚTI'},
 {name:'Sebastian Pinc',cls:'Trenér IV. třídy disciplín CDO (studium Trenér III. třídy od 2027)',img:'pinc',role:'Trenér',teams:['D1'],what:'sóla, dua; DĚTI, JVK'},
 {name:'Kateřina Kubátová',role:'Asistentka',img:'kubatova',cls:'Asistent (studium Trenér IV. třídy od 2027)',teams:['Přípravka'],what:'sóla, dua; MINI'}
];
window.A = [
 {name:'Vali Hlinovská',what:'JVK, Přípravka, Dance Mix',img:'vali'},
 {name:'Azízka Kharboutli',what:'Přípravka, Dance Mix',img:'aziza'},
 {name:'Terka Svobodová',what:'Přípravka, Dance Mix',img:'terka'},
 {name:'Adam Fric',what:'D1',img:'adam'},
 {name:'Eliška Francová',what:'D1',img:'eliska'}
];
window.$ = (s,r=document)=>r.querySelector(s);
window.h = (el,html)=>{ $(el).innerHTML = html; };
window.teamsText = t => t.teams.length ? t.teams.join(', ') : t.role;
window.kontakt = () => `
 <div class="k"><div><h2>Přijď si to zkusit</h2><p>Kancelář v ZŠ Beethovenova (vedle hasičů), Beethovenova 662/21, Chomutov. Denně od 15:30.</p></div>
 <ul><li><a href="tel:+420777339118">+420 777 339 118</a><span>Eva Vlková, šéftrenérka</span></li>
 <li><a href="tel:+420605519756">+420 605 519 756</a><span>Lída Karlík Fišrová, choreografka</span></li>
 <li><a href="mailto:beethovendcchomutov@seznam.cz">beethovendcchomutov@seznam.cz</a><span>nábor a dotazy</span></li>
 <li><a href="https://www.instagram.com/beethovendcchomutov/">@beethovendcchomutov</a><span>Instagram klubu</span></li></ul></div>
 <div class="pod"><img src="img/podpora.png" alt="Finanční podpora: Město Chomutov, Národní sportovní agentura, Czech Dance Organization, IDO"></div>
 <footer><span>Taneční klub Beethoven D.C., IČO 70892709. Fotografie: archiv klubu.</span><span>Web vytvořil <a href="https://patrikfanta.cz/">Patrik Fanta</a></span></footer>`;

// Rozvrh od 2. 9. 2026 (mění se po půl roce). d: 0 po … 5 so; k: s soutěžní, n nesoutěžní, i individuální
window.R = [
 {d:0,t:'15:30–16:30',n:'IT',k:'i'},{d:0,t:'16:30–17:30',n:'Dance Mix',k:'n'},{d:0,t:'17:30–19:00',n:'D1',k:'s'},{d:0,t:'19:00–20:00',n:'IT',k:'i'},
 {d:1,t:'16:00–17:00',n:'IT',k:'i'},{d:1,t:'17:00–19:00',n:'J1',k:'s'},{d:1,t:'19:00–20:00',n:'IT',k:'i'},
 {d:2,t:'15:30–16:30',n:'MINI D2',k:'s'},{d:2,t:'16:30–17:50',n:'MINI D1',k:'s'},{d:2,t:'17:50–19:10',n:'D1',k:'s'},{d:2,t:'19:15–20:45',n:'HVK',k:'s'},
 {d:3,t:'16:00–16:50',n:'Přípravka',k:'n'},{d:3,t:'17:00–19:00',n:'J1',k:'s'},{d:3,t:'19:00–20:00',n:'HVK 2',k:'s'},
 {d:4,t:'15:30–17:00',n:'MINI D2',k:'s'},{d:4,t:'17:00–18:30',n:'MINI D1',k:'s'},{d:4,t:'18:30–19:30',n:'IT',k:'i'},{d:4,t:'19:30–21:00',n:'HVK',k:'s'},
];
// Víkendy 9. 1. – 28. 2. 2027: rozpis od klubu (29. 12.), sobota 23. 1. Eva do 13:00 dle hlasovky. [čas, skupina, kdo]
window.W = [
 [['So 9. 1.',[['8:00–10:00','MINI D1','Eva'],['10:00–15:00','DVK','Ája']]],['Ne 10. 1.',[['9:00–14:00','JVK','Alička'],['14:00–18:00','HVK','Liduš']]]],
 [['So 16. 1.',[['8:00–10:00','MINI D1','Eva'],['10:00–16:00','DVK','Ája']]],['Ne 17. 1.',[['10:00–15:00','HVK','Liduš'],['16:00–19:00','JVK','Alička']]]],
 [['So 23. 1.',[['8:00–13:00','MINI D1','Eva']]],['Ne 24. 1.',[['9:00–14:00','JVK','Alička']]]],
 [['So 30. 1. (malá tělocvična)',[['8:00–10:00','MINI D1','Eva'],['čas bude upřesněn','HVK 2','Pája']]],['So 30. 1. (velká tělocvična)',[['9:00–13:00','DVK','Ája, HVK na skupiny'],['13:00–15:00','HVK','Liduš']]],['Ne 31. 1.',[['10:00–15:00','JVK','Liduš']]]],
 [['So 6. 2.',[['8:00–10:00','MINI D1','Eva'],['10:00–14:00','DVK, JVK','dle domluvy']]],['7.–13. 2.',[['','','Jarní prázdniny, volno']]],['Ne 14. 2.',[['13:00–16:00','HVK','Liduš'],['16:00–19:00','JVK','Alička / Liduš']]]],
 [['So 20. 2.',[['8:00–10:00','MINI D1','Eva'],['10:00–14:00','HVK','Liduš']]],['Ne 21. 2.',[['10:00–14:00','JVK','Alička']]]],
 [['So 27. 2.',[['8:00–10:00','MINI D1','Eva'],['10:00–15:00','DVK','Ája']]],['Ne 28. 2.',[['10:00–14:00','HVK','Liduš'],['16:00–19:00','JVK','Liduš']]]]
];
window.DNY = ['Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota'];
window.ZK = ['Po','Út','St','Čt','Pá','So'];
window.TM = [
 {id:'mini-d2',n:'MINI D2',k:'s',vek:'ročníky 2020–2022',hl:'Mgr. Eva Vlková',tr:'Tereza Schatzová, Tereza Svobodová',po:'Soutěžní forma Disco Dance a Disco Show',u:'vítěz MČR 2026'},
 {id:'mini-d1',n:'MINI D1',k:'s',vek:'ročníky 2018–2020',hl:'Mgr. Eva Vlková',tr:'Niky Gajarská, Mgr. Michaela Vostrá',po:'Soutěžní forma Disco Dance a Disco Show',u:'2. místo MČR 2026'},
 {id:'d1',n:'D1',k:'s',vek:'8–12 let',hl:'Alexandra Štejnarová',tr:'Sebastian Pinc, Eliška Francová',po:'Soutěžní forma Disco Dance a Disco Show – Extraliga',u:'vicemistr ČR 2026'},
 {id:'j1',n:'J1',k:'s',vek:'12–15 let',hl:'Mgr. Lída Karlík Fišrová, Mgr. Alice Svobodová',tr:'',po:'Soutěžní forma Disco Dance a Disco Show – Extraliga',u:'mistři ČR 2026'},
 {id:'hvk',n:'HVK',k:'s',vek:'od 16 let',hl:'Mgr. Lída Karlík Fišrová',tr:'',po:'Soutěžní forma Disco Dance a Disco Show – Extraliga',u:'vicemistři ČR 2026'},
 {id:'hvk2',n:'HVK 2',k:'s',vek:'hobby, ročníky 1996 a starší',hl:'Mgr. Pavla Hlavatá',tr:'',po:'Soutěžní forma Disco Show',u:''},
 {id:'priprava',n:'Přípravka',k:'n',vek:'ročníky 2020–2022',hl:'Mgr. Eva Vlková',tr:'Ing. Nela Bušovská, Kateřina Kubátová',po:'',u:'v září a říjnu se rozhoduje, zda přejít do soutěžního týmu MINI D2'},
 {id:'dancemix',n:'Dance Mix',k:'n',vek:'ročníky 2019 a starší',hl:'Tereza Svobodová',tr:'',po:'',u:''}
];
window.casy = n => R.filter(e => e.n.split(', ').includes(n) && e.k !== 'i').map(e => ZK[e.d] + ' ' + e.t);
window.S = [
 {d:'březen 2027 (upřesní se)',m:'Louny, Elitery',s:'Pohárová soutěž, formace'},
 {d:'11. 4. 2027',m:'Jablonec nad Nisou',s:'Regionální kolo CDM, formace'},
 {d:'16. 5. 2027',m:'Chomutov',s:'Zemské kolo CDM, formace'},
 {d:'29.–30. 5. 2027',m:'Praha',s:'Grand finále MČR CDM, formace'},
 {d:'17.–20. 6. 2027',m:'Chomutov',s:'IDO mistrovství Evropy disco dance (formace, sólo, duo, malé skupiny)'},
 {d:'14.–17. 10. 2027',m:'Bratislava',s:'IDO mistrovství světa disco dance (formace, sólo, duo, malé skupiny)'}
];
