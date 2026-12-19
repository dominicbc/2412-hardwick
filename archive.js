'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const unt = (book,leaf) => 'https://texashistory.unt.edu/ark:/67531/metapth'+book+'/m1/'+leaf+'/';
const sources = [
  ['West Commerce photographs, 1942','Arthur Rothstein · Library of Congress, identified by Peter Orozco','https://paoprod.com/blog/2026/01/25/a-1942-drive-from-fort-worth-to-dallas-recreated/'],
  ['Dallas City Directory, 1942–43','West Commerce · Motor-In Market and Bull Calf Stand',unt(806914,1103)],
  ['Dallas City Directory, 1955','Carpenter · Alphabetical listing',unt(806917,194)],
  ['Dallas City Directory, 1955','General merchandise · Retail listings',unt(806917,1886)],
  ['Dallas City Directory, 1957','Carpenter Mercantile · 2424 Hardwick',unt(806909,527)],
  ['Dallas certificate of occupancy index','1982 entry · Appendix E, page E-8 · PDF','https://dallascityhall.com/departments/pnv/strategic-planning/Documents/plans/2000/Fort%20Worth%20Avenue%20Corridor%20Land%20Use%20-%202005.pdf#page=105'],
  ['Greater Dallas Yellow Pages, October 1983','James Cinquemani Metals Company',unt(1763622,58)],
  ['Greater Dallas Yellow Pages, 1986–87','Custom metal fabricators',unt(1760786,402)],
  ['Greater Dallas White Pages, June 1997','James Cinquemani Metals Craftsman',unt(1763615,165)],
  ['Greater Dallas Yellow Pages, January 2007','James Cinquemani Metals Craftsman',unt(1760758,108)]
];
const plan = page => 'https://dallascityhall.com/departments/pnv/Documents/Fort%20Worth%20Avenue%20Land%20Use%20Plan%202004_.pdf#page='+page;
const certificates = page => 'https://dallascityhall.com/departments/pnv/strategic-planning/Documents/plans/2000/Fort%20Worth%20Avenue%20Corridor%20Land%20Use%20-%202005.pdf#page='+page;
sources.push(
  ['Dallas City Directory, 1936','Hardwick Avenue · Formerly Henry',unt(806921,1615)], // 10
  ['Dallas City Directory, 1939','Hardwick · Federal Pipe & Foundry and Church of God in Christ',unt(806920,1130)],
  ['Dallas City Directory, 1941','Motor In-Market · Willis S. Carpenter, manager',unt(806925,674)],
  ['Dallas City Directory, 1944–45','Carpenter · Willis S. Carpenter and William T. Carpenter',unt(806908,3747)],
  ['Dallas City Directory, 1944–45','Markets · 300 West Commerce',unt(806908,3546)],
  ['Dallas City Directory, 1955','West Commerce · North Beckley to Hardwick',unt(806917,1355)],
  ['Dallas City Directory, 1956','Retail grocers · Warren’s Grocery',unt(806926,3457)],
  ['Dallas City Directory, 1956','Warren · Proprietor and address range',unt(806926,2720)],
  ['Dallas City Directory, 1956','Hardwick · Street listings',unt(806926,1586)],
  ['Dallas City Directory, 1957','Hardwick · Households, shops and cross streets',unt(806909,2003)],
  ['Dallas City Directory, 1956','Parker Neon Sign Company · 2345 Hardwick',unt(806926,955)], // 20
  ['Dallas City Directory, 1957','Porter refrigeration service · 2334 Hardwick',unt(806909,1358)],
  ['Dallas occupancy index, 1980','General merchandise or food store · 2410 Hardwick · PDF',certificates(103)],
  ['Dallas occupancy index, 1979–81','Warehouses · 2333, 2334 and 2335 Hardwick · PDF',plan(117)],
  ['Dallas occupancy index, 1985','PDQ Press · 2335 Hardwick · PDF',certificates(113)],
  ['Greater Dallas Yellow Pages, 1993','PDQ Press · 2335 Hardwick',unt(1763629,1049)],
  ['Greater Dallas White Pages, 1994–95','A & A Sheet Metal · 2334 Hardwick',unt(1763624,47)],
  ['Greater Dallas Yellow Pages, 2005','Sheet metal businesses · 2334 Hardwick',unt(1760792,1559)],
  ['Commerce Street Viaduct, 1930','Historic American Engineering Record · Lamar-McKinney Viaduct, p. 8 · PDF','https://dallascityhall.com/departments/sustainabledevelopment/historicpreservation/HP%20Documents/Resources%20Page/Lamar-McKinney%20Bridge%20Historic%20American%20Engineering%20Record.pdf#page=8'],
  ['The Trinity from the air','SMU Libraries · Lloyd Long’s 1933 aerial photographs','https://blog.smu.edu/smulibraries/2013/10/25/trinity-river-flood-control-depicted-in-miscellaneous-aerial-views-of-dallas-1930s-1940s/'],
  ['West Dallas land use study, 1999','City of Dallas · Population, annexation and the 1948 household survey · PDF','https://dallascityhall.com/departments/pnv/Documents/West%20Dallas%20Comprehensive%20Land%20Use%20study%20Revised%201999.pdf#page=18'], //30
  ['Fort Worth Avenue corridor study','City of Dallas · The Cut-Off, motor courts and through traffic · PDF',plan(14)],
  ['The Dallas–Fort Worth Turnpike','North Texas Tollway Authority · 2017 annual report, p. 8 · PDF','https://www.ntta.org/sites/default/files/2023-01/2017%20NTTA%20SYSTEM%20Annual%20Report.pdf#page=8'],
  ['West Commerce Riverside, 2005','City of Dallas · Trinity River Corridor plan, study area 15 · PDF','https://dallascityhall.com/departments/pnv/Strategic%20Planning%20Division%20Documents/plans/Trinity%20River%20Corridor%20Comprehensive%20Land%20Use%20Plan%202005.pdf#page=89'],
  ['Gallery Talk, 2009','D Magazine · The Naturalists at Haley-Henman','https://www.dmagazine.com/publications/d-home/2009/september-october/gallery-talk/'],
  ['The gallery becomes a salon','City of Dallas · Fort Worth Avenue district report, 2013 · PDF','https://citysecretary2.dallascityhall.com/resolutions/2014/02-26-14/14-0385.PDF#page=6'],
  ['West Commerce and Yorktown','City of Dallas · Fort Worth Avenue district report, 2023–24 · PDF','https://citysecretary2.dallascityhall.com/resolutions/2025/02-26-25/25-0368.pdf#page=8'],
  ['Modera Trinity on North Beckley','City of Dallas · Fort Worth Avenue district report, 2024–25 · PDF','https://dallasecodev.org/DocumentCenter/View/5647/Fort-Worth-Avenue-TIF-District-Annual-Report-FY24-25-PDF#page=8'],
  ['Jim Cinquemani, in his own words','Metals Craftsman · Apprenticeship, Dallas Metalsmiths and the independent shop','https://www.metalscraftsman.com/about'],
  ['Arbor, 2001','Texas Sculpture Garden · Artist biography, commissions and photographs','https://www.texassculpturegarden.org/arbor'],
  ['A New View · Harrow by Linnea Glatt','Leigh Arnold, Nasher Sculpture Center · The sculpture and its mechanism','https://www.nashersculpturecenter.org/read-watch/articles/article/id/103'], //40
  ['Harrow, 1992','Smithsonian American Art Museum · Inventories of American Painting and Sculpture','https://www.si.edu/object/harrow-sculpture%3Asiris_ari_323000'],
  ['Property profile · 2412 Hardwick','Plot Easy · Secondary property data, including the reported construction year','https://ploteasy.com/property-details/2412343/2412-hardwick-st-dallas-tx-75208'],
  ['Dallas occupancy index, 1985–98','Office, showroom and warehouse uses on Hardwick · PDF',certificates(111)],
  ['Dallas City Directory, 1944–45','Hardwick Avenue · Households south of Commerce',unt(806908,3073)],
  ['Greater Dallas Yellow Pages, 2003','Metals Craftsman · The Dallas listing',unt(1763637,1154)]
);
sources.push(
  ['Linnea Glatt · Artist’s résumé','Commissions, collections, teaching and awards','https://www.linneaglatt.com/cv'],
  ['Of Moth and Rust, 2023','Nasher Sculpture Center · Installation views, early sculptures and a conversation with Linnea','https://www.nashersculpturecenter.org/art/nasher-public/exhibition/id/318'],
  ['Installing Harrow, 1992','Photograph by Judith Segura · Linnea Glatt and James B. Cinquemani at Lubben Plaza','https://downtowndallasparks.org/wp-content/uploads/2024/03/Lubben-Art-Installation019.jpg'],
  ['The story of Lubben Plaza','Downtown Dallas Parks Conservancy · Kelley Smith on the installation and restoration of Harrow','https://downtowndallasparks.org/lubben-plaza-precursor-to-the-priority-parks/'],
  ['Linnea Glatt’s public commissions','Nasher Sculpture Center · Mimi’s Garden and public art across the country','https://www.nashersculpturecenter.org/press/press-releases/news/id/230'],
  ['Selected metalworks','James Cinquemani · Photographs from the artist’s portfolio','https://www.metalscraftsman.com/emotional'],
  ['Linnea Glatt on Of Moth and Rust','Nasher Sculpture Center · Video interview with the artist','https://www.youtube.com/watch?v=MH05PUoZI4g']
);
const artistSources=[48,49,40,41,46,38,47,39,50,51,52];
const photos = [
  {"file":"market","name":"Motor In Market","anchor":70,"desc":"Three flags fly over the Motor In Market. A car sits beside the store. The awning advertises drinks, fruit, vegetables, groceries, meat and tobacco.","spots":[[47,63,"market"],[71,73,"produce"]]},
  {"file":"corner","name":"West Commerce at Hardwick","anchor":66,"desc":"A child stands beside a hydrant at West Commerce and Hardwick. A cartoon calf runs across the restaurant wall. Hardwick stretches into the distance.","spots":[[41,69,"mural"],[66,74,"crossing"]]},
  {"file":"stand","name":"Bull Calf Stand","anchor":58,"desc":"The Bull Calf Stand sign rises behind two billboards. The mural on the restaurant wall also appears in Rothstein’s photograph of the intersection.","spots":[[57,59,"mural"],[75,41,"stand"]]},
  {"file":"dallas","name":"Approaching Dallas","anchor":63,"desc":"The Dallas skyline rises beyond a row of low buildings on the approach to downtown.","spots":[[52,62,"city"]]}
];
const entries = {
  market:["1942", "The corner market",
    "Willis S. Carpenter managed the Motor In Market at 300 West Commerce by 1941. Arthur Rothstein photographed the store the following year.",
    "The 1944–45 directory lists a trailer camp alongside the market and gives Carpenter’s home address as 2425 Hardwick Avenue. His later store at 2412 was on the opposite side of Hardwick.",
    [0,12,1,13,14], "area", 0],
  produce:["1942", "Produce by the roadside",
    "Wooden crates extend almost to the road outside the Motor In Market. The awning advertises fruit and vegetables in the center, meat and tobacco at the far end.",
    "The photograph documents the goods on display at 300 West Commerce. The 1955 directory describes Carpenter’s business at 2412 Hardwick only as a general merchandise store.",
    [0,3], "area", 0],
  mural:["1942", "A calf on the run",
    "A cartoon calf running across a field identifies the same restaurant in two of Arthur Rothstein’s photographs. The mural fills one frame. Two billboards nearly obscure it in the other.",
    "The 1942–43 Dallas directory lists the Bull Calf Stand at 301 West Commerce, across from the Motor In Market.",
    [0,1], "area", 1],
  crossing:["1942", "The view down Hardwick",
    "A child looks toward Rothstein’s camera from beside a fire hydrant. Utility lines stretch past the painted wall of the Bull Calf Stand.",
    "The 1942–43 street guide places the Hardwick intersection between a filling station at 242 West Commerce and the market at 300.",
    [0,1], "area", 1],
  stand:["1942", "The Bull Calf Stand",
    "A sign beside the entrance to the Bull Calf Stand advertises barbecue to drivers on West Commerce.",
    "The restaurant stood at 301 West Commerce. Rothstein’s view from behind two billboards shows the sign above the restaurant. His second view shows the mural on the side wall.",
    [0,1], "area", 2],
  city:["1942", "The road into Dallas",
    "Downtown Dallas rises above the low buildings along the highway from Fort Worth.",
    "Arthur Rothstein photographed the drive in 1942. Earlier photographs in the series show the market and restaurant at Hardwick and West Commerce.",
    [0], "area", 3],
  mercantile:["1955", "Carpenter Mercantile",
    "The 1955 city directory lists Willis S. Carpenter’s business twice at 2412 Hardwick Avenue. In the alphabetical listing, ditto marks repeat the surname. The classified listing places Carpenter Mercantile Company among general merchandise retailers.",
    "The classified listing describes the store as general merchandise. The reported construction dates place the building around 1950.",
    [2,3,42,13], "direct"],
  gap:["1956–82", "Commercial uses on the 2400 block",
    "The 1956 listing for Warren’s Grocery spans 2410 through 2424 Hardwick. Later city records identify a store and then an industrial use at 2410.",
    "The October 1983 Yellow Pages lists the metals company at 2412.",
    [16,17,19,22,5,6], "area"],
  grocery:["1957", "Carpenter at 2424",
    "The 1957 Dallas directory listed Willis S. Carpenter’s business as a grocery at 2424 Hardwick Avenue. Two years earlier it had listed Carpenter Mercantile at 2412.",
    "The stores occupied addresses near the intersection of Hardwick and West Commerce.",
    [2,4], "area"],
  certificate:["1982", "Industrial use at 2410",
    "On Nov. 17, 1982, Dallas recorded an indoor industrial use at 2410 Hardwick under the names J. B. Cinquemani and L. Glati.",
    "The October 1983 Yellow Pages places James Cinquemani Metals Company at 2412.",
    [5,22,6,40], "area"],
  metals:["1983", "A metals shop at 2412",
    "James Cinquemani went into business for himself in 1980. The October 1983 Dallas Yellow Pages lists James Cinquemani Metals Company at 2412 Hardwick.",
    "Earlier in his career, Cinquemani spent a year building armored limousines. In 1975, he joined Dallas Metalsmiths, where he followed designers’ specifications to make pieces in brass, bronze, aluminum and steel.",
    [6,7,38,39,8,9], "direct"],
  fabrication:["1986–87", "Custom metal fabrication",
    "The 1986–87 Dallas Yellow Pages listed James Cinquemani Metals Company among the city’s custom metal fabricators.",
    "The street address, 2412 Hardwick, and the telephone number matched the October 1983 listing.",
    [6,7], "direct"],
  craftsman:["1997", "A new name in the phone book",
    "By June 1997, the White Pages listed James Cinquemani Metals Craftsman at 2412 Hardwick. The word “Craftsman” had replaced “Company.” The 2003 and 2007 Yellow Pages used the same wording.",
    "Cinquemani designed and made gates, light fixtures and arbors. In 1991, the Dallas chapter of the American Institute of Architects recognized his work with its Craftsman Award.",
    [8,45,9,39], "direct"],
  last:["2007", "24 years of directory listings",
    "The January 2007 Yellow Pages listed James Cinquemani Metals Craftsman at 2412 Hardwick, 24 years after the company appeared at that address in the 1983 volume.",
    "The 1997 and 2003 listings use the same business name.",
    [6,8,9], "direct"],
  bridge:["1930", "A brief opening for the viaduct",
    "The new Commerce Street Viaduct closed the day Dallas County officials first drove across it. On the afternoon of July 24, 1930, a truck sank into loose soil on the eastern approach. The bridge remained closed until the end of the year.",
    "Aerial photographs from 1933 show the crossing amid the new levees, roads and river channel. The route west took motorists past Hardwick.",
    [28,29,31], "area"],
  henry:["1936", "When Hardwick was Henry",
    "The 1936 street guide identifies Henry as the former name of Hardwick Avenue without specifying when the name changed.",
    "Hardwick ran from Coombs Creek toward the Texas & Pacific Railway, three streets west of North Beckley. Among the residents were John Ratliff at 2302, John Anderson at 2306 and Louis Roulain at 2410.",
    [10,11], "area"],
  foundry:["1939", "The foundry and the church",
    "In 1939, Federal Pipe & Foundry Company at 2311 Hardwick faced the Church of God in Christ at 2314.",
    "In 1936, the directory listed only Edw. Jones at 2314. The 1939 edition added the church and identified Jones as a minister.",
    [10,11,44], "area"],
  building:["1948–50", "The reported construction date",
    "Dallas Central Appraisal District records give 1950 as the year built for the improvements at 2412 Hardwick. A separate property database gives 1948. The legal description places the property in Block 6812 of Coffman’s West Dallas Addition.",
    "The artists’ son recalls three stories, an iron-doored walk-in vault and the metal framework of a former exterior lift, both present before his parents took occupancy. These are clues to its past commercial use.",
    [42,1,2], "direct"],
  warren:["1956", "Warren’s Grocery",
    "Both the alphabetical and grocery listings in the 1956 Dallas directory give Warren’s Grocery an address range of 2410–24 Hardwick. The alphabetical entry identifies R. H. Warren as proprietor.",
    "The range includes 2412 and 2424, the addresses listed for Carpenter Mercantile in 1955 and 1957.",
    [16,17,18,2,4], "area"],
  neon:["1957", "Ice cream and neon",
    "Joy Ice Cream and Weldon D. Porter’s refrigeration service shared a listing at 2334 Hardwick in 1957. Two sign companies operated nearby, Parker Neon Sign Company at 2345 and Animated Neon Specialties at 2347.",
    "In 1955 Parker Neon was at 206 West Commerce.",
    [18,19,20,21], "area"],
  turnpike:["1957", "The turnpike opens",
    "By Nov. 8, 1957, the Dallas–Fort Worth Turnpike had served a million patrons. The Texas Turnpike Authority had dedicated the road that September.",
    "Motorists could bypass the old Cut-Off. Dallas planners later linked the new route to a decline in passing trade along Fort Worth Avenue. Their study covers the corridor as a whole.",
    [31,32], "area"],
  warehouses:["1979", "Warehouses on the 2300 block",
    "Dallas recorded two warehouse uses on June 8, 1979. Big State Waterproofing was at 2333 Hardwick and Bredow-Bruner at 2335.",
    "The city recorded a third warehouse at 2334 in June 1981. The dates belong to certificates of occupancy. The buildings may be older.",
    [23], "area"],
  store:["1980", "A store at 2410",
    "A July 23, 1980, occupancy record names Patricia Hunsucker at 2410 Hardwick. The city classified the business as a general merchandise or food store of 3,500 square feet or less.",
    "The square footage is the upper limit of a city category. The address falls within the range listed for Warren’s Grocery 24 years earlier.",
    [22,16,5], "area"],
  press:["1985", "PDQ Press at 2335",
    "A March 13, 1985, occupancy record places PDQ Press at 2335 Hardwick, where the city had recorded a warehouse in 1979.",
    "The December 1993 Yellow Pages still listed the printer at 2335, within a block of Cinquemani’s metals shop.",
    [23,24,25,7], "area"],
  gather:["1982", "A Place to Gather",
    "Linnea Glatt built her first permanent outdoor sculpture away from the busiest paths at Richland College. Two walls rise eight feet, with grassy banks enclosing the ends of an open-air room. Two benches face each other.",
    "Openings in the walls frame views of the campus, where Glatt taught from 1974 to 1984. The Dallas Museum of Art’s Kimbrough Fund helped pay for the work.",
    [40,46], "work"],
  mimi:["1988", "Mimi’s Garden",
    "Linnea Glatt, James Cinquemani and Brad Goldberg designed Mimi’s Garden at the Dallas Arboretum with the landscape architects Boyd, Heidrick, Armstrong, Berger.",
    "Glatt lists the garden among her permanent installations. Cinquemani singles it out in his account of his work with other artists.",
    [38,46,50], "work"],
  harrow:["1992", "Harrow",
    "A motor rated at one-fortieth of a horsepower moves a steel cone around a 30-foot track at Lubben Plaza. Linnea Glatt and James Cinquemani designed and built the mechanism together.",
    "Glatt named the sculpture for a farm implement that breaks up soil. Raised bands on the cone draw rings in sand. By the 2019 restoration, the conservancy estimated that the cone had traveled more than 110 miles.",
    [48,49,40,41], "work"],
  arbor:["2001", "Arbor",
    "At the Texas Sculpture Garden in Frisco, the twisted metal rods of James Cinquemani’s Arbor echo the shape of the vines they support.",
    "Cinquemani saw a parallel between a plant’s growth and a person’s upbringing. A vine follows the grid at first, then takes its own course, usually within reach of the structure that guided it.",
    [39,51], "work"],
  rust:["2023", "Of Moth and Rust",
    "Linnea Glatt used salt, vinegar, water, peroxide and sweat to draw circles of rust on steel. She arranged four square plates on the floor of the Nasher Public gallery, aligning them with the points of the compass.",
    "On the steel, the rust formed distinct circles. On a white cotton curtain, it spread unevenly from the hem. In a film about the installation, Glatt describes how much of the result she left to chance.",
    [47,52,46], "work"],
  gallery:["2009", "A gallery at 2335",
    "In 2009, D Magazine featured The Naturalists, an exhibition at Haley-Henman Gallery at 2335 Hardwick. Sunny Jacquet was one of four painters in the show.",
    "The gallery left in 2012. The Salon on Bishop opened there in 2013. The city’s district report includes a photograph of the storefront.",
    [34,35], "area"],
  housing:["2015–16", "478 new apartments",
    "Two developments near Hardwick added 478 apartments in two years, according to city records.",
    "In 2015, the project at 444 West Commerce added 252 apartments and retail space. In 2016, Alta Yorktown added 226 apartments at 660 Yorktown.",
    [36], "area"],
  beckley:["2024", "New housing on North Beckley",
    "Modera Trinity added 204 apartments and 3,925 square feet of retail space at 2350 North Beckley in 2024, according to the city’s district report.",
    "Nearly two decades earlier, Dallas planners had proposed housing near Beckley as part of a plan for an industrial area bounded on the west by Hardwick.",
    [33,37], "area"]
};
const walks = [
  {
    "id": "crossing",
    "short": "The crossing",
    "era": "1930–39",
    "title": "A church across from a foundry",
    "refs": [
      28,
      29,
      10,
      11,
      44
    ],
    "copy": [
      "In 1939, the Church of God in Christ at 2314 Hardwick faced Federal Pipe & Foundry Co. at 2311. Families lived just a few doors away.",
      "Three years earlier, the city directory had listed only “Jones Edw.” at 2314. By 1939, it identified Jones as a minister and listed the church at the same address.",
      "In the 1936 street guide, the name Henry appears in parentheses beside Hardwick Avenue. It was the street’s earlier name. The street ran north from Coombs Creek, three streets west of North Beckley, toward the Texas & Pacific Railway. The guide listed John Ratliff at 2302, John Anderson at 2306 and Louis Roulain at 2410.",
      "East of Hardwick, Dallas was rerouting the Trinity River and building levees. On the morning of July 24, 1930, Dallas County officials drove across the new Commerce Street Viaduct. That afternoon a truck sank into loose dirt on the eastern approach. The crossing stayed closed until the end of the year.",
      "Lloyd Long’s aerial photograph from December 1933 shows the bridges spanning the broad floodplain as the river works took shape."
    ]
  },
  {
    "id": "roadside",
    "short": "West Commerce",
    "era": "1941–55",
    "title": "Barbecue and groceries at the crossroads",
    "refs": [
      0,
      1,
      14,
      15,
      30,
      31
    ],
    "copy": [
      "At Hardwick and West Commerce in 1942, motorists could buy groceries, stop for barbecue or pull into a trailer camp. A few doors away at 311 West Commerce, Jake’s Auto Parts No. 2 bought old cars.",
      "Arthur Rothstein photographed the Bull Calf Stand at 301 West Commerce twice. In one view, the backs of two billboards nearly hide the restaurant. In the other, a cartoon calf races across a wall beneath an advertisement for calf fries. A child stands by a fire hydrant, looking at the camera. Across the road, the Motor In Market sold groceries at 300 West Commerce beside the trailer camp.",
      "In 1948, the Council of Social Agencies found that fewer than 6 percent of households across West Dallas had bathing facilities with running water. Residents pressed Dallas to annex the area. After annexation, city crews laid water mains and sewers and improved the streets.",
      "By 1955, the stretch of Commerce between Beckley and Hardwick included a tool and forge shop, a trailer rental business and a feed store. Near Hardwick, the directory listed a muffler shop at 269 and the Hi-Way Sign Shop at 280."
    ]
  },
  {
    "id": "shops",
    "short": "The working block",
    "era": "1956–81",
    "title": "A toll road bypasses the corner",
    "refs": [
      18,
      19,
      20,
      21,
      31,
      32,
      23
    ],
    "copy": [
      "The Dallas–Fort Worth Turnpike gave motorists a way to bypass the shops along West Commerce in 1957. By Nov. 8, just weeks after the September dedication, the Texas Turnpike Authority had counted a million patrons.",
      "Dallas planners later linked a decline in roadside trade along the old Fort Worth Avenue route to the shift in traffic. Two neon sign companies were doing business on Hardwick that year.",
      "The directory lists Parker Neon Sign Company at 2345 and Animated Neon Specialties at 2347. At 2334, Joy Ice Cream shared an address with Weldon D. Porter’s refrigeration service. The street guide also listed apartments, a construction firm, an electrical company’s warehouse and individual residents. Truck and trailer repair shops operated beyond West Commerce.",
      "On June 8, 1979, the city recorded two warehouses on Hardwick, one for Big State Waterproofing at 2333 and another for Bredow-Bruner at 2335. In June 1981, the city recorded a third at 2334, the former address of Joy Ice Cream."
    ]
  },
  {
    "id": "makers",
    "short": "Metal, ink and sand",
    "era": "1983–2007",
    "title": "Metalwork and printing on Hardwick",
    "refs": [
      6,
      7,
      24,
      25,
      43,
      26,
      27,
      8,
      9,
      46,
      40,
      48,
      49,
      39
    ],
    "copy": [
      "By the mid-1980s, a printer and a metalworker did business within a block of each other on Hardwick. A city occupancy record places PDQ Press at 2335 in March 1985. The 1986–87 Yellow Pages listed James Cinquemani Metals Company at 2412 under custom metal fabricators.",
      "PDQ Press still appeared at 2335 in the 1993 Yellow Pages. Across the street, the 1994–95 White Pages listed A & A Sheet Metal at 2334. The company kept that address for at least another decade.",
      "By June 1997, Jim’s listing had changed from James Cinquemani Metals Company to James Cinquemani Metals Craftsman. That name and address were still in print in January 2007.",
      "In 1992, across the river at Young and Market streets, Judith Segura photographed Linnea Glatt and Jim Cinquemani beside the steel cone of <em>Harrow</em> during its installation. By the time conservators restored the sculpture in 2019, they estimated the cone had made some 6,000 trips around its track."
    ]
  },
  {
    "id": "neighbors",
    "short": "New neighbors",
    "era": "2005–24",
    "title": "From print shop to gallery",
    "refs": [
      33,
      34,
      35,
      36,
      37,
      0
    ],
    "copy": [
      "In 2009, Haley-Henman Gallery held an exhibition at 2335 Hardwick, the former address of PDQ Press. <em>D Magazine</em> featured <em>The Naturalists</em>, a show of work by four painters, including Sunny Jacquet. The gallery left in 2012. The Salon on Bishop opened in the space the following year.",
      "Four years before the exhibition, Dallas planners had proposed shops, entertainment and housing near Beckley. Their 2005 plan for West Commerce Riverside covered roughly 100 acres of industrial land between Hardwick, the railroad, the levees and Interstate 30.",
      "A development at 444 West Commerce brought 252 apartments and retail space to the area in 2015. Alta Yorktown followed a year later with 226 apartments at 660 Yorktown. By 2024, the city reported another 204 apartments and 3,925 square feet of retail space at Modera Trinity, 2350 North Beckley.",
      "When Peter Orozco retraced Rothstein’s drive in 2025, he found that even the market’s street number had changed. He identified the old 300 West Commerce site as 266 West Commerce."
    ]
  }
];
walks[0].copy[1]='Three years earlier, the city directory had listed only “Jones Edw.” at 2314 Hardwick. By 1939 it identified Jones as a minister and listed the church there, opposite the foundry at 2311.';
entries.press[3]+=' By 1994–95 the White Pages listed A & A Sheet Metal across the street at 2334.';
entries.press[4]=walks[3].refs;

const portfolioBase='https://www.linneaglatt.com/public-works-/';
const cdn='https://d3zr9vspdnjxi.cloudfront.net/sites/linn2148/';
const art={
harrow:[cdn+'bg/7613820_Harrow-2.jpg?d5127a9f12927facd45fa66522ed0763','Harrow, Lubben Plaza · 1992',portfolioBase+'harrow--1992'],
mimi:[cdn+'bgr/7815328_Dipping-Well-Detail-JPG.jpg?211560fb2e772ba873ef9b77e9ad0f16','Dipping Well, Mimi’s Garden · 1988',portfolioBase+'mimi-s-garden--dallas-arboretum---1988'],
gather:[cdn+'orjpg/7815394_A-Place-to-Gather.png?b18cd730fad5277fd132c919d4b10284','A Place to Gather, Richland College',portfolioBase+'a-place-to-gather--1983'],
metal:['https://static.wixstatic.com/media/26aaf1_850df78939724291a7a0900369940f14~mv2.jpg/v1/fill/w_265,h_198,q_90,enc_avif,quality_auto/26aaf1_850df78939724291a7a0900369940f14~mv2.jpg','Selected metalwork','https://www.metalscraftsman.com/emotional']};
function plate(k){
 const [src,title,url]=art[k];
 return '<a target="_blank" rel="noopener" href="'+url+'"><img loading="lazy" alt="'+title+'" src="'+src+'"><span>'+title+'<br>Portfolio of '+(k==='metal'?'James Cinquemani':'Linnea Glatt')+' ↗</span></a>';
}
document.addEventListener('error',e=>{if(e.target.matches?.('.feature img, #details figure img'))e.target.hidden=true},true);
all('figure[data-art]').forEach(f=>f.innerHTML=plate(f.dataset.art));
for(const k of ['harrow','mimi','gather']){
 const id=sources.push([art[k][1],'Linnea Glatt · Portfolio photographs',art[k][2]])-1;
 artistSources.push(id);entries[k][4].unshift(id);
}
entries.gather[0]='1982–83';
entries.gather[3]+=' Glatt’s résumé dates the work to 1982. Her portfolio dates it to 1983.';
entries.mimi[3]+=' Glatt’s portfolio shows a detail of the six-foot cast bronze dipping well.';
entries.metal=['Selected work','Architectural metalwork','James Cinquemani’s commissions include work at the Meyerson Symphony Center and Bridwell Library at Southern Methodist University.','The American Institute of Architects’ Dallas chapter recognized him with its Craftsman Award in 1991. The portfolio image is a selection from his site.',[39,51,38],'work'];
const works={gather:'Linnea Glatt',mimi:'Glatt, Cinquemani, Goldberg & team',metal:'James Cinquemani',harrow:'Linnea Glatt with Jim Cinquemani',arbor:'James Cinquemani',rust:'Linnea Glatt'};
$('#pieces').innerHTML=Object.keys(works).map(k=>'<button data-open="'+k+'">'+(art[k]?'<img loading="lazy" alt="" src="'+art[k][0]+'">':'<span class="pattern '+k+'"></span>')+'<small>'+entries[k][0]+' &nbsp; ＋</small><strong>'+entries[k][1]+'</strong>'+works[k]+'</button>').join('');
const districtSources=[["La Bajada and transportation", "Legacies, spring 2018 · historical essay and photographs", "https://texashistory.unt.edu/ark:/67531/metapth1091880/m2/1/high_res_d/Legacies%20Spring%202018.pdf#page=35"], ["The houses of Gulden Lane", "Dallas Free Press · 2020 resident interviews", "https://dallasfreepress.com/west-dallas/does-the-fate-of-west-dallas-rest-on-a-400-foot-tower-next-to-la-bajada/"], ["La Bajada’s women organizers", "Dallas Free Press · 2026 community history", "https://dallasfreepress.com/west-dallas/la-bajada-women-organizing-west-dallas/"], ["Belmont Motor Hotel", "Hotel history and photographs", "https://belmontdallas.com/history/"], ["Alamo Plaza and Belmont addresses", "Dallas City Directory, 1956", "https://texashistory.unt.edu/ark:/67531/metapth806926/m1/3511/"], ["Community clinic history", "Los Barrios Unidos Community Clinic", "https://lbucommunityclinic.org/our-history/"], ["Huerta Garage photograph", "Dallas Public Library", "https://dallaslibrary.recollectcms.com/nodes/view/2931"], ["1908 flood panorama", "Library of Congress · Henry Clogenson", "https://commons.wikimedia.org/wiki/File:Dallas,_Texas_Trinity_Flood_1908.jpg"], ["1908 Commerce Street bridge photograph", "DeGolyer Library, SMU", "https://commons.wikimedia.org/wiki/File:Commerce_St._Bridge,_Trinity_River,_Dallas,_Tex.,_April_20,_1908_(16202709128).jpg"], ["West Dallas land use study", "City of Dallas · 1999 historical overview", "https://dallascityhall.com/departments/pnv/Documents/West%20Dallas%20Comprehensive%20Land%20Use%20study%20Revised%201999.pdf"]];
const districtIds=districtSources.map(s=>sources.push(s)-1);
const propertySources = [
  ['Dallas Central Appraisal District','Commercial property account · year built 1950','https://www.dallascad.org/AcctDetailCom.aspx?ID=00000632455000000'],
  ['Dallas Central Appraisal District','Second account · year built 1950','https://www.dallascad.org/AcctDetailCom.aspx?ID=0000063245500HS00'],
  ['Dallas County land records, 1979','Street improvement agreement · Document 197901895644 · Vol. 79189, p. 1271','https://dallas.tx.publicsearch.us/doc/52505887'],
  ['Dallas County land records, 1983','Deed · Document 198300244068 · Vol. 83024, p. 3862','https://dallas.tx.publicsearch.us/doc/65859944'],
  ['Greater Dallas directory, 1982','Wholesale furniture · Jackson Distributing Company',unt(1763620,495)],
  ['Dallas City Directory, 1961','Walter J. Hunsucker · Jackson Distributing Company',unt(806907,1129)]
].map(s=>sources.push(s)-1);
entries.building[4].push(...propertySources.slice(0,2));
entries.hunsucker=["1979–82", "The Hunsucker records", "A July 1979 street improvement agreement signed by W. Jack Hunsucker covers the same parcel later conveyed to James and Linnea. The mailing address on the agreement matches the Garland address listed for Jackson Distributing Company, a furniture wholesaler, in 1982.", "The 1961 Dallas directory associates Walter J. Hunsucker with Jackson Distributing Company. The 1980 city occupancy index names Patricia Hunsucker for a food or general merchandise store at neighboring 2410 Hardwick. The furniture company's documented address was in Garland.", [propertySources[2],propertySources[4],propertySources[5],22], "direct"];
entries.propertydeed=["1983", "The February 1983 deed", "On February 1, 1983, W. Jack Hunsucker Jr., William S. Hunsucker, Frances Lillian Granger and Elizabeth Moore conveyed the property to James and Linnea. The deed was recorded the following day.", "The deed describes all of Lot 4 and the south 25 feet of Lot 3, Block 6812, Coffman’s West Dallas Addition. It references a 1936 road easement and a survey dated January 21, 1983.", [propertySources[3],propertySources[2],6], "direct"];

entries.levees=["1931–33", "Levees and La Bajada", "Flood-control work along the Trinity opened land for homes. The Continental Bridge opened in 1933.", "La Bajada grew at the western end of the bridge.", [0, 7, 8].map(i=>districtIds[i]), "area"];
entries.porch=["1940s", "The houses of La Bajada", "Small frame houses went up north of Commerce, including the Espinoza home on Gulden Lane in 1945.", "Connie Ramirez recalled watching downtown from her godparents’ porch swing.", [0, 1, 6].map(i=>districtIds[i]), "area"];
entries.belmont=["1946", "Belmont Motor Hotel", "Charles Stevens Dilbeck designed the motor hotel on a hill overlooking downtown.", "The $400,000 project involved moving nearly 8,000 cubic yards of earth and rock. The 1956 directory also lists Alamo Plaza Hotel Courts.", [3, 4, 9].map(i=>districtIds[i]), "area"];
entries.clinic=["1970s", "Los Barrios Unidos clinic", "Residents worked together to establish a neighborhood clinic in a trailer on Herbert Street.", "Josephine Torres helped found the clinic and directed the Bataan Center from 1975.", [2, 5, 0].map(i=>districtIds[i]), "area"];
entries.bridges=["2012–14", "Two bridges and a changing neighborhood", "The Margaret Hunt Hill Bridge opened in 2012. The former Continental bridge reopened to walkers in 2014.", "La Bajada residents obtained neighborhood height restrictions in 2012.", [0, 1].map(i=>districtIds[i]), "area"];
entries.commerce=["1955","Shops along West Commerce","The 1955 directory lists trailer rentals, a feed store, a house mover, tank and auto parts companies, a tavern and sign shops between Beckley and Hardwick.","Parker Neon Sign Company was listed at 206 West Commerce in 1955.",[15,20],"area"];
entries.flats=["1956–57","Homes and shops on Hardwick","In 1956 Maria Olivares lived at 2310 and L. C. Kirby at 2317. The street guide placed apartments at 2335 the next year.","Jack Patrick and Willard Faris lived in the apartments across from Joy Ice Cream and the refrigeration service.",[18,19,21],"area"];
const locations=[
[[32.77339,-96.82638,'Louis Roulain','2410 Hardwick','henry'],[32.77247,-96.82688,'Federal Pipe & Foundry','2311 Hardwick','foundry'],[32.77254,-96.82640,'Church of God in Christ','2314 Hardwick','foundry'],[32.782723,-96.819192,'Continental Bridge','Trinity crossing','levees']],
[[32.77432,-96.82640,'Motor In Market','300 West Commerce','market'],[32.77384,-96.82702,'Bull Calf Stand','301 West Commerce','stand'],[32.77355,-96.82637,'Carpenter Mercantile','2412 Hardwick','mercantile'],[32.7693056,-96.8368582,'Belmont Motor Hotel','901 Fort Worth Avenue','belmont']],
[[32.77368,-96.82636,'Carpenter’s grocery','2424 Hardwick','grocery'],[32.77334,-96.82640,'Warren’s Grocery','2410–24 Hardwick','warren'],[32.77308,-96.82692,'Neon sign shops','2345 and 2347 Hardwick','neon'],[32.77294,-96.82634,'Joy Ice Cream','2334 Hardwick','neon']],
[[32.77355,-96.82637,'Cinquemani Metals','2412 Hardwick','metals'],[32.77296,-96.82692,'PDQ Press','2335 Hardwick','press'],[32.77294,-96.82634,'A & A Sheet Metal','2334 Hardwick','press']],
[[32.77355,-96.82637,'Home and studio','2412 Hardwick','artists'],[32.77296,-96.82692,'Haley-Henman Gallery','2335 Hardwick','gallery'],[32.77319,-96.82225,'Modera Trinity','2350 North Beckley','beckley'],[32.782723,-96.819192,'Ronald Kirk Bridge','Former Continental crossing','bridges']]];
let map,layer,era=0;
const years=$('#years');
years.innerHTML=walks.map((w,i)=>'<button data-era="'+i+'">'+w.era+'</button>').join('');
function recenter(){
 if(!map)return;
 map.invalidateSize();
 map.fitBounds(locations[era].map(a=>a.slice(0,2)),{maxZoom:18,paddingTopLeft:[54,70],paddingBottomRight:[45,40],animate:false});
}
function setEra(i){
 era=i;const w=walks[i];
 all('[data-era]').forEach((a,j)=>a.setAttribute('aria-pressed',i===j));
 $('#places').innerHTML='<div class="kicker">'+w.era+'</div><h3>'+w.title+'</h3>'+locations[i].map(([lat,lng,name,address,k],n)=>'<button data-open="'+k+'"><b>'+(n+1)+'</b><span>'+name+'<small>'+address+'</small></span>＋</button>').join('');
 $('#walks').innerHTML='<details><summary>Read more about '+w.era+'</summary>'+w.copy.map(x=>'<p>'+x+'</p>').join('')+'<button data-open="refs-'+w.id+'">Sources ＋</button></details>';
 if(!map)return;
 layer.clearLayers();recenter();
 locations[i].forEach(([lat,lng,name,address,k],n)=>{
 const icon=L.divIcon({className:'location',html:'<span>'+(n+1)+'</span>',iconSize:[40,46],iconAnchor:[20,44]});
 const m=L.marker([lat,lng],{icon,title:name+', '+address}).addTo(layer);
 m.getElement().setAttribute('aria-label',name+' at '+address);
 m.on('click',()=>details(k));
 });
}
all('[data-era]').forEach((a,i)=>a.onclick=()=>{setEra(i);if(years.getBoundingClientRect().top>innerHeight*.28)years.scrollIntoView({block:'start'})});
$('#recenter').onclick=recenter;
setEra(0);
const lib=document.createElement('script');
lib.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
lib.onerror=()=>$('#geo').textContent='Map unavailable. Select any place in the list to read its history.';
lib.onload=()=>{
 map=L.map('geo',{scrollWheelZoom:false,zoomControl:true,attributionControl:true,dragging:!L.Browser.mobile||L.Browser.touch,zoomSnap:.5});
 layer=L.layerGroup().addTo(map);
 setEra(era);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'}).addTo(map);
 new ResizeObserver(recenter).observe($('#geo'));
};
document.head.append(lib);
function currentStop(){
 let f=0;all('.frames div').forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.67)f=i});
 all('.still img').forEach((img,i)=>img.classList.toggle('focus',i===f));
}
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}),{threshold:.04});
all('.feature h2,.feature figure,.record,.parallel>div').forEach(el=>reveal.observe(el));
const recordKeys=['bridge','levees','henry','foundry','market','porch','belmont','building','commerce','mercantile','warren','grocery','flats','neon','turnpike','clinic','warehouses','hunsucker','store','gather','certificate','propertydeed','metals','press','fabrication','mimi','harrow','craftsman','arbor','last','gallery','bridges','housing','rust','beckley'];
$('#rows').innerHTML=recordKeys.map(key=>{
  const [year,title,,,,area]=entries[key];
  return '<button class="row" data-open="'+key+'" data-area="'+area+'"><b>'+year+'</b><span class="name">'+title+'</span><small>'+(area==='direct'?'2412 Hardwick':area==='work'?'Artwork':'Nearby')+'</small><span class="round">'+icon('plus')+'</span></button>';
}).join('');
all('[data-filter]').forEach(button=>button.onclick=()=>{
  const filter=button.dataset.filter;
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button));
  all('.row').forEach(row=>row.hidden=filter!=='all'&&filter!==row.dataset.area);
});
let frame=0, zoomFrame=0;
const photosEl=$('#images'),screenEl=$('.screen'),spots=$('#spots'),panel=$('#panel'),viewer=$('#viewer');
for(const p of photos.slice(1)){
  const img=new Image();img.alt=p.desc;img.src=p.file+'.jpg';
  img.style.setProperty('--anchor','-'+p.anchor+'%');photosEl.append(img);
}
function positionSpots(){
  const img=photosEl.children[frame],w=img.offsetWidth,h=w*670/905;
  const width=screenEl.clientWidth,height=screenEl.clientHeight;
  const y=img.offsetTop;
  photos[frame].spots.forEach(([xPos,yPos,key],i)=>{
    const x=width/2+w*(xPos-50)/100;
    const top=y+h*(yPos-photos[frame].anchor)/100;
    const b=spots.children[i];
    b.style.left=x+'px';b.style.top=top+'px';
    b.hidden=x<27||x>width-27||top>height*.83||top<height*.38;
    if(i===0 && b.hidden && width<650 && height>600){b.hidden=false;b.style.left=Math.min(width-40,Math.max(40,x))+"px";}
  });
}
function show(n){
  frame=(n+photos.length)%photos.length;
  const p=photos[frame];
  Array.from(photosEl.children).forEach((img,i)=>{img.classList.toggle('on',frame===i);img.setAttribute('aria-hidden',frame!==i)});
  $('#caption').textContent=p.name+', 1942';
  $('#count').textContent=String(frame+1).padStart(2,'0');
  spots.innerHTML=p.spots.map(([x,y,key])=>'<button class="spot" aria-label="'+entries[key][1]+'" data-open="'+key+'">'+icon('plus')+'<span>'+entries[key][1]+'</span></button>').join('');
  positionSpots();
}
$('#prev').onclick=()=>show(frame-1);
$('#next').onclick=()=>show(frame+1);
$('#full').onclick=()=>zoom(frame);
function zoom(n){
  zoomFrame=(n+photos.length)%photos.length;
  const p=photos[zoomFrame];
  $('#viewer img').src=p.file+'.jpg';$('#viewer img').alt=p.desc;
  $('#viewer span').textContent=p.name+', 1942';
  if(!viewer.open)viewer.showModal();
}
const zbuttons=all('#viewer div button');
zbuttons[0].onclick=()=>zoom(zoomFrame-1);
zbuttons[1].onclick=()=>zoom(zoomFrame+1);
document.addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
  const step=e.key==='ArrowRight'?1:-1;
  if(viewer.open)zoom(zoomFrame+step);
  else if(!panel.open&&scrollY<innerHeight*.6)show(frame+step);
});
let touch;
screenEl.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
screenEl.addEventListener('touchend',e=>{
  if(!touch)return;
  const end=e.changedTouches[0],dx=end.clientX-touch.clientX;
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(end.clientY-touch.clientY))show(frame-Math.sign(dx));
  touch=null;
},{passive:true});
function links(ids){
  return ids.map(i=>{
    const [heading,hint,url]=sources[i];
    return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+heading+'<small>'+hint+'</small></a>';
  }).join('');
}
function details(key){
  let title,content,tag;
  if(key.startsWith('refs-')){
    const section=walks.find(w=>w.id===key.slice(5));
    title=section.title;
    tag='Sources · '+section.era;
    content=links(section.refs);
  }else if(key==='artists'){
    title='Linnea Glatt & James Cinquemani';tag='Artists · 2412 Hardwick';
    content='<p>An archive contributor identified 2412 Hardwick as the couple’s home and workplace. Dallas telephone directories list Jim’s business there. The artists’ accounts and museum records document their commissions and exhibitions.</p>'+links(artistSources)+'<h3>On Hardwick Street</h3>'+links([6,7,8,45,9]);
  }else if(key==='sources'){
    tag='Archive';title='Sources & credits';
    content='<p>The city directories and telephone books come from the Portal to Texas History at the University of North Texas Libraries. Each chapter links to its sources. Links open in a new tab.</p>'+
      '<h3>Photographs</h3><p>Arthur Rothstein took these four photographs on the drive from Fort Worth to Dallas in 1942. Peter Orozco identified the scenes in his reconstruction of the route. The Library of Congress holds the public-domain photographs.</p>'+links([0])+
      '<h3>Hardwick and West Commerce</h3>'+links([10,11,12,1,13,14,44,2,3,15,16,17,18,20,4,19,21,42])+
      '<h3>Building and land records</h3>'+links(propertySources)+
      '<h3>Occupancy records</h3>'+links([23,22,5,24,43])+
      '<h3>Telephone directories</h3>'+links([6,7,25,26,8,45,27,9])+
      '<h3>Linnea Glatt & James Cinquemani</h3>'+links(artistSources)+
      '<h3>Expanded neighborhood research</h3>'+links(districtIds)+'<h3>Neighborhood history</h3>'+links([28,29,30,31,32,33,34,35,36,37]);
  }else{
    const p=photos[frame];
    const [date,name,intro,body,ids,area,num]=key==='photo'?['1942',p.name,p.desc,'Arthur Rothstein photographed the road from Fort Worth to Dallas in 1942.',frame===3?[0]:[0,1],'photo',frame]:entries[key];
    tag=date+' · '+({area:'Nearby',work:'Artwork',photo:'Photograph',direct:'2412 Hardwick'})[area];
    title=name;
    content=(num===undefined?'':'<button class="zoom" data-zoom="'+num+'" aria-label="Enlarge '+photos[num].name+'"><img src="'+photos[num].file+'.jpg" alt="'+photos[num].desc+'">'+icon('expand')+'</button>')+(art[key]?'<figure>'+plate(key)+'</figure>':'')+'<p>'+intro+'</p><p>'+body+'</p><h3>Sources & reading</h3>'+links(ids);
  }
  $('#tag').textContent=tag;
  $('#details').innerHTML='<h2 id="panelTitle">'+title+'</h2>'+content;
  panel.showModal();panel.scrollTop=0;
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(button?.dataset.open)details(button.dataset.open);
  if(button?.dataset.zoom!==undefined)zoom(Number(button.dataset.zoom));
  if(button?.classList.contains('close'))button.closest('dialog').close();
  if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();
});
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const header=$('header'),titleEl=$('#title'),controls=$('.controls'),progress=$('#progress');
let queued=false;
function paint(){
  queued=false;
  currentStop();
  const h=innerHeight;
  const ratio=reduce.matches?0:Math.min(1,Math.max(0,scrollY/h));
  header.classList.toggle('pinned',scrollY>40);
  progress.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-h)+')';
  photosEl.style.transform='scale('+(1+.25*ratio)+')';
  titleEl.style.opacity=String(Math.max(0,1-3*ratio));
  titleEl.style.transform='translateY('+(-ratio*160)+'px)';
  for(const el of [spots,controls]){
    el.style.opacity=String(Math.max(0,1-ratio*4));
    el.inert=ratio>.24;
  }
}
function refresh(){
  document.body.classList.toggle('motion',!reduce.matches);
  positionSpots();paint();
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(paint)}},{passive:true});
addEventListener('resize',refresh);
reduce.addEventListener('change',refresh);
show(0);refresh();

