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
    "The entries establish where Carpenter did business. They leave ownership of the property unresolved. The reported construction date of 1948 comes from a separate property database.",
    [2,3,42,13], "direct"],
  gap:["1956–82", "A gap in the records",
    "The 1956 listing for Warren’s Grocery spans 2410 through 2424 Hardwick. Later city records identify a store and then an industrial use at 2410. None specifies who occupied 2412.",
    "A floor plan showing the entrances or street directories from the 1960s and 1970s could help establish how businesses used the adjoining addresses. The October 1983 Yellow Pages lists the metals company at 2412.",
    [16,17,19,22,5,6], "area"],
  grocery:["1957", "Carpenter at 2424",
    "The 1957 Dallas directory listed Willis S. Carpenter’s business as a grocery at 2424 Hardwick Avenue. Two years earlier it had listed Carpenter Mercantile at 2412.",
    "The directories leave open whether the business moved or the storefronts were divided differently.",
    [2,4], "area"],
  certificate:["1982", "Industrial use at 2410",
    "On Nov. 17, 1982, Dallas recorded an indoor industrial use at 2410 Hardwick under the names J. B. Cinquemani and L. Glati.",
    "The index does not establish whether “L. Glati” refers to Linnea Glatt. The October 1983 Yellow Pages places James Cinquemani Metals Company at 2412.",
    [5,22,6,40], "area"],
  metals:["1983", "A metals shop at 2412",
    "James Cinquemani went into business for himself in 1980. The October 1983 Dallas Yellow Pages lists James Cinquemani Metals Company at 2412 Hardwick. The date he opened the shop at that address remains uncertain.",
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
    "January 2007 is the date of the most recent directory in this archive. The listing gives no closing date for the shop.",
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
    "In 1936, the directory listed only Edw. Jones at 2314. The 1939 edition added the church and identified Jones as a minister. The records give no founding date for the congregation.",
    [10,11,44], "area"],
  building:["1948", "The reported construction date",
    "A property database dates the building at 2412 Hardwick to 1948 and lists 2,048 square feet of floor space. The legal description places the property in Block 6812 of Coffman’s West Dallas.",
    "An original permit would help confirm the year. The store in Arthur Rothstein’s 1942 photograph stood at a different address, 300 West Commerce.",
    [42,1,2], "direct"],
  warren:["1956", "Warren’s Grocery",
    "Both the alphabetical and grocery listings in the 1956 Dallas directory give Warren’s Grocery an address range of 2410–24 Hardwick. The alphabetical entry identifies R. H. Warren as proprietor.",
    "The range includes 2412 and 2424, the addresses listed for Carpenter Mercantile in 1955 and 1957. Neither entry specifies which storefront Warren used or documents a sale between the two merchants.",
    [16,17,18,2,4], "area"],
  neon:["1957", "Ice cream and neon",
    "Joy Ice Cream and Weldon D. Porter’s refrigeration service shared a listing at 2334 Hardwick in 1957. Two sign companies operated nearby, Parker Neon Sign Company at 2345 and Animated Neon Specialties at 2347.",
    "The directories identify the businesses but give no indication who painted the signs at Carpenter’s market.",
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
    "The square footage is the upper limit of a city category. The address falls within the range listed for Warren’s Grocery 24 years earlier. The records show no link between the two businesses beyond the address.",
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
const story = {
  "market": [
    "In 1955, Willis S. Carpenter sold general merchandise at 2412 Hardwick Street in West Dallas. Today, the address is home and studio to two artists, Linnea Glatt and James “Jim” Cinquemani.",
    "Carpenter’s ties to the block go back at least to 1941, when the Dallas city directory listed him as manager of the Motor In Market at 300 West Commerce, on the corner of Hardwick.",
    "In Arthur Rothstein’s 1942 photograph of the market, wooden crates reach almost to the road. The awning advertises fruit, vegetables, meat and tobacco. At the far right, a sign beside a tree marks a trailer camp.",
    "The 1944–45 directory listed the business as the Motor-In Market & Trailer Camp. Carpenter lived nearby at 2425 Hardwick Avenue."
  ],
  "mercantile": [
    "Carpenter Mercantile Company appears twice in the 1955 Dallas city directory. The alphabetical listing and the guide to general merchandise retailers give the same address, 2412 Hardwick Avenue.",
    "A property database dates the 2,048-square-foot building to 1948, six years after Rothstein photographed the corner market. The original building permit has yet to surface.",
    "The initials distinguish two merchants on West Commerce. William T. Carpenter ran a grocery at 701, according to the 1944–45 directory. Willis S. Carpenter, the manager at 300, was the man listed at 2412 Hardwick a decade later."
  ],
  "gap": [
    "Twenty-eight years separate the 1955 listing for Carpenter Mercantile and the 1983 listing for James Cinquemani Metals Company. The records in between identify several businesses on the block, but none gives 2412 as a separate address.",
    "The closest lead is Warren’s Grocery. The 1956 directory listed R. H. Warren’s business at 2410–24 Hardwick, a range that includes 2412. Which storefronts he used remains unclear.",
    "A year later, the directory listed Carpenter Mercantile as a grocery at 2424. In the street guide, a vacancy at 2402 is followed immediately by Carpenter’s store. There is no separate entry for 2412.",
    "City records show a small store at 2410 on July 23, 1980, and an indoor industrial use there on Nov. 17, 1982. The second entry names J. B. Cinquemani. It gives no opening date for the shop at 2412."
  ],
  "artists": [
    "At Lubben Plaza in downtown Dallas, a steel cone takes 24 hours to draw a series of rings in the sand. Linnea Glatt conceived the sculpture, <em>Harrow</em>. She and her husband, James “Jim” Cinquemani, designed and built the mechanism that moves it.",
    "The couple live and work across the Trinity River at 2412 Hardwick. The October 1983 Dallas Yellow Pages listed James Cinquemani Metals Company at that address.",
    "Linnea’s first studio was the attic of her family’s North Dakota farmhouse. She photographed haystacks and piles of fieldstones. In the 1970s, those photographs inspired her first sand castings.",
    "Jim remembers his grandfather drawing cartoons on a white porcelain kitchen table. Before supper, his grandmother wiped the drawings away. In his father’s tool and die shop, Jim learned to weld. At the end of the workday, he made sculptures from scrap metal.",
    "Linnea earned her master’s degree at the University of Dallas. Jim was a senior at Sunset High School when he won a prize at an art competition there and met sculptor Heri Bartscht. A summer of welding and casting bronze in Bartscht’s North Oak Cliff studio led to a two-year apprenticeship.",
    "Jim went into business for himself in 1980. His years at Dallas Metalsmiths had taught him to work from detailed specifications. Now architects wanted his help with the designs.",
    "In 1982, Linnea built an outdoor room at Richland College, where she taught. In <em>A Place to Gather</em>, two benches face each other between parallel walls, open to the sky.",
    "In 1988, Linnea and Jim joined artist Brad Goldberg and a team of landscape architects to design <em>Mimi’s Garden</em> at the Dallas Arboretum. Jim recalls the project with particular pride. He calls it “pure design collaboration.”",
    "Linnea credits Jim with encouraging her to turn a drawing into a moving sculpture. In 1992, the couple installed <em>Harrow</em> at Young and Market streets. The cone moves almost imperceptibly. Raised bands leave grooves in the sand as it rolls. Linnea put seats nearby so visitors could watch.",
    "Jim’s architectural metalwork includes pieces for the Meyerson Symphony Center and SMU’s Bridwell Library. The Dallas chapter of the American Institute of Architects honored him with its Craftsman Award in 1991.",
    "Linnea’s public commissions took her to Phoenix and San Francisco. The Dallas Museum of Art holds her work in its permanent collection. In 2004, the Dallas Center for Contemporary Art gave her its Legend Award.",
    "In their individual work, both artists have left room for nature to alter a design. For <em>Arbor</em>, a 2001 commission for the Texas Sculpture Garden, Jim bent metal rods into a grid for climbing vines. He was particularly interested in the point where a vine leaves the grid.",
    "At the Nasher Sculpture Center in 2023, Linnea marked circles on four steel plates and let rust determine their colors. Behind the plates in <em>Of Moth and Rust</em> hung a white cotton curtain. Rust had crept up from the hem."
  ]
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
const panels = document.querySelector('#walks');
const walkMenu = document.querySelector('#walkMenu');
walkMenu.innerHTML=walks.map(w=>'<a href="#walk-'+w.id+'"><span>'+w.era+'</span>'+w.short+'</a>').join('');
panels.innerHTML=walks.map(w=>'<section class="walk" id="walk-'+w.id+'"><div class="label">'+w.era+'</div><h3>'+w.title+'</h3>'+w.copy.map(para=>'<p>'+para+'</p>').join('')+'<button class="notes" data-open="refs-'+w.id+'" aria-label="Sources for '+w.short+'">'+icon('stack')+'Chapter sources</button></section>').join('');
const stops=all('.walk'),jumpLinks=all('#walkMenu a');
function currentStop(){
  let i=0;
  for(let j=0;j<stops.length;j++)if(stops[j].getBoundingClientRect().top<innerHeight*.36)i=j;
  jumpLinks.forEach((el,j)=>{if(i===j)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});
}
const chapterKeys=['market','mercantile','gap','artists'];
const selectedWorks={gather:'Linnea Glatt',mimi:'Glatt, Cinquemani & team',harrow:'Glatt with Cinquemani',arbor:'James Cinquemani',rust:'Linnea Glatt'};
function artistsChapter(){
  const photo='<a class="installation" target="_blank" rel="noopener noreferrer" href="'+sources[48][2]+'"><span>See Linnea and Jim installing <em>Harrow</em> ↗<small>Photograph by Judith Segura, 1992</small></span></a>';
  const works=Object.entries(selectedWorks).map(([key,credit])=>{
    const [year,title]=entries[key];
    return '<button class="piece" data-open="'+key+'"><time>'+year+'</time><span>'+title+'<small>'+credit+'</small></span>'+icon('plus')+'</button>';
  }).join('');
  return '<article id="artists"><div class="label">Home and studio &nbsp; / &nbsp; 2412 Hardwick</div><h2>Linnea &amp; Jim</h2>'+
    story.artists.map((para,i)=>(i===7?'<h3>Designing a garden together</h3>':i===9?'<h3>Two careers in public art</h3>':'')+'<p>'+para+'</p>'+(i===8?photo:'')).join('')+
    '<div class="works"><h3>Selected works</h3>'+works+'</div><button class="notes" data-open="artists">'+icon('stack')+'Sources for Linnea and Jim</button></article>';
}
const recordKeys=['bridge','henry','foundry','market','building','mercantile','warren','grocery','neon','turnpike','warehouses','store','gather','certificate','metals','press','fabrication','mimi','harrow','craftsman','arbor','last','gallery','housing','rust','beckley'];
$('#chapters').innerHTML=chapterKeys.map(key=>{
  if(key==='artists')return artistsChapter();
  const [year,recordTitle]=entries[key];
  const title=key==='market'?'From store to studio':recordTitle;
  return '<article><div class="label">'+year+'</div><h2>'+title+'</h2>'+story[key].map(t=>'<p>'+t+'</p>').join('')+'<button class="more" data-open="'+key+'">'+(key==='gap'?'Review the records':'Read the record')+icon('plus')+'</button></article>';
}).join('');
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
      '<h3>Photographs</h3><p>Arthur Rothstein took these four photographs on the drive from Fort Worth to Dallas in 1942. Peter Orozco identified the scenes in his reconstruction of the route. The Library of Congress holds the public-domain photographs. None shows a confirmed view of 2412 Hardwick.</p>'+links([0])+
      '<h3>Hardwick and West Commerce</h3>'+links([10,11,12,1,13,14,44,2,3,15,16,17,18,20,4,19,21,42])+
      '<h3>Occupancy records</h3>'+links([23,22,5,24,43])+
      '<h3>Telephone directories</h3>'+links([6,7,25,26,8,45,27,9])+
      '<h3>Linnea Glatt & James Cinquemani</h3>'+links(artistSources)+
      '<h3>Neighborhood history</h3>'+links([28,29,30,31,32,33,34,35,36,37]);
  }else{
    const p=photos[frame];
    const [date,name,intro,body,ids,area,num]=key==='photo'?['1942',p.name,p.desc,'Arthur Rothstein photographed the road from Fort Worth to Dallas in 1942. No period photograph in this archive has been confirmed as a view of 2412 Hardwick.',frame===3?[0]:[0,1],'photo',frame]:entries[key];
    tag=date+' · '+({area:'Nearby',work:'Artwork',photo:'Photograph',direct:'2412 Hardwick'})[area];
    title=name;
    content=(num===undefined?'':'<button class="zoom" data-zoom="'+num+'" aria-label="Enlarge '+photos[num].name+'"><img src="'+photos[num].file+'.jpg" alt="'+photos[num].desc+'">'+icon('expand')+'</button>')+'<p>'+intro+'</p><p>'+body+'</p><h3>Sources & reading</h3>'+links(ids);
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
const articles=all('article'),scenes=all('.scene'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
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
  const narrow=innerWidth<=860&&h>600;
  const target=narrow?h*.7:h*.52;
  let best=0;
  articles.forEach((a,i)=>{
    const r=a.getBoundingClientRect();
    if(r.top<target)best=i;
    a.classList.toggle('active',r.top<h*.86&&r.bottom>h*(narrow?.43:.13));
    a.classList.toggle('past',r.bottom<h*.45);
  });
  scenes.forEach((s,i)=>s.classList.toggle('active',i===best));
  if(best===3&&!reduce.matches){
    const r=articles[3].getBoundingClientRect();
    scenes[3].style.setProperty('--drift',(Math.max(0,Math.min(1,(h-r.top)/(h+r.bottom-r.top)))*32-16)+'%');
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

