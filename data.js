// Údaje převzaté z beethovendc.com (26. 11. 2026) – týmy a funkce nechat klub zkontrolovat.
window.T = [
 {nick:'Evča',name:'Mgr. Eva Vlková',role:'Zakladatelka a majitelka',teams:['D1','Dance mix','Přípravky'],more:['Prezidentka Czech Dance Organization','Mezinárodní porotkyně IDO','Manažerka organizačního týmu'],motto:'vizionář, workoholik, pyšná mamča syna Adama',img:'eva',alt:'eva-les'},
 {nick:'Liduš',name:'Mgr. Lída Karlík Fišrová',role:'Choreografka a trenérka',teams:['JVK','HVK','Dance Fitness'],more:['Sóla, dua, malé skupiny, formace','Viceprezidentka CDO pro Ústecký kraj','PR manažerka klubu'],motto:'kloboučník, kočkomil, lidumil, kápo přes sociální sítě',img:'lida',alt:'lida-les'},
 {nick:'Pája',name:'Mgr. Pavla Hlavatá',role:'Choreografka a trenérka',teams:['D1'],more:['Pedagožka na 1. stupni ZŠ','Porotkyně CDO'],motto:'pyšná máma dcery Emmy, expert na pletení a domácí kutilství',img:'paja',alt:'paja-2'},
 {nick:'Ája',name:'Alexandra Štejnarová',role:'Choreografka a trenérka',teams:['JVK','HVK'],more:['Sóla, dua, malé skupiny'],motto:'hvězda, akrobatka, nejupovídanější beethoveňák',img:'aja',pos:'76% 20%',alt:'aja-les'},
 {nick:'Alička',name:'Alice Svobodová',role:'Choreografka a trenérka',teams:['JVK','HVK'],more:['Sóla, dua, malé skupiny'],motto:'sporťák, kočka, svérázný hlas',img:'alice',alt:'alice-2'},
 {nick:'Šachy',name:'Michaela Šachová',role:'Externí spolupracovnice',teams:[],more:['Pedagožka na základní škole','Porotkyně CDO'],motto:'stage manager, pejskař, srdcař, motivátor',img:'michaela',alt:'michaela-2'},
 {nick:'Koudy',name:'Mgr. Eva Koudelová',role:'Externí spolupracovnice',teams:[],more:['Pedagožka na základní škole','Moderátorka'],motto:'snowboarďák, videomaker, běžec, srdcař',img:'koudy',alt:'koudy-les'}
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
 <footer><span>Taneční klub Beethoven D.C., IČO 70892709. Fotografie: archiv klubu.</span><span>Návrh webu: <a href="https://patrikfanta.cz/">Patrik Fanta</a></span></footer>`;
