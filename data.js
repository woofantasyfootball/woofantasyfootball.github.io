/* ===== Woo Fantasy League data. ESPN league 848216391, pulled Dec 22 2026, plus the league history doc. ===== */
const MANAGERS = {
  sop:   { name: "Sop",   full: "Michael Sopko",      aka: "" ,   div: "East" },
  kurt:  { name: "Kurt",  full: "Kurt Sommerfeld",    aka: "",    div: "West" },
  sam:   { name: "Sam",   full: "Sam Ball",           aka: "",    div: "East" },
  paul:  { name: "Paul",  full: "Paul Litrenta",      aka: "",    div: "West" },
  rob:   { name: "Rob",   full: "Robert Glies",       aka: "Roj", div: "East" },
  jaxon: { name: "Jaxon", full: "Jaxon Mozzocio",     aka: "Doug",div: "West" },
  jp:    { name: "JP",    full: "Johnpaul Mozzocio",  aka: "",    div: "East" },
  dom:   { name: "Dom",   full: "Dom Rocca",          aka: "",    div: "West" },
  sebas: { name: "Sebas", full: "Sebas Cour",         aka: "Bass",div: "East" },
  ron:   { name: "Ron",   full: "Ronnie DeMase",      aka: "",    div: "West" }
};
const ORDER = ["sop","kurt","sam","paul","rob","jaxon","jp","dom","sebas","ron"];

/* Season standings from ESPN: [manager, team name, W, L, PF, PA, playoff seed, final rank] */
const STANDINGS = {
  2021: [["sop","Sops RaftusBeerNelk",8,6,1764.66,1708.92,4,5],["kurt","Fat Hairy Prick",11,3,1820.5,1632.5,1,4],["sam","Team Ball",5,9,1653.92,1721.62,8,8],["paul","Vern Cinameet",9,5,1704.8,1619.76,3,3],["rob","Get Swifty",6,8,1784.16,1833.32,6,6],["jaxon","DK's Large Tasty Stromboli",5,9,1576.68,1618.7,10,9],["jp","The Gaunlet",8,6,1598.8,1651.58,5,1],["dom","Two girls one kupp",5,9,1747.1,1835.7,7,7],["sebas","Baslords Fartpoops",8,6,1783.58,1648.94,2,2],["ron","Hill Be Stopped",5,9,1582.74,1745.9,9,10]],
  2022: [["sop","Sop's RaftusBeerNelk",5,9,1592.92,1621.24,9,9],["kurt","Fat Hairy Chubb",7,7,1683.56,1655.64,6,5],["sam","Team Ball",5,9,1603.76,1707.18,8,8],["paul","Rock Solid Coćk",4,10,1561.34,1686.18,10,7],["rob","Team Boog Schlizeti",6,8,1510.6,1636.94,7,10],["jaxon","spil yssup taf",11,3,1749.82,1546.82,1,4],["sebas","Ba$$Mans FartPoops",8,6,1665.04,1659.38,4,6],["ron","Hurts Doesnt It",7,7,1697.14,1713.26,5,2],["dom","King of the hill",8,6,1709.98,1710,3,3],["jp","King's Gaunlet",9,5,1705.82,1543.34,2,1]],
  2023: [["sop","Sop's RaftusBeerNelk",4,10,1456.24,1691.82,8,7],["kurt","Stroke my Chubb",10,4,1608.12,1513.3,2,3],["sam","Team PAPA",3,11,1534.76,1814.28,10,8],["paul","Your Ass Hurts",7,7,1731.04,1702.12,5,1],["rob","Bijan Mustard",3,11,1605.8,1758.24,9,9],["jaxon","Jerryatric MFs",7,7,1671.06,1603.82,6,2],["sebas","Amon a Mission",10,4,1876.24,1709.76,3,6],["ron","Fanta Claus is Coming 2 Town",9,5,1762.62,1600.14,4,5],["dom","Easy pickens",6,8,1688.58,1720.4,7,10],["jp","The Infinity Stone Feelers",11,3,1749.3,1569.88,1,4]],
  2024: [["sop","Sop's RaftusBeerNelk",8,6,1684,1694.3,4,5],["kurt","Just Cage Me",6,8,1788.84,1709.76,7,9],["sam","Team PAPA",7,7,1685.82,1703.48,5,4],["paul","Your Ass Hurts",7,7,1824.98,1678.28,2,3],["rob","Bijan Mustard",5,9,1670.12,1656.78,8,8],["jaxon","Dugg Slug",5,9,1642.06,1702.86,9,10],["sebas","Amon a Mission",11,3,1913.66,1668.7,1,2],["ron","Fanta Claus is Coming 2 Town",7,7,1504.46,1643.7,6,6],["dom","Easy pickens",5,9,1487.42,1823.1,10,7],["jp","The Infinity Stone Feelers",9,5,1680.8,1601.2,3,1]],
  2025: [["sop","Sop's RaftusBeerNelk",11,3,1809.94,1574.52,1,1],["kurt","LAMBO",5,9,1527.1,1634.66,9,9],["sam","Team PAPA",6,8,1517.96,1609.8,8,10],["paul","Your Ass Hurts",6,8,1663.96,1644.1,6,2],["rob","Do it for Skat",10,4,1938.4,1634.16,3,5],["jaxon","Jack Me Goff",7,7,1554.46,1716.3,5,6],["sebas","Amon a Mission (kinda)",7,7,1653.5,1755.68,4,3],["ron","Fanta Claus Coming 2 Town",8,6,1653.22,1611.4,2,4],["dom","King of the hill",4,10,1527.4,1610.1,10,8],["jp","3Time",6,8,1618.38,1673.6,7,7]],
  2026: [["sop","Ohio State University",7,7,1732.52,1754.06,5,0],["kurt","Bada Bing",8,6,1701.46,1624.3,4,0],["sam","Team PAPA",9,5,1750.9,1565.02,2,0],["paul","WHEN THEY GO?",2,12,1445.42,1847.6,10,0],["rob","Do it for Roj",6,8,1696.04,1651.9,8,0],["jaxon","#GILLMODE",9,5,1762.66,1612.72,1,0],["sebas","Bomb Squad",7,7,1709.66,1640.62,6,0],["ron","Fanta Claus is Coming 2 Town",6,8,1637.86,1733.66,9,0],["dom","Likely to lose",7,7,1564.9,1721.96,7,0],["jp","3Time",9,5,1746.26,1595.84,3,0]]
};

/* Head to head, rows/cols in ORDER. "regW.regL.playoffW.playoffL" (playoffs = championship bracket only) */
const H2H = {
  sop:["0.0.0.0","2.4.1.0","9.3.0.1","7.2.1.0","6.6.0.0","2.4.0.0","4.8.0.1","5.4.0.0","5.7.1.0","3.3.0.0"],
  kurt:["4.2.0.1","0.0.0.0","4.2.0.0","7.5.0.0","3.3.0.0","6.6.0.1","4.4.0.1","8.4.0.1","5.5.0.0","6.6.0.0"],
  sam:["3.9.1.0","2.4.0.0","0.0.0.0","5.2.0.0","3.9.0.0","2.5.0.0","5.7.0.0","5.4.0.0","6.6.0.1","4.3.0.0"],
  paul:["2.7.0.1","5.7.0.0","2.5.0.0","0.0.0.0","3.4.2.0","5.7.1.0","2.4.1.1","7.5.0.0","3.4.0.1","6.6.2.0"],
  rob:["6.6.0.0","3.3.0.0","9.3.0.0","4.3.0.2","0.0.0.0","6.4.0.0","3.9.0.0","1.5.0.0","2.10.0.0","2.5.0.0"],
  jaxon:["4.2.0.0","6.6.1.0","5.2.0.0","7.5.0.1","4.6.0.0","0.0.0.0","1.6.0.0","6.6.0.0","3.3.1.1","8.4.0.1"],
  jp:["8.4.1.0","4.4.1.0","7.5.0.0","4.2.1.1","9.3.0.0","6.1.0.0","0.0.0.0","5.1.1.0","6.6.2.1","3.6.2.0"],
  dom:["4.5.0.0","4.8.1.0","4.5.0.0","5.7.0.0","5.1.0.0","6.6.0.0","1.5.0.1","0.0.0.0","1.5.0.0","5.7.0.0"],
  sebas:["7.5.0.1","5.5.0.0","6.6.1.0","4.3.1.0","10.2.0.0","3.3.1.1","6.6.1.2","5.1.0.0","0.0.0.0","5.2.0.1"],
  ron:["3.3.0.0","6.6.0.0","3.4.0.0","6.6.0.2","5.2.0.0","4.8.1.0","6.3.0.2","7.5.0.0","2.5.1.0","0.0.0.0"]
};
/* Championship bracket record [W, L] 2021 through 2026 so far */
const PLAYOFFS = { sop:[3,2], kurt:[0,4], sam:[1,1], paul:[6,3], rob:[0,2], jaxon:[2,3], jp:[8,2], dom:[1,1], sebas:[4,5], ron:[2,4] };
/* All-play record (vs every team, every week), regular season 2021 through 2026 wk 14 */
const ALLPLAY = { sop:[372,384], kurt:[387,369], sam:[334,422], paul:[373,383], rob:[386,370], jaxon:[372,384], jp:[395,361], dom:[349,407], sebas:[449,307], ron:[363,393] };
/* Weekly highest and lowest score counts, regular season */
const WEEK_HIGH = { sop:7, kurt:6, sam:7, paul:10, rob:8, jaxon:8, jp:11, dom:5, sebas:14, ron:8 };
const WEEK_LOW  = { sop:9, kurt:5, sam:10, paul:6, rob:8, jaxon:10, jp:7, dom:8, sebas:5, ron:16 };

/* Game lists: [year, week, R/P/C (regular, playoff, consolation), manager, team, points, opponent, opp points] */
const TOP_SCORES = [[2021,14,"R","dom","Two girls one kupp",212.32,"sop",159.72],[2023,5,"R","rob","Bijan Mustard",193.28,"sebas",82.46],[2026,14,"R","sam","Team PAPA",192.48,"paul",130.04],[2024,15,"P","sam","Team PAPA",192.38,"sop",144.62],[2024,9,"R","kurt","Just Cage Me",191.74,"dom",85.1],[2023,3,"R","ron","Fanta Claus is Coming 2 Town",181.38,"paul",166.78],[2024,14,"R","sam","Team PAPA",181.38,"dom",98.64],[2023,12,"R","sebas","Amon a Mission",179.56,"dom",145.24],[2024,16,"P","sebas","Amon a Mission",175.28,"sam",136.46],[2022,9,"R","sop","Sop's RaftusBeerNelk",174.22,"sam",106]];
const LOW_SCORES = [[2025,17,"C","sam","Team PAPA",38.8,"kurt",93],[2025,8,"R","jaxon","Jack Me Goff",52.48,"jp",98.58],[2022,17,"C","jaxon","spil yssup taf",55.4,"dom",120.18],[2023,9,"R","ron","Fanta Claus is Coming 2 Town",60.18,"jaxon",97.4],[2023,11,"R","sop","Sop's RaftusBeerNelk",60.3,"sebas",136.5],[2025,11,"R","ron","Fanta Claus Coming 2 Town",64,"paul",111.3],[2026,14,"R","jaxon","#GILLMODE",65.18,"rob",129.5],[2024,7,"R","ron","Fanta Claus is Coming 2 Town",65.66,"rob",132.94],[2022,11,"R","sop","Sop's RaftusBeerNelk",67.52,"rob",120.1],[2021,9,"R","paul","Vern Cinameet",67.74,"dom",106.04]];
const HIGH_LOSSES = [[2023,3,"R","paul","Your Ass Hurts",166.78,"ron",181.38],[2021,11,"R","sop","Sops RaftusBeerNelk",162.86,"rob",168.08],[2023,15,"P","sebas","Amon a Mission",161.26,"jaxon",163.3],[2021,14,"R","sop","Sops RaftusBeerNelk",159.72,"dom",212.32],[2022,2,"R","kurt","Fat Hairy Chubb",157.18,"sebas",161.08]];
const LOW_WINS = [[2021,10,"R","jp","The Gaunlet",79.38,"jaxon",71.64],[2025,12,"R","kurt","LAMBO",87.92,"ron",87.62],[2025,1,"R","dom","King of the hill",88.24,"kurt",83.96],[2021,15,"P","paul","Vern Cinameet",89.2,"rob",84.34],[2023,17,"P","paul","Your Ass Hurts",89.58,"jaxon",80.6]];
/* Margins: [year, week, type, winner, winner pts, loser, loser pts, margin] */
const BLOWOUTS = [[2023,5,"R","rob",193.28,"sebas",82.46,110.82],[2024,9,"R","kurt",191.74,"dom",85.1,106.64],[2024,12,"R","sebas",158.98,"dom",72.92,86.06],[2024,14,"R","sam",181.38,"dom",98.64,82.74],[2026,8,"R","sebas",153.48,"dom",71.5,81.98],[2026,9,"R","jaxon",163.22,"ron",82.76,80.46],[2023,11,"R","sebas",136.5,"sop",60.3,76.2],[2023,4,"R","dom",147.9,"sam",73.58,74.32],[2023,13,"R","ron",172.26,"sam",98.38,73.88],[2021,16,"P","sebas",168.06,"paul",94.22,73.84]];
const NAILBITERS = [[2024,3,"R","ron",152.58,"paul",152.54,0.04],[2025,17,"C","jp",101.3,"dom",101.14,0.16],[2025,2,"R","jp",124,"sam",123.78,0.22],[2022,17,"P","jp",129.52,"ron",129.26,0.26],[2021,10,"R","sop",98.14,"sebas",97.84,0.3],[2025,12,"R","kurt",87.92,"ron",87.62,0.3],[2021,7,"R","jp",117.72,"dom",117.24,0.48],[2026,13,"R","paul",101.72,"sebas",101.16,0.56],[2023,16,"C","sop",135.72,"rob",134.8,0.92],[2021,2,"R","sop",115.3,"rob",114.32,0.98]];

/* 2026 weekly results: [week, points, opponent, opp points] */
const W26 = {
  sop:[[1,157.42,"dom",111.6],[2,103.02,"rob",77.5],[3,146,"sam",130.78],[4,109.14,"jp",156.72],[5,147.56,"sebas",130.8],[6,125.5,"paul",77.22],[7,120.04,"ron",134.22],[8,119.06,"jaxon",152.68],[9,113.36,"sebas",129.28],[10,119.82,"kurt",147.76],[11,120.08,"rob",108.02],[12,113.54,"sam",139.34],[13,97.68,"jp",134.18],[14,140.3,"dom",123.96]],
  kurt:[[1,155.86,"paul",97.02],[2,103.64,"jp",152.62],[3,95.74,"ron",99.88],[4,115.7,"dom",100.08],[5,166.86,"jaxon",137.2],[6,103.78,"rob",137.54],[7,114.9,"sebas",116.18],[8,100.68,"sam",98.1],[9,139.26,"paul",104.68],[10,147.76,"sop",119.82],[11,141.36,"ron",133.68],[12,124.8,"dom",132.82],[13,84.2,"jaxon",98.54],[14,106.92,"jp",96.14]],
  sam:[[1,100.9,"jp",129.96],[2,127.48,"sebas",90.1],[3,130.78,"sop",146],[4,97.82,"rob",102.96],[5,142.46,"paul",121.48],[6,127.06,"ron",104.74],[7,113.62,"jaxon",83.6],[8,98.1,"kurt",100.68],[9,125.18,"dom",116.48],[10,130.66,"jp",105.74],[11,124.6,"sebas",90.74],[12,139.34,"sop",113.54],[13,100.42,"rob",128.96],[14,192.48,"paul",130.04]],
  paul:[[1,97.02,"kurt",155.86],[2,108.56,"ron",136.52],[3,108.72,"dom",113.78],[4,112.68,"jaxon",142.72],[5,121.48,"sam",142.46],[6,77.22,"sop",125.5],[7,94.28,"jp",130.52],[8,91.7,"rob",126.56],[9,104.68,"kurt",139.26],[10,90.82,"ron",82.7],[11,98.98,"dom",109.84],[12,107.52,"jaxon",148.24],[13,101.72,"sebas",101.16],[14,130.04,"sam",192.48]],
  rob:[[1,135,"sebas",154.16],[2,77.5,"sop",103.02],[3,138.54,"jaxon",122.6],[4,102.96,"sam",97.82],[5,119,"jp",146.9],[6,137.54,"kurt",103.78],[7,112.12,"dom",116.12],[8,126.56,"paul",91.7],[9,116.54,"jp",141.16],[10,134.8,"sebas",151],[11,108.02,"sop",120.08],[12,129,"ron",137.96],[13,128.96,"sam",100.42],[14,129.5,"jaxon",65.18]],
  jaxon:[[1,141.56,"ron",112.56],[2,138.48,"dom",106.06],[3,122.6,"rob",138.54],[4,142.72,"paul",112.68],[5,137.2,"kurt",166.86],[6,126.08,"sebas",96.12],[7,83.6,"sam",113.62],[8,152.68,"sop",119.06],[9,163.22,"ron",82.76],[10,120.16,"dom",134.48],[11,122.4,"jp",108.76],[12,148.24,"paul",107.52],[13,98.54,"kurt",84.2],[14,65.18,"rob",129.5]],
  jp:[[1,129.96,"sam",100.9],[2,152.62,"kurt",103.64],[3,133.46,"sebas",116.64],[4,156.72,"sop",109.14],[5,146.9,"rob",119],[6,92.9,"dom",108.94],[7,130.52,"paul",94.28],[8,145.86,"ron",140.3],[9,141.16,"rob",116.54],[10,105.74,"sam",130.66],[11,108.76,"jaxon",122.4],[12,71.34,"sebas",128.8],[13,134.18,"sop",97.68],[14,96.14,"kurt",106.92]],
  dom:[[1,111.6,"sop",157.42],[2,106.06,"jaxon",138.48],[3,113.78,"paul",108.72],[4,100.08,"kurt",115.7],[5,117.12,"ron",94.26],[6,108.94,"jp",92.9],[7,116.12,"rob",112.12],[8,71.5,"sebas",153.48],[9,116.48,"sam",125.18],[10,134.48,"jaxon",120.16],[11,109.84,"paul",98.98],[12,132.82,"kurt",124.8],[13,102.12,"ron",139.46],[14,123.96,"sop",140.3]],
  sebas:[[1,154.16,"rob",135],[2,90.1,"sam",127.48],[3,116.64,"jp",133.46],[4,123.92,"ron",137.48],[5,130.8,"sop",147.56],[6,96.12,"jaxon",126.08],[7,116.18,"kurt",114.9],[8,153.48,"dom",71.5],[9,129.28,"sop",113.36],[10,151,"rob",134.8],[11,90.74,"sam",124.6],[12,128.8,"jp",71.34],[13,101.16,"paul",101.72],[14,127.28,"ron",101.34]],
  ron:[[1,112.56,"jaxon",141.56],[2,136.52,"paul",108.56],[3,99.88,"kurt",95.74],[4,137.48,"sebas",123.92],[5,94.26,"dom",117.12],[6,104.74,"sam",127.06],[7,134.22,"sop",120.04],[8,140.3,"jp",145.86],[9,82.76,"jaxon",163.22],[10,82.7,"paul",90.82],[11,133.68,"kurt",141.36],[12,137.96,"rob",129],[13,139.46,"dom",102.12],[14,101.34,"sebas",127.28]]
};
/* Remaining 2026 schedule: [week, home, away] */
const SCHEDULE_26 = [[16,"jaxon","sop"],[16,"sam","sebas"],[16,"jp","kurt"],[16,"rob","ron"],[16,"dom","paul"]];
const CURRENT_WEEK = 16;
/* Live scores for the week in progress: [managerA, ptsA, managerB, ptsB]. Cleared once the week is final
   and the results go into GAMES / BRACKETS / CONSOLATION. note shows under the scores. */
const LIVE_26 = null;
const TRADE_DEADLINE = "2026-11-18T12:00:00-05:00"; /* Wed Nov 18 at 12:00 PM ET, before Week 11 */
const TRADE_DEADLINE_LABEL = "Wed, Nov 18 at noon";

/* From the league history doc */
const BOWLS = [
  { n:"I",   year:2021, w:{m:"jp",team:"Team Mozzocio",rec:"8-6",pts:128.22},           l:{m:"sebas",team:"Baslords Fartpoops",rec:"8-6",pts:115.9} },
  { n:"II",  year:2022, w:{m:"jp",team:"King's Gauntlet",rec:"9-5",pts:129.52},         l:{m:"ron",team:"Hurts Doesn't It",rec:"7-7",pts:129.26} },
  { n:"III", year:2023, w:{m:"paul",team:"Your Ass Hurts",rec:"7-7",pts:89.58},         l:{m:"jaxon",team:"Jerryatric MFs",rec:"7-7",pts:80.6} },
  { n:"IV",  year:2024, w:{m:"jp",team:"The Infinity Stone Feelers",rec:"9-5",pts:131.74}, l:{m:"sebas",team:"Amon a Mission",rec:"11-3",pts:121.62} },
  { n:"V",   year:2025, w:{m:"sop",team:"Sop's RaftusBeerNelk",rec:"11-3",pts:139.38},  l:{m:"paul",team:"Your Ass Hurts",rec:"6-8",pts:78.0} }
];
const MVPS = { 2021:"Cooper Kupp", 2022:"Jalen Hurts", 2023:"Christian McCaffrey", 2024:"Jahmyr Gibbs", 2025:"Josh Allen" };
const DIV_CHAMPS = { 2021:["sebas","kurt"], 2022:["jp","jaxon"], 2023:["jp","kurt"], 2024:["sebas","paul"], 2025:["sop","ron"] };
const LAST_PLACE = [
  { year:2021, m:"jaxon", team:"DK's Large Tasty Stromboli", by:"Dom",                    punishment:"TikToks",      done:true },
  { year:2022, m:"sop",   team:"Sop's RaftusBeerNelk",       by:"Team Ball (Sam)",        punishment:"Milk Mile",    done:true },
  { year:2023, m:"rob",   team:"Bijan Mustard",              by:"Sop's RaftusBeerNelk",   punishment:"7/11",         done:true },
  { year:2024, m:"kurt",  team:"Just Cage Me",               by:"Easy Pickens (Dom)",     punishment:"Waffle House", done:true },
  { year:2025, m:"sam",   team:"Team PAPA",                  by:"King of the Hill (Dom)", punishment:"Loko Hands",   done:true }
];
/* This season's last-place punishment, and the league rule */
const PUNISHMENT_NOW = "24 Hour Bar Challenge";
const SHAME_RULE = "Finish last, do the punishment. Skip it and you're kicked out of the league.";
const WHALE = [[1,"paul",97.02],[2,"rob",77.5],[3,"kurt",95.74],[4,"sam",97.82],[5,"ron",84.32],[6,"ron",94.26],[7,"jaxon",83.6],[8,"dom",71.5],[9,"ron",82.76],[10,"ron",82.7],[11,"sebas",90.74],[12,"jp",71.34],[13,"kurt",84.2],[14,"jaxon",65.18],[15,"dom",79.4]];
/* [player, odds, result] */
const SIGNS = [
  { wk:4, tnf:["Roman Wilson",460,"hit"],      snf:["Darren Waller",270,"miss"],   mnf:["Devaughn Vele",230,"hit"] },
  { wk:5, tnf:["Ryan Flournoy",270,"miss"],    snf:["Rashod Bateman",475,"miss"],  mnf:["Dalton Kincaid",175,"miss"] },
  { wk:6, tnf:["Seahawks -2.5",-110,"miss","spread"], snf:["Ryan Flournoy",330,"hit"], mnf:["George Kittle",105,"hit"] },
  { wk:7, tnf:["Demario Douglas",320,"miss"],  snf:["Travis Kelce",220,"miss"],    mnf:["CeeDee Lamb",125,"hit"] },
  { wk:8, tnf:["Tetairoa McMillan",175,"miss"],snf:["Saquon Barkley",142,"hit"],   mnf:["Luther Burden III",225,"hit"] },
  { wk:9, tnf:["Jakobi Meyers",325,"miss"],    snf:["Luther Burden III",145,"hit"],mnf:["DJ Moore",290,"miss"] },
  { wk:10, tnf:["Isaiah Likely",195,"hit"],   snf:["Germie Bernard",295,"miss"],                          mnf:["Oronde Gadsden II",500,"miss"] }
];
const TRENDS = [ { wk:9, tnf:["Bucky Irving",150,"hit"], mnf:["Dalton Kincaid",550,"miss"], snf:null },
  { wk:10, tnf:["Malik Nabers",660,"miss"], mnf:["Mark Andrews",460,"miss"], snf:null } ];

/* ===== Headlines + weekly recaps. Rewritten every week by the Tuesday update. =====
   {sop} style tokens become manager links. Casual voice, no em dashes, facts only. */
const HEADLINES = {
  week: 16,
  lead: { title: "{sebas} finally gets {jp},", em: "and the comeback keeps rolling.",
          text: "JP beat Sebas in two Super Bowls (2021 and 2024). This time Sebas sent him home 134.04 to 112.94 in the quarterfinals. Caleb Williams went for 32.54 and Ja'Marr Chase added 27.1. Sebas was 1-5 in October and is 7-2 since. Next up is {sam}, who beat him twice this year by 37.38 and 33.86. Sebas knocked Sam out of the 2024 semis 175.28 to 136.46, though." },
  side: [
    { t: "{sop} vs {jaxon} for a spot in Super Bowl VI", s: "The defending champ survived Kurt by 1.98. Jaxon beat him 152.68 to 119.06 in Week 8 and is 4-2 against him in the regular season." },
    { t: "{kurt} falls to 0-4 in the playoffs", s: "Amon-Ra got hurt Sunday night and stalled at 6.4 in a 1.98 loss. Kurt still hasn't won a playoff game. He plays {jp} in a placement game." },
    { t: "Last-place game: {dom} vs {paul}", s: "Dom scored a week-low 79.40 and places the whale. He beat Paul twice this year, 113.78 to 108.72 and 109.84 to 98.98. Loser does the 24 Hour Bar Challenge." },
    { t: "{ron} vs {rob} for 7th", s: "Ron hit a season-high 147.56 to stay out of the cellar. Rob has won 3 straight. Ron took the Week 12 meeting 137.96 to 129.00." }
  ]
};
/* RECAPS[year][week] = [{ a, b, t: headline, x: write-up }]. a/b match the game's managers in any order. */
const RECAPS = { 2026: {
  15: [
    { a: "sop", b: "kurt", t: "The champ survives by 1.98",
      x: "Christian McCaffrey (28.2) led a balanced 129.96, with Chris Olave (19.4), Cam Ward (18.76) and Harold Fannin Jr. (18.4) behind him. Sop even left Ashton Jeanty (22.5) and Pat Bryant (21.4) on the bench. DJ Moore (29.3) and Blake Corum (23.4) had Kurt in it, but Amon-Ra St. Brown got hurt in the first half Sunday night and stalled at 6.4. Stefon Diggs scored 12.4 on Kurt's bench, but he played at 1, so that's bad luck, not a bad call. Kurt falls to 0-4 all-time in the playoffs, and Sop gets Jaxon in the semis." },
    { a: "sebas", b: "jp", t: "Sebas finally gets JP",
      x: "Caleb Williams matched Josh Allen's 32.54 in the same game, and Ja'Marr Chase (27.1) won it from there. JP started CeeDee Lamb, who caught 2 balls for 4.1, while Jordan Addison scored 23.6 on his bench. Swap those and Saquon (7.6) for Jaylen Warren (4.9) and JP wins by 1.10. JP lost 5 of his last 6 and is out in round one. Sebas lost two Super Bowls to JP, this is his first playoff win over him, and he's 7-2 since starting 1-5." },
    { a: "rob", b: "dom", t: "Rob cruises, Dom heads for the toilet bowl",
      x: "Jahmyr Gibbs (30.2) and Luther Burden III (21.2) led Rob to 121.70, even with Drake London leaving in the second quarter with a concussion and a zero. Bryce Young scored 30.5 on Rob's bench, more than anyone in his lineup, for the second straight week over 28. Dom got 14 from George Pickens and nobody else cracked 13. His 79.40 was the low of the week, so he places the whale. Dom has lost 3 straight and plays Paul in the last-place game, and Rob plays Ron for 7th." },
    { a: "ron", b: "paul", t: "Ron's season high keeps him out of the cellar",
      x: "Tetairoa McMillan went for 34.1 and Fernando Mendoza added 27.96 for a 147.56, the week's top score and Ron's best of the year. He started Mendoza over Jordan Love (27.3) and got it right this time. Chuba Hubbard (26) and Brock Bowers (20) carried Paul, but Ladd McConkey (4.3) and Breece Hall (5.9) didn't. Khalil Shakir (25) and Kyle Pitts Sr. (17.7) on the bench only get him within 4.24. Paul is in the last-place game against Dom, who beat him twice this year." }
  ],
  14: [
    { a: "sop", b: "dom", t: "The defending champ wins his way in",
      x: "Chris Olave (27.6), Tony Pollard (24.8) and Harold Fannin Jr. (16.5) carried Sop to 140.30 and the 5 seed. He even started Thursday pickup Shedeur Sanders (15.7) with Cam Ward's 21.54 on the bench. Jonathan Taylor (23.5) and Matthew Golden (25.4) kept Dom in it, but nothing on his bench closes 16.34. Dom lost his last two and misses at 7-7, out on points. He gets Rob in the consolation bracket." },
    { a: "kurt", b: "jp", t: "Kurt knocks JP out of the bye",
      x: "Amon-Ra St. Brown went for 25.2 and Kurt won by 10.78 with Patrick Mahomes (13.92) at QB, 0.74 behind Jayden Daniels on his bench. Josh Allen put up 35.14 for JP, but CeeDee Lamb sat with a zero, the Bears D/ST went for -1 and Saquon Barkley added 6.1. His best bench moves only get him within 3.28. JP lost 4 of his last 5 and falls from a bye to the 3 seed. Kurt is the 4 seed at 8-6." },
    { a: "rob", b: "jaxon", t: "Rob beats the 1 seed by 64.32",
      x: "Drake London (26.6) and Wednesday pickup Anthony Richardson Sr. (26.5) led Rob to 129.50, and Bryce Young scored 28.18 on his bench. Jaxon got 14.68 from Joe Burrow and a zero from DeVonta Smith, and nothing on his bench was close. It's the 7th lowest score in league history, but Jaxon still holds the 1 seed by 11.76 points over Sam. Rob finishes 6-8 as the 8 seed and gets Dom." },
    { a: "sebas", b: "ron", t: "Bomb Squad finishes the comeback",
      x: "Chase Brown (21.0), the Seahawks D/ST (17) and Caleb Williams (16.88) led a balanced 127.28, with Trey McBride on the bench with a zero. Ron started Fernando Mendoza (10.34) while Jordan Love scored 29.28 on his bench, and that swap still leaves him 7.00 short. Sebas was 1-5 and finishes 7-7 as the 6 seed after going 6-2. Ron is the 9 seed and gets Paul, with the loser headed to the last-place game." },
    { a: "sam", b: "paul", t: "192.48. Sam needed every point.",
      x: "Jaxon Smith-Njigba went for 42.1, Jameson Williams 31.5, James Cook III 26.7, Carnell Tate 23.2 and Travis Kelce 23.0. It's the highest score of 2026 and 3rd best in league history, and Sam has two of the top four. He needed to beat JP's score by 91.70 and did it by 96.34, so he's the 2 seed with a bye. Paul put up a season-high 130.04 with 39.5 from Chuba Hubbard and lost by 62.44. Paul finishes 2-12." }
  ],
  13: [
    { a: "paul", b: "sebas", t: "Paul wins by 0.56, Sebas had the fix on his bench",
      x: "Khalil Shakir (20.0), Ladd McConkey (17.2) and J.J. McCarthy (14.02) got Paul to 101.72, his second win of the year, and he did it with Cameron Dicker's 15 on the bench. Sebas got 29.2 from Ja'Marr Chase and 21.16 from Caleb Williams, then started Chris Rodriguez Jr. (3.2) at RB over both guys he claimed Wednesday. Tyler Allgeier scored 21.8 and Samaje Perine 5.7, and either one wins it. It's the closest game of 2026 and the 8th closest in league history. Sebas falls to 6-7 and has to beat Ron to get in." },
    { a: "rob", b: "sam", t: "Sam starts Dak's 7.82 with Purdy's 29.32 on the bench",
      x: "Jahmyr Gibbs (23.5), Drake London (22.8), Thursday pickup Shedeur Sanders (21.86) and Isaiah Likely (18.7) gave Rob a 28.54 win. Sam got 30.7 from Carnell Tate at FLEX, but Dak Prescott scored 7.82 while Brock Purdy (29.32) and Bo Nix (22.42) sat. KC Concepcion also had 17.4 on the bench while Jameson Williams got 3.4. Start Purdy and Concepcion and Sam wins by 6.96. Sam's four-game streak is over, but he's 8-5 and in. Rob snaps a four-game skid and is eliminated anyway at 5-8." },
    { a: "ron", b: "dom", t: "Jefferson goes for 40.9, Ron is one win from the playoffs",
      x: "Justin Jefferson put up 40.9, Jordan Love added 23.76 and Tetairoa McMillan 22.4, and Ron's 139.46 was the top score of the week. Dom finally started C.J. Stroud over Trevor Lawrence, and Stroud got 11.82 (Lawrence had 10.56). Matthew Golden (25.6) and AJ Barner (16.6) were the bright spots, but nothing on the bench gets close to 37.34. Dom's three-game streak ends at 7-6. Ron has won two straight and is 6-7, so beating Sebas gets him in." },
    { a: "jp", b: "sop", t: "Sop claims Darnold, starts Darnold, gets 6.28",
      x: "Saquon Barkley (23.8), Josh Allen (21.68), CeeDee Lamb (20.9) and Christian Watson (20.3) carried JP to 134.18, and he won by 36.5 with Rome Odunze's 29.9 on the bench. Sop claimed Sam Darnold on Wednesday and started him over Kirk Cousins. Darnold scored 6.28, Cousins scored 21.68. Even with Cousins, Sop loses by 21.1. Zach Charbonnet (26.5) and Christian McCaffrey (24.8) did their part, Chris Olave gave him 1.9. JP's three-game skid is over and the bye is basically his. Sop is 6-7, holds the 6 seed on points, and gets Dom in a win-and-in." },
    { a: "jaxon", b: "kurt", t: "Kurt benches Keenan Allen's 22.9 and loses by 14.34",
      x: "Kenneth Walker III (19.0), DeVonta Smith (16.0) and George Kittle (14.8) got Jaxon to 98.54, and Sunday pickup Devin Singletary added 11.2. Kurt scored 84.2, the low of the week. Jayden Daniels gave him 0.4 at QB with Patrick Mahomes (13.2) on the bench, and Keenan Allen scored 22.9 on the bench while DJ Moore got 7.5. The Allen swap alone wins it by 1.06. Jaxon has won three straight and locked up a bye at 9-4. Kurt has lost two straight but is in the playoffs, and the whale parlay is his." }
  ],
  12: [
    { a: "ron", b: "rob", t: "Rob's best lineup was 184.76. He scored 129.",
      x: "Javonte Williams went for 33.3 and the Commanders D/ST added 20, the same defense Ron dropped Thursday and claimed back off waivers Saturday. Rob got 48.2 from Jahmyr Gibbs and 29.2 from D'Andre Swift, then benched Jalen Coker's 28.2 (Jordyn Tyson started and got 6.8), T.J. Hockenson's 18.3 (Isaiah Likely got 4.0) and Drake London's 16.8 (Rashee Rice got 3.9 at FLEX). Any one of those swaps wins it. His best lineup was 184.76, which would have been the top score of the season. Ron snaps his four-game skid at 5-7, one game out of 6th. Rob has lost four straight and is 4-8." },
    { a: "sebas", b: "jp", t: "3Time scores 71.34, the low of the season",
      x: "Josh Allen scored 3.54, the Bears D/ST went for -4, Tee Higgins gave JP a zero at FLEX and Saquon Barkley added 0.7. Rome Odunze (26.7) and CeeDee Lamb (20.4) were about it. Jared Goff (15.82), Kyren Williams (16.5), Christian Watson (16.5) and the Rams D/ST (12) were all on the bench, and making all four swaps wins it by 3.12. Caleb Williams (25.3) and Chris Rodriguez Jr. (21.8) led Sebas, who won by 57.46 with 2.5 from Ja'Marr Chase. JP has lost three straight, slides to the 2 seed and owns the whale parlay. Sebas is 6-6, tied with Sop for 6th." },
    { a: "jaxon", b: "paul", t: "DeVonta Smith drops 43 on Paul",
      x: "DeVonta Smith went for 43.0 at FLEX and the Steelers D/ST added 26, and Jaxon's 148.24 was the top score of the week. Chuba Hubbard put up 44.0 for Paul, but Brock Bowers gave him a zero at TE for the second straight week and Breece Hall scored 2.3. Nothing on the bench closes 40.72. Jaxon has won two straight and takes over the 1 seed at 8-4. Paul is 1-11 and locked into the 10 seed." },
    { a: "sam", b: "sop", t: "Sam benches 42 from Rhamondre and wins by 25.8 anyway",
      x: "Jaxon Smith-Njigba (26.8), Dak Prescott (25.54, finally in the lineup) and James Cook III (19.5) carried Sam to 139.34. He did it with Rhamondre Stevenson's 42.0 and Carnell Tate's 22.1 on the bench and -0.5 from Colston Loveland at FLEX. Chris Olave (19.9) and Christian McCaffrey (19.1) led Sop, but Kirk Cousins gave him 9.24 at QB and the Texans D/ST scored 1. Start Tyler Shough (13.22) and Jacory Croskey-Merritt (15.7) and Sop still loses by 19.92. Sam has won four straight and is the 3 seed at 8-4. Sop is 6-6 and hanging on to 6th." },
    { a: "dom", b: "kurt", t: "Dom ends Kurt's streak with Stroud on the bench again",
      x: "Jonathan Taylor went for 32.9 and Zay Flowers added 22.0, and Dom won by 8.02 while C.J. Stroud scored 24.54 on his bench and Trevor Lawrence got 16.42. Kurt had the answer on his bench too. Blake Corum scored 28.5 there while Malik Nabers got 11.7 at FLEX, and Stefon Diggs put up 13.6 while DJ Moore got 3.5. Either swap wins it, so Bucky Irving (29.7) and Bijan Robinson (26.3) went to waste. Kurt's four-game streak is over at 7-5 and the 4 seed. Dom has won three straight and is the 5 seed." }
  ],
  11: [
    { a: "jaxon", b: "jp", t: "#GILLMODE wins without Puka, 3Time drops two straight",
      x: "No Puka Nacua and a zero from Kenneth Walker III on the bench, and Jaxon still won by 13.64 with balance: Joe Burrow (19.9), Derrick Henry (19.1), George Kittle (18.4) and Parker Washington (18.3). CeeDee Lamb put up 30.2 for JP, but Jaylen Warren gave him 4.9 and Josh Allen had 12.16 while Jared Goff scored 20.36 on the bench. Start Goff and JP still loses by 5.44. Jaxon goes to 7-4 and takes over the league lead in points. JP has lost two straight but holds the 1 seed at 8-3." },
    { a: "sop", b: "rob", t: "Rob flips the Coker/Tyson call and it flips on him",
      x: "Ashton Jeanty went for 27.9 and Chris Olave added 19.2, and Sop snapped his four-game losing streak with a 1.0 from his kicker. Rob had the pieces. Last week he started Jalen Coker over Jordyn Tyson and lost. This week he started Tyson (2.0) over Coker (8.7), and T.J. Hockenson scored 11.5 on the bench while Isaiah Likely gave him 4.5. Make both swaps and Rob wins by 1.64. Sop is 6-5 and up to the 5 seed, Rob has lost three straight and sits 8th at 4-7." },
    { a: "kurt", b: "ron", t: "Kurt finally starts Mahomes and wins anyway",
      x: "After three straight wins with Patrick Mahomes on the bench, Kurt started him and got 24.96. DJ Moore (23.1), Bucky Irving (19.0) and Malik Nabers (18.5) helped him to 141.36, the top score of the week. Ron put up the second-best score of the week and lost. Jonah Coleman went for 34.9 and Sunday pickup Fernando Mendoza gave him 22.88, but Dalton Kincaid scored a zero at TE and Courtland Sutton, also added Sunday, scored a zero at FLEX. Noah Fant's 3.9 off the bench still leaves him 3.78 short. Kurt has won four straight at 7-4, Ron has lost four straight at 4-7." },
    { a: "sam", b: "sebas", t: "Bomb Squad's streak ends at four, whale parlay goes to Sebas",
      x: "Travis Kelce (25.4), Brock Purdy (22.2) and Jameson Williams (19.3) did it for Sam, who left Dak Prescott's 35.9 on the bench for the second straight week and still won by 33.86. Ja'Marr Chase's run of 30-point weeks ended at three with an 8.1, and Sebas scored 90.74, the low of the week. Mike Evans put up 22.9 on his bench while Cam Skattebo got 5.8 at FLEX, but that only gets him within 16.76. Sam is 7-4 with three straight wins and still the fewest points allowed in the league. Sebas drops to 5-6 and out of the playoff spots in 7th." },
    { a: "dom", b: "paul", t: "Paul benches Ladd's 20.7 and stays at one win",
      x: "Emmett Johnson (24.3) and George Pickens (23.8, started this time) carried Dom to 109.84. Dom also benched C.J. Stroud's 20.46 for Trevor Lawrence's 12.74 again, and it didn't matter. Paul got 26.0 from Chuba Hubbard and 19.0 from Breece Hall, but Brock Bowers scored a zero at TE and Tre Tucker gave him 7.0 at WR while Ladd McConkey dropped 20.7 on the bench. That swap alone wins it by 2.84. Dom has won two straight and holds the 6 seed at 6-5. Paul is 1-10." }
  ],
  10: [
    { a: "kurt", b: "sop", t: "Sop's perfect lineup still loses by 0.48",
      x: "Amon-Ra St. Brown (25.8), Blake Corum (20.9) and Jayden Daniels (20.76) carried Kurt to 147.76, and Cam Little added 19 at kicker. Patrick Mahomes scored 35.42 on his bench, the third straight week Kurt has sat him and won. Christian McCaffrey dropped 46.3, but Drake Maye gave Sop 3.02 at QB. Start Tyler Shough, Tony Pollard (23.9) and Alvin Kamara (16.4) and Sop gets to 147.28, still 0.48 short. Kurt has won three straight at 6-4, Sop has lost four straight at 5-5." },
    { a: "sam", b: "jp", t: "JSN's Team PAPA debut hands 3Time its second loss",
      x: "Jaxon Smith-Njigba put up 31.1 in his first game for Sam, and Brock Purdy (31.66), James Cook III (21.7) and the Vikings D/ST (21) did the rest. Sam even left Dak Prescott's 34.42 on the bench. JP got 22.34 from Josh Allen and 20.2 from CeeDee Lamb, but Sam LaPorta (2.6), Kyren Williams (5.2) and Christian Watson (6.7) went quiet, and nothing on the bench closes a 24.92 gap. JP's three-game win streak ends and he's 8-2. Sam moves to 6-4 and the 4 seed." },
    { a: "dom", b: "jaxon", t: "Dom benches 43.5 from Pickens and wins anyway",
      x: "Friday pickup Emmett Johnson went for 35.1 at FLEX and Trevor Lawrence added 26.78, so Dom won by 14.32 with George Pickens' 43.5 sitting on his bench. That's the third-best score on any Woo roster this week. Joe Burrow (33.16) and Parker Washington (28.2) kept Jaxon close, but Tucker Kraft (2.9) and Dominic Zvada (2) didn't help. Dom gets back to 5-5. Jaxon drops to 6-4 but keeps the 2 seed on points." },
    { a: "sebas", b: "rob", t: "Rob sits Tyson's 19.0, Bomb Squad wins four straight",
      x: "Ja'Marr Chase put up 34.1, his third straight 30-point week, and Chase Brown (28.3), Nico Collins (24.4) and Bhayshul Tuten (20.3) pushed Sebas to 151.00, the top score of the week. Jahmyr Gibbs (44.2) and Isaiah Likely (27.7) kept Rob in it. Then the bad news: Jalen Coker started at WR and scored 0.3 while Jordyn Tyson put up 19.0 on the bench. That swap alone wins it by 2.50. Sebas is 5-5 with four straight wins and the 5 seed, Rob falls to 4-6." },
    { a: "paul", b: "ron", t: "WHEN THEY GO? Week 10.",
      x: "Chuba Hubbard went for 34.2 and Paul got his first win of the season, 90.82 to 82.70. It's the lowest winning score of 2026, and he did it with Deebo Samuel's 25.9 on his bench while Tre Tucker started and got 1.9. Ron's first game after the trades was rough. Justin Jefferson (16.4) and Javonte Williams (7.7) gave him 24.1, DeMario Douglas gave him 1.4 at FLEX, and Jaxon Smith-Njigba scored 31.1 for Sam. Ron has the week's low score for the second straight week and falls to 4-6, while Paul is 1-9." }
  ],
  9: [
    { a: "jaxon", b: "ron", t: "#GILLMODE 163.22, Fantsgiving 82.76",
      x: "Kenneth Walker III (36.3), Puka Nacua (35.0) and Joe Burrow (29.54) turned this into the 6th biggest blowout in league history. Ron started Caleb Williams (12.76) while Jordan Love put up 36.18 on his bench, and Jonah Coleman (18.8) sat for the second straight week while Josh Jacobs gave him 0.5. Fix both and Ron still loses by 38.74. Jaxon goes to 6-3, Ron falls to 4-5 and owns the whale parlay." },
    { a: "sam", b: "dom", t: "Dom benches Stroud's 35.36, loses by 8.70",
      x: "Brock Purdy (25.28) and Javonte Williams (22.4) carried Sam to 125.18. Dom is going to stare at this one. C.J. Stroud dropped 35.36 on his bench while Trevor Lawrence started and got 13.58. That swap alone wins it by 13.08. Matthew Golden (32.4) did his part. Sam is 5-4 and holds the 5th seed, Dom slides to 4-5." },
    { a: "sebas", b: "sop", t: "Chase does it again, Sop's skid hits three",
      x: "Ja'Marr Chase put up 31.5, his second straight 30-point week, and Sebas won by 15.92 with J.J. McCarthy giving him 7.28 at QB. Sop got 22.7 from Christian McCaffrey but a zero from Adonai Mitchell at WR, and no bench move gets close to 15.92. Bomb Squad has won three straight and climbs to 4-5 and the 6th seed. The defending champ was 5-1 and is now 5-4." },
    { a: "jp", b: "rob", t: "CeeDee and Watson push 3Time to 8-1",
      x: "CeeDee Lamb (33.5) and Christian Watson (30.1) combined for 63.6, so a 12.86 from Josh Allen didn't matter. Rob got 20.7 from Luther Burden III and 20.34 from Bryce Young, but D'Andre Swift gave him 3.1. Seth McGowan (11.2) on the bench wouldn't have saved it. JP has won three straight and leads the league in points. Rob drops to 4-5." },
    { a: "kurt", b: "paul", t: "Bucky and Bijan keep Paul winless",
      x: "Bucky Irving (28.5) and Bijan Robinson (26.7) gave Kurt 55.2 out of the backfield and a 34.58 win. Kurt sat Patrick Mahomes (16.48) again and it didn't matter. Paul got 22.68 from Shedeur Sanders and 22.3 from Brock Bowers, but Ladd McConkey started and scored a zero with Caleb Douglas (13.0) on the bench. Kurt is 5-4 with two straight wins. Paul is 0-9." }
  ],
  8: [
    { a: "sebas", b: "dom", t: "Bomb Squad flattens Dom by 81.98",
      x: "Ja'Marr Chase (31.1) and Bhayshul Tuten (29.9) did most of the damage, and Sebas still won by 81.98 with Aaron Rodgers putting up 4.9 at QB. Dom's whole lineup managed 71.50. Zay Flowers, the guy Dom traded for, gave him a zero at FLEX while Michael Wilson dropped 26.8 on the bench. 5th biggest blowout in league history, and the whale parlay is on Dom." },
    { a: "kurt", b: "sam", t: "Bada Bing survives by 2.58",
      x: "Bucky Irving led Kurt with 21.0, and he won this one with Patrick Mahomes (25.4) sitting on his bench. Sam is going to hate this one. Courtland Sutton scored 9.3 on his bench while KC Concepcion started and put up 6.7. That swap alone flips the result. Kurt gets back to .500 at 4-4." },
    { a: "jaxon", b: "sop", t: "#GILLMODE hangs 152.68 on the defending champ",
      x: "Joe Burrow went for 39.5 and Puka Nacua added 25.0. That's too much for anybody. Sop's trade haul showed up with Tony Pollard (28.7) and Harold Fannin Jr. (23.4), but a 1.0 from the kicker didn't help. Second straight loss for Sop, who falls to 5-3. Jaxon moves to 5-3 with the second-most points in the league." },
    { a: "jp", b: "ron", t: "Tee Higgins carries 3Time to 7-1",
      x: "Tee Higgins put up 37.5 from the FLEX spot and JP squeaked by 5.56. Ron will be thinking about this one all week. Jonah Coleman scored 20.4 on his bench while Quinshon Judkins started and got 6.9. Start Coleman and Ron wins. Instead JP keeps rolling at 7-1." },
    { a: "rob", b: "paul", t: "Do it for Roj, and Paul stays winless",
      x: "D'Andre Swift (27.9), Jahmyr Gibbs (24.8) and Braelon Allen (23.3) gave Rob a 126.56 bounce back. Paul started Lamar Jackson and got a zero, and Tyler Allgeier scored 36.1 on his bench. Brock Bowers (28.2) and the Jaguars D/ST (21.0) tried. Paul is 0-8 and the 24 Hour Bar Challenge is getting closer." }
  ]
} };

/* Power ranking blurbs, 2026 */
const BLURBS = {
  jaxon: "Bye week done. The 1 seed gets the defending champ, and he beat Sop 152.68 to 119.06 in Week 8.",
  sam: "Rested up as the 2 seed. Beat Sebas twice this year, but Sebas knocked him out of the 2024 semis.",
  sop: "Survived Kurt by 1.98 with McCaffrey's 28.2. The defending champ is two wins from going back to back.",
  sebas: "1-5 to the semis. Lost two Super Bowls to JP and finally beat him in the playoffs. Caleb Williams went for 32.54.",
  kurt: "Lost by 1.98 after Amon-Ra got hurt Sunday night. 0-4 all-time in the playoffs. Plays JP in a placement game.",
  jp: "Lost 5 of his last 6 and went out in round one. Jordan Addison's 23.6 sat on the bench while CeeDee scored 4.1.",
  rob: "Three straight wins. Bryce Young outscored everyone in his lineup from the bench again. Plays Ron for 7th.",
  ron: "Season-high 147.56 with McMillan at 34.1. Safe from the last-place game, plays Rob for 7th.",
  dom: "79.40, the week's low, and a third straight loss. One more and he does the 24 Hour Bar Challenge.",
  paul: "Lost by 36.74 and now it's the last-place game. Dom already beat him twice this year."
};

/* Playoffs: 6 teams. Week 15 quarterfinals (3v6, 4v5), seeds 1 and 2 on bye.
   Week 16 semifinals (1 vs 4/5 winner, 2 vs 3/6 winner). Week 17 is the championship.
   Games: [week, managerA, ptsA, managerB, ptsB] from ESPN's winners bracket. */
const PLAYOFF_SEEDS = {
  2021: ["kurt","sebas","paul","sop","jp","rob"],
  2022: ["jaxon","jp","dom","sebas","ron","kurt"],
  2023: ["jp","kurt","sebas","ron","paul","jaxon"],
  2024: ["sebas","paul","jp","sop","sam","ron"],
  2025: ["sop","ron","rob","sebas","jaxon","paul"]
};
const BRACKETS = {
  2021: [[15,"sop",109.78,"jp",144.32],[15,"paul",89.2,"rob",84.34],[16,"kurt",98.18,"jp",110.88],[16,"sebas",168.06,"paul",94.22],[17,"sebas",115.9,"jp",128.22]],
  2022: [[15,"sebas",115.58,"ron",132.4],[15,"dom",91.76,"kurt",86.42],[16,"jaxon",98.78,"ron",101.9],[16,"jp",154.76,"dom",90.94],[17,"jp",129.52,"ron",129.26]],
  2023: [[15,"ron",92.44,"paul",122.82],[15,"sebas",161.26,"jaxon",163.3],[16,"jp",134.1,"paul",159.34],[16,"kurt",96.86,"jaxon",153],[17,"paul",89.58,"jaxon",80.6]],
  2024: [[15,"sop",144.62,"sam",192.38],[15,"jp",142.9,"ron",106.86],[16,"sebas",175.28,"sam",136.46],[16,"paul",100.84,"jp",124.26],[17,"sebas",121.62,"jp",131.74]],
  2025: [[15,"sebas",113.44,"jaxon",112.3],[15,"rob",104.76,"paul",141.2],[16,"sop",146.1,"sebas",99.52],[16,"ron",110.68,"paul",121.3],[17,"sop",139.38,"paul",78]],
  2026: [[15,"kurt",127.98,"sop",129.96],[15,"jp",112.94,"sebas",134.04]]
};
const SEASON_WEEKS = { regular: 14, quarterfinal: 15, semifinal: 16, championship: 17 };
/* Original team badge colors (not ESPN logos) */
const BADGE = { sop:"#e4572e", kurt:"#2e86de", sam:"#10a37f", paul:"#8e5bd6", rob:"#f0a202", jaxon:"#d6336c", jp:"#c9a227", dom:"#3aa0a8", sebas:"#5b6bff", ron:"#6c9a3c" };

/* Consolation bracket (seeds 7-10). Week 15: 7 vs 8 and 9 vs 10. Week 16: the two winners play for 7th,
   the two losers play the last-place game. Loser of that game finishes last and owes the punishment.
   [week, game, managerA, ptsA, managerB, ptsB] */
const CONSOLATION = {
  2021: [[15,"r1","dom",114.26,"sam",127.84],[15,"r1","ron",127.1,"jaxon",85.54],[16,"7th","sam",104.86,"ron",85.5],[16,"last","dom",144.38,"jaxon",96.14]],
  2022: [[15,"r1","rob",123.88,"sam",102.72],[15,"r1","sop",107.48,"paul",123.3],[16,"7th","rob",88.6,"paul",148.7],[16,"last","sam",142.8,"sop",99.36]],
  2023: [[15,"r1","dom",114.36,"sop",97.82],[15,"r1","rob",77.64,"sam",122.04],[16,"7th","dom",95.72,"sam",107.02],[16,"last","sop",135.72,"rob",134.8]],
  2024: [[15,"r1","kurt",96.14,"rob",106.34],[15,"r1","jaxon",112.56,"dom",100.86],[16,"7th","rob",152.72,"jaxon",146.98],[16,"last","kurt",105.98,"dom",138.44]],
  2025: [[15,"r1","jp",158.94,"sam",143.96],[15,"r1","kurt",151.6,"dom",96.8],[16,"7th","jp",113.58,"kurt",86.64],[16,"last","sam",101.9,"dom",127.6]],
  2026: [[15,"r1","dom",79.4,"rob",121.7],[15,"r1","ron",147.56,"paul",110.82]]
};
