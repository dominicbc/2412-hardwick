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
  ['Dallas City Directory, 1944–45','Carpenter · The men behind two different stores',unt(806908,3747)],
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
  {file:'market',name:'Motor In Market',anchor:70,desc:'Three flags fly above a low storefront. The awning lists drinks, fruit, vegetables, groceries, meats and tobacco. A car is parked alongside the building.',spots:[[47,63,'market'],[71,73,'produce']]},
  {file:'corner',name:'West Commerce at Hardwick',anchor:66,desc:'A child stands near a fire hydrant. Along the restaurant wall, a cartoon calf races across a field. The street beyond is Hardwick.',spots:[[41,69,'mural'],[66,74,'crossing']]},
  {file:'stand',name:'Bull Calf Stand',anchor:58,desc:'Beyond the backs of two billboards, the sign above the restaurant advertises the Bull Calf Stand. The painted wall ties this view to the neighboring street photograph.',spots:[[57,59,'mural'],[75,41,'stand']]},
  {file:'dallas',name:'Approaching Dallas',anchor:63,desc:'Low buildings give way to the downtown skyline on the drive into Dallas. This photograph puts the businesses along West Commerce in the context of the wider city.',spots:[[52,62,'city']]}
];
const entries = {
  market:['1942','The market on the corner','The story starts a short walk from 2412. On West Commerce, a shopper could pull up to the Motor In Market and pick out fruit under an open awning.','The 1942–43 Dallas directory puts Willis S. Carpenter beside the market at 300 West Commerce, where Hardwick meets the road. Arthur Rothstein photographed that corner. His picture shows the earlier market, not the storefront at 2412.',[0,1],'area',0],
  produce:['1942','Under the awning','Read the signs from left to right. Fruit and vegetables take the middle of the awning, with meats and tobacco at the far end.','Wooden crates sit almost at the edge of the road. This is a glimpse of how the earlier market displayed its goods. The later listing at 2412 simply calls the business a general merchant.',[0,3],'area',0],
  mural:['1942','A calf on the run','The painted restaurant wall appears in two of Rothstein’s photographs. In one, the cartoon fills the frame. In the other, it nearly disappears beneath a pair of billboards.','The city directory places the Bull Calf Stand at 301 West Commerce, across the road from the market.',[0,1],'area',1],
  crossing:['1942','Looking across Hardwick','Rothstein caught a child looking toward the camera near the intersection. The hydrant, painted restaurant and utility lines give a sense of the street at walking height.','The directory lists Hardwick between the filling station at 242 West Commerce and the market at 300. These cross streets help locate the picture.',[0,1],'area',1],
  stand:['1942','The Bull Calf Stand','The directory calls this a restaurant. The photograph adds what a customer could see from the road, including the barbecue sign beside its entrance.','The Bull Calf Stand stood at 301 West Commerce. Its address helps distinguish the two sides of the street.',[0,1],'area',2],
  city:['1942','The road into Dallas','Arthur Rothstein followed the highway from Fort Worth to Dallas in 1942, photographing the roadside businesses along the way.','The skyline marks the approach to downtown. Earlier frames along West Commerce preserve the smaller storefronts near Hardwick.',[0],'area',3],
  mercantile:['1955','Carpenter Mercantile','Thirteen years later, Willis S. Carpenter’s name turns up again. This time the Dallas directory gives a precise address for his mercantile business, 2412 Hardwick Avenue.','Two entries agree. The alphabetical index names Carpenter, and the retail section groups the business with other general merchants. The directory tells us who did business here. A deed would be needed to establish who owned the property.',[2,3],'direct'],
  gap:['1956–82','The missing years','Who used 2412 after Carpenter? By 1957, the city directory puts his grocery at 2424 Hardwick. In 1982, a city record points to a different number on the same block.','Neither entry identifies an occupant at 2412. A change in street numbering, a move or a business using several addresses could each explain part of the puzzle. A dated site plan or a run of reverse directories could help distinguish them.',[2,4,5],'area'],
  grocery:['1957','A different street number','The directory still names Willis S. Carpenter. It now lists his business as a grocery at 2424 Hardwick Avenue.','That is twelve numbers away from the 1955 entry. Without a building plan, the change alone cannot tell us whether the business moved or how the storefronts were divided.',[2,4],'area'],
  certificate:['1982','An industrial permit at 2410','On November 17, the city recorded an indoor industrial use at 2410 Hardwick Street under the names J. B. Cinquemani and L. Glati.','The surname appears again in the following year’s directory at 2412. The certificate gives a neighboring address, so it cannot establish when work began at 2412. The original application might show the boundaries of the premises.',[5,6],'area'],
  metals:['1983','A metals workshop','In October 1983, the Dallas Yellow Pages listed James Cinquemani Metals Company at 2412 Hardwick. A business that shaped metal had taken the place in the directory once held by a general merchant.','The 1986–87 directory places the company among custom metal fabricators. Together, the two listings connect a trade to this address, while leaving the exact opening date an open question.',[6,7],'direct'],
  fabrication:['1986–87','Custom metal fabrication','A customer looking for a metal fabricator in the Dallas Yellow Pages could find James Cinquemani Metals Company under that trade heading.','The entry repeats 2412 Hardwick and the same local phone number printed in 1983.',[6,7],'direct'],
  craftsman:['1997','A craftsman’s name','By June 1997, the directory described the business as James Cinquemani Metals Craftsman. The address was still 2412 Hardwick.','The word “Craftsman” had replaced “Company” in the printed listing. This is evidence of a change in how the business appeared to readers. The listing alone does not establish a legal name change.',[7,8],'direct'],
  last:['2007','Twenty-four years in print','The January 2007 Yellow Pages again listed James Cinquemani Metals Craftsman at 2412 Hardwick.','Twenty-four years separate the dates on the 1983 and 2007 volumes. The last date here marks the latest directory in this selection. It does not give a closing date.',[6,8,9],'direct']
};
// Readers can follow the four chapters without opening a panel.
const story = {
  market:[
    'Look past the car in Arthur Rothstein’s 1942 photograph. A row of crates reaches almost to the road, and someone has painted a shopping list across the awning. A driver coming along West Commerce could see what was for sale before deciding whether to pull over.',
    'The shop was the Motor In Market at 300 West Commerce. The year before Rothstein came through, the Dallas directory named its manager, Willis S. Carpenter. The 1944–45 edition gave the business a longer name, the Motor-In Market & Trailer Camp. Look again at the far right of the photograph and you can pick out the camp sign beside the tree.',
    'Hardwick was also Carpenter’s home street. The 1944–45 directory put him at 2425 Hardwick Avenue. A decade later the directory would place his business on the even-numbered side of Hardwick, at 2412.'
  ],
  mercantile:[
    'A property summary dates the 2,048-square-foot building at 2412 to 1948, six years after Rothstein’s visit. The year comes from a property database. The original building permit has yet to surface.',
    'One way to find 2412 in the 1955 city directory is to look under C. The typesetter saved space by repeating the family name with ditto marks. Carry that name down the column and the entry reads Carpenter Mercantile Company, Willis S. Carpenter, general merchandise, 2412 Hardwick Avenue.',
    'Turn to the back of the book and the same shop appears among Dallas’s general merchants. Two routes through one directory lead to the same door. The photograph tells us what the earlier market sold. The new listing leaves us to wonder how much of the space at 2412 went to groceries and what else Carpenter put on his shelves.',
    'There was another Carpenter grocery nearby. The 1944–45 directory credits the store at 701 West Commerce to William T. Carpenter. The initials matter when following Willis from the corner onto Hardwick.'
  ],
  gap:[
    'For a moment in 1956, the single number disappears. The directory lists R. H. Warren’s grocery at 2410–24 Hardwick. That span takes in 2412. It could have described several doors, but the entry gives no floor plan and says nothing about how Warren used the space.',
    'A year later Carpenter Mercantile is back in the book as a grocery at 2424. A reader following the street listings goes straight from a vacant 2402 to Carpenter’s store. What happened between those numbers remains an open question.',
    'Two later records bring us back to the same block. On July 23, 1980, the city recorded a small store at 2410. On November 17, 1982, it recorded indoor industrial use at that same number. The second entry carries the name J. B. Cinquemani.'
  ],
  artists:[
    'Linnea Glatt and her husband, James “Jim” Cinquemani, live and work at 2412 Hardwick Street. The October 1983 Yellow Pages listed James Cinquemani Metals Company at this address. The rest of the story stretches from a farmhouse attic to a downtown plaza.',
    'Linnea’s first studio was the attic of her family’s North Dakota farmhouse. She photographed the piles of stone and stacks of hay out in the fields. In the 1970s, she began to give those shapes weight and volume in cast sand.',
    'Jim remembers a different kind of drawing surface. His grandfather drew cartoons on a white porcelain kitchen table. Before supper, his grandmother wiped them away. Later, in his father’s tool and die shop, Jim learned to weld and stayed after work to make sculptures from the scraps.',
    'The University of Dallas figures in both stories. Linnea earned her master’s degree there. Jim was still at Sunset High School when a prize at a university art competition introduced him to sculptor Heri Bartscht. A summer helping Bartscht cast bronze in North Oak Cliff grew into a two-year apprenticeship.',
    'By 1982, Linnea had built a room without a roof at Richland College, where she taught. In <em>A Place to Gather</em>, two benches face one another between parallel walls. Sitting down with someone completes the arrangement. Jim, two years into running his own shop, was finding that architects wanted him to help design the things they asked him to build.',
    'In 1988, the couple joined artist Brad Goldberg and a team of landscape architects to design <em>Mimi’s Garden</em> at the Dallas Arboretum. Of all the commissions Jim recalls in his account of his career, this is the one he singles out for the pleasure of designing something together.',
    'Four years later, a drawing of Linnea’s began to move. She credits Jim with encouraging her to try it. For <em>Harrow</em> at Lubben Plaza, they designed and built a mechanism that carries a steel cone around a bed of sand once a day. Linnea put seats nearby. Stay long enough and you can see the grooves change.',
    'Jim’s work found its way into the Meyerson Symphony Center and SMU’s Bridwell Library. AIA Dallas honored him with its Craftsman Award in 1991. Linnea’s public commissions took her as far as Phoenix and San Francisco. Her work entered the Dallas Museum of Art collection, and in 2004 the Dallas Center for Contemporary Art gave her its Legend Award.',
    'Even working separately, Linnea and Jim have both made sculptures that change in ways they can’t quite predict. For <em>Arbor</em> in 2001, Jim bent rods into a grid for vines to climb. He was interested in the moment a plant ventures off the path he made for it.',
    'In 2023, for <em>Of Moth and Rust</em> at the Nasher Sculpture Center, Linnea drew circles on four plates of steel and let the metal rust. She could choose the shape, but the colors would be a surprise. Behind the plates hung a white cotton curtain, stained along the hem. A familiar object from home had found its way into the gallery.'
  ]
};
const moreRecords={
  bridge:['1930','The first crossing','On July 24, officials drove across the new Commerce Street Viaduct. By afternoon a truck had bogged down in the dirt on the eastern approach. Traffic had to wait months for the bridge to reopen.','SMU’s aerial photographs show the scale of the work around the crossing. The levees, the new river course and the roads all had to fit together. The through route would carry customers past the Hardwick intersection.',[28,29,31],'area'],
  henry:['1936','When Hardwick was Henry','The street guide preserves an earlier name in parentheses, Henry. It puts Hardwick three streets west of North Beckley, stretching from Coombs Creek toward the Texas & Pacific Railway.','John Ratliff appears at 2302, John Anderson at 2306 and Louis Roulain at 2410. These are glimpses of the households on the street before the later mercantile listing. The directory supplies no date for the name change.',[10,11],'area'],
  foundry:['1939','The foundry and the church','Federal Pipe & Foundry Company appears at 2311 Hardwick. Three numbers away, the street guide names the Church of God in Christ and the Rev. Edw. Jones at 2314.','In 1936 the entry at 2314 had been simply Edw. Jones. The fuller listing three years later gives a sense of the community behind the names, even though it cannot tell us where or when the congregation first gathered.',[10,11,44],'area'],
  building:['1948','A date for the building','A property summary gives 1948 as the construction year for the building at 2412 and reports 2,048 square feet of floor area. Its legal description places the property in block 6812 of Coffman’s West Dallas.','This is a reported year from a secondary property database. An original building permit could establish a firmer date. The figure also gives a reason to look closely at the address of the market photographed six years earlier. The directory places that store on West Commerce.',[42,1,2],'direct'],
  warren:['1956','Warren’s Grocery','The grocery section gives an unusual address, 2410–24 Hardwick. The alphabetical listing repeats it and supplies the proprietor’s initials, R. H. Warren.','The range includes both 2412 and 2424, numbers associated with Carpenter in different years. It is the closest lead we have to a grocery at 2412 after 1955. There is no evidence here of a sale between the two men.',[16,17,18,2,4],'area'],
  neon:['1957','Ice cream and neon','Weldon D. Porter’s refrigeration business shared the 2334 listing with Joy Ice Cream. Farther up Hardwick, Parker Neon Sign Company and Animated Neon Specialties appear in the same short run of addresses.','Refrigerated counters and bright signs were features of roadside commerce. Here, close to the highway, two of the trades behind those storefronts had addresses of their own. The directories give no indication of who made the signs for Carpenter’s market.',[18,19,20,21],'area'],
  turnpike:['1957','A faster way to Fort Worth','In September 1957 the Texas Turnpike Authority dedicated the new toll road between Dallas and Fort Worth. By November 8 it had served a million patrons.','For drivers the new road offered another route. For the businesses along the old Cut-Off it meant losing some of the passing trade. The city’s corridor study describes the change across Fort Worth Avenue. No individual shop’s closing date can be read from it.',[31,32],'area'],
  warehouses:['1979','Two warehouses in one day','On June 8 the city recorded warehouses at 2333 and 2335 Hardwick. One entry names Big State Waterproofing, the other Bredow-Bruner.','In June 1981 a warehouse entry followed at 2334. The dates mark certificates of occupancy. The walls of those buildings may have gone up long before the paperwork.',[23],'area'],
  store:['1980','A small store at 2410','The city’s entry for July 23 names Patricia Hunsucker and classifies the use at 2410 Hardwick as a general merchandise or food store of 3,500 square feet or less.','That number is the upper limit of a city category, not a measurement of the shop. The certificate adds a retail use at the first number in Warren’s old range, twenty-four years after his grocery appeared there. It does not establish continuous operation.',[22,16,5],'area'],
  press:['1985','PDQ Press at 2335','An occupancy record dated March 13 puts PDQ Press at 2335, the same number assigned to a warehouse in 1979. The business is still listed there in the December 1993 Yellow Pages.','A customer could find a printer and a metalworker within one block of each other.',[23,24,25,7],'area'],
  gather:['1982','A Place to Gather','Linnea Glatt set her first permanent outdoor work apart from the busiest paths at Richland College. Two grassy banks close off the ends of an open-air room. Each of its two walls rises eight feet.','A visitor sitting on one bench sees the other bench across the way. The openings in the walls frame what is happening outside. The Dallas Museum of Art’s Kimbrough Fund helped Linnea build the work on the campus where she taught from 1974 to 1984.',[40,46],'work'],
  mimi:['1988','Mimi’s Garden','At the Dallas Arboretum, Linnea Glatt and James Cinquemani joined Brad Goldberg as the three artists on the design team for Mimi’s Garden. They worked with landscape architects Boyd, Heidrick, Armstrong, Berger.','The garden appears twice in the couple’s own accounts. Linnea lists it among her permanent installations. Jim describes what the commission meant to him, calling it “pure design collaboration.”',[38,46,50],'work'],
  harrow:['1992','Harrow','The name of Linnea Glatt’s sculpture comes from a farm implement that breaks up soil. In downtown Dallas, raised bands on a steel cone draw rings in sand. The track measures thirty feet across.','Linnea and James Cinquemani worked out how to move the cone with a motor rated at just one-fortieth of a horsepower. By the time of its 2019 restoration, the conservancy estimated that the sculpture had traveled more than 110 miles without leaving Lubben Plaza.',[48,49,40,41],'work'],
  arbor:['2001','Arbor','James Cinquemani gave climbing plants a place in the Texas Sculpture Garden in Frisco. Look at the photographs and follow one metal rod. Even before a plant takes hold, its twists and turns suggest a growing vine.','In his account of Arbor, Jim compares those first tendrils to the ways people learn from their families. As a vine grows, it begins to find a course of its own, usually within reach of the structure that supported it.',[39,51],'work'],
  rust:['2023','Of Moth and Rust','Linnea Glatt placed four steel squares on the floor of the Nasher Public gallery, aligned with the points of the compass. She used salt, vinegar, water, peroxide and even sweat to coax color out of the steel.','Rust stained the bottom of a cotton curtain as well. Follow the edge of that cloth and then look back at the circles. The same process that drew a sharp boundary on metal crept unevenly up the fabric. In the accompanying film, Linnea talks about letting go of control over the finished work.',[47,52,46],'work'],
  gallery:['2009','Paintings at 2335','D Magazine sent readers to 2335 Hardwick to see The Naturalists at Haley-Henman Gallery. Sunny Jacquet was one of four painters in the show.','The city’s district report records the gallery’s departure in 2012 and the opening of the Salon on Bishop in the former gallery space in 2013. A photograph in that report shows the storefront from the street.',[34,35],'area'],
  housing:['2015–16','New neighbors on Commerce','In 2015, 444 West Commerce gained 252 apartments and retail space. The following year Alta Yorktown added another 226 apartments at 660 Yorktown.','Those two projects brought 478 apartments to streets near the little shops and warehouses of Hardwick. The city’s project register records their completion and size, without telling us who moved in.',[36],'area'],
  beckley:['2024','Homes on North Beckley','The city’s district report lists Modera Trinity at 2350 North Beckley as complete in 2024, with 204 apartments and 3,925 square feet of retail space.','Compare that entry with the 2005 planning study. Planners used Hardwick as the western boundary of a roughly hundred-acre area that they described as industrial. They pictured new housing near Beckley nearly two decades before this entry appeared.',[33,37],'area']
};
Object.assign(entries,moreRecords);
function revise(key,title,lead,body,refs){
  const row=entries[key];
  row.splice(1,4,title,lead,body,refs);
}
revise('market','The market on the corner','In 1941 the directory lists Willis S. Carpenter as manager of the Motor In-Market at 300 West Commerce. Arthur Rothstein’s photograph the following year shows the shop from the road.','A later directory couples the market with a trailer camp and lists Carpenter at home at 2425 Hardwick. His work and his home were within the same small stretch of streets. The photograph gives us the setting for his later store at 2412.',[0,12,1,13,14]);
revise('mercantile','Carpenter Mercantile','The 1955 alphabetical listing ties Willis S. Carpenter to 2412 Hardwick Avenue. The classified section repeats the address under general merchandise.','An alphabetical listing answered the question “Who runs it?” A listing by trade answered “Where do I shop?” The two sections of the same volume agree on the street number. Neither records a transfer of title. The building’s reported 1948 date comes from a separate property summary.',[2,3,42,13]);
revise('gap','The missing years','The four numbers that matter are 2410, 2412, 2424 and the range 2410–24. Two of those numbers bookend a single grocery listing in 1956.','A plan showing entrances, or a run of dated street directories from the 1960s and 1970s, could help resolve the gap. The 1980 and 1982 city entries identify different uses at 2410. Only the 1983 business listing returns us to exactly 2412.',[16,17,19,22,5,6]);
revise('certificate','An industrial use at 2410','The city’s November 17 certificate lists J. B. Cinquemani and L. Glati under indoor industrial use. The street number is 2410.','This is the spelling in the published index. The later collaboration between James Cinquemani and Linnea Glatt is independently documented. Identifying the second person in this entry would require a clearer original record. The October 1983 listing gives the metals business its own address at 2412.',[5,22,6,40]);
revise('metals','A metals workshop','The October 1983 Yellow Pages puts James Cinquemani Metals Company at 2412 Hardwick. Jim’s own account dates the start of his independent practice to 1980. Those dates answer different questions.','One of his early metalworking jobs involved building armored limousines for a year. In 1975 he joined Dallas Metalsmiths, learning to work from designers’ specifications in brass, bronze, aluminum and steel. Later he would collaborate on the designs themselves.',[6,7,38,39,8,9]);
revise('craftsman','A craftsman’s name','The 1997 White Pages gives the business a more personal description, James Cinquemani Metals Craftsman. The same wording appears in the Yellow Pages in 2003 and 2007.','The change in wording suits the objects in his portfolio. Gates had to swing, light fixtures had to illuminate a room, and arbors had to support living plants. AIA Dallas recognized his work with a Craftsman Award in 1991, according to the Texas Sculpture Garden.',[8,45,9,39]);
// Each stop stays in the reading flow. Its source list opens separately.
const walks = [
  {id:'crossing',short:'The crossing',era:'1930–39',title:'A street once called Henry',refs:[28,29,10,11,44],copy:[
    'On the morning of July 24, 1930, Dallas County officials drove over the new Commerce Street Viaduct. By afternoon, a truck had sunk into the loose dirt at the eastern approach. The bridge closed again until the end of the year.',
    'For a sense of what the engineers were up against, look at Lloyd Long’s aerial photograph from December 1933. Bridges reach across a wide strip of floodplain. Dallas was moving the Trinity into a new channel and building levees on either side. The viaduct gave travelers a way across, even as the land beneath it was changing shape.',
    'On the west side of that crossing, the 1936 street guide gives Hardwick Avenue an older name in parentheses, Henry. Its directions begin at Coombs Creek, three streets west of North Beckley, and run north toward the Texas & Pacific Railway. Following those directions brings us past John Ratliff at 2302 and John Anderson at 2306, then to Louis Roulain at 2410.',
    'One door in particular rewards a second look. In 1936 the entry for 2314 reads simply “Jones Edw.” Three years later the directory lists the Church of God in Christ at 2314 and a title beside Jones’s name, Reverend. At 2311, just on the other side of the street, was Federal Pipe & Foundry. A church, a foundry and a row of family homes shared a short stretch of Hardwick.'
  ]},
  {id:'roadside',short:'West Commerce',era:'1941–55',title:'A meal, a tire and a place to sleep',refs:[0,1,14,15,30,31],copy:[
    'To retrace the last part of the drive toward downtown in 1942, start at 311 West Commerce. Jake’s Auto Parts No. 2 bought old cars. A few doors along, the Bull Calf Stand at 301 offered barbecue. Across the road at 300, the market sold groceries beside a trailer camp. A traveler could get quite a bit done without leaving sight of the intersection.',
    'Rothstein photographed the restaurant twice. In one frame the blank backs of two billboards almost swallow the little building. From the side, you can read the joke painted across its wall. A cartoon calf is on the run beneath a promise of calf fries. Near the hydrant, a child has stopped to look at the photographer.',
    'The road offered conveniences that many residents still lacked at home. A 1948 survey by the Council of Social Agencies found that fewer than six in a hundred West Dallas households had bathing facilities with running water. Residents pressed Dallas to bring the area into the city. The city’s later history describes crews laying water mains and sewers and improving streets after annexation. The survey covered West Dallas as a whole.',
    'By 1955, a walk along Commerce from Beckley toward Hardwick passed a tool and forge shop, a trailer rental business and a feed store. Closer to the intersection stood a muffler shop at 269 and the Hi-Way Sign Shop at 280. Think of the work behind the market photograph. Someone had to paint the signs, move the goods and keep the trucks running.'
  ]},
  {id:'shops',short:'The working block',era:'1956–81',title:'Ice cream, neon and the turnpike',refs:[18,19,20,21,31,32,23],copy:[
    'In the 1957 directory, the best pairing on Hardwick is at 2334. Weldon D. Porter’s refrigeration service appears there with Joy Ice Cream. The listing stops short of telling us whether the two shared a counter or a repair bill. It does tell us that someone looking for either one could use the same address.',
    'Parker Neon Sign Company was at 2345, and Animated Neon Specialties was at 2347. The street guide also records apartments, a construction concern, a warehouse for an electrical company and individual residents. Beyond West Commerce, signs of the highway trade pick up again with truck and trailer repair.',
    'That September the Dallas–Fort Worth Turnpike was dedicated. By November 8, the authority had already counted a million patrons. A motorist could now make the trip without passing the market corner. The city’s history of Fort Worth Avenue traces the decline of the old roadside trade to that shift in traffic.',
    'The records grow thin for the next two decades. When the city’s occupancy index picks up the story on June 8, 1979, it lists two warehouses on Hardwick on the same day. Big State Waterproofing was at 2333 and Bredow-Bruner at 2335. In 1981 the city recorded a warehouse at 2334, the old ice cream address.'
  ]},
  {id:'makers',short:'Metal, ink and sand',era:'1983–2007',title:'A street of workshops',refs:[6,7,24,25,43,26,27,8,9,46,40,48,49,39],copy:[
    'A short walk from Linnea Glatt and James Cinquemani’s place brings you to the former address of a print shop. In March 1985, PDQ Press appears at 2335 Hardwick, the address of a warehouse six years earlier. It was still in the Yellow Pages in 1993.',
    'Across the street at 2334, where Joy Ice Cream once shared an address with a refrigeration service, the 1994–95 White Pages list A & A Sheet Metal. A decade later, the firm was still taking calls there. At 2412, the name in the phone book changed from James Cinquemani Metals Company to James Cinquemani Metals Craftsman. That wording lasted at least through 2007.',
    'For a glimpse of what the directories leave out, look at Judith Segura’s 1992 photograph of Linnea and Jim installing <em>Harrow</em> across the river at Young and Market. The 1986–87 phone book lists Jim under metal fabrication. To find Linnea’s name alongside his, you could look at the credits for the garden they designed with Brad Goldberg at the Dallas Arboretum.',
    'The cone at Lubben Plaza moves so slowly that someone crossing the plaza on a lunch break might swear it stood still. When conservators worked on it in 2019, they estimated that it had already made some six thousand trips around its track.'
  ]},
  {id:'neighbors',short:'New neighbors',era:'2005–24',title:'A gallery on the warehouse block',refs:[33,34,35,36,37,0],copy:[
    'In 2005, Dallas planners drew a line down Hardwick. They used the street as the western edge of an area they called West Commerce Riverside, about a hundred acres between the railroad, the levees and Interstate 30. Their description of the existing district was industrial. Their drawings imagined shops, entertainment and new housing near Beckley.',
    'One change was small enough to fit inside a familiar doorway. In 2009, <em>D Magazine</em> directed readers to 2335 Hardwick for <em>The Naturalists</em>, a show of four painters at Haley-Henman Gallery. Twenty-four years after the city listed PDQ Press there, people were coming to that address to look at paintings. In 2013 a salon opened in the old gallery space.',
    'The next changes came by the hundreds. The city recorded 252 apartments at 444 West Commerce in 2015 and 226 at 660 Yorktown in 2016. At 2350 North Beckley, the 2024 entry for Modera Trinity adds 204 apartments and nearly 4,000 square feet of retail space.',
    'Go back to Rothstein’s photograph and look beyond the market roof. Power lines cross the open sky. The hard part of recognizing this corner today is deciding which numbers to trust. On a return visit in 2025, Peter Orozco identified the market’s old 300 West Commerce site as 266 West Commerce. It is a useful warning for anyone trying to match a door in an old directory to a doorway today.'
  ]}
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
    story.artists.map((para,i)=>(i===5?'<h3>Drawing in sand</h3>':i===7?'<h3>Steel, vines and rust</h3>':'')+'<p>'+para+'</p>'+(i===6?photo:'')).join('')+
    '<div class="works"><h3>Selected works</h3>'+works+'</div><button class="notes" data-open="artists">'+icon('stack')+'Sources for Linnea and Jim</button></article>';
}
const recordKeys=['bridge','henry','foundry','market','building','mercantile','warren','grocery','neon','turnpike','warehouses','store','gather','certificate','metals','press','fabrication','mimi','harrow','craftsman','arbor','last','gallery','housing','rust','beckley'];
$('#chapters').innerHTML=chapterKeys.map(key=>{
  if(key==='artists')return artistsChapter();
  const [year,title,intro]=entries[key];
  return '<article><div class="label">'+year+'</div><h2>'+title+'</h2>'+story[key].map(t=>'<p>'+t+'</p>').join('')+'<button class="more" data-open="'+key+'">'+(key==='gap'?'Examine the clues':'Read the record')+icon('plus')+'</button></article>';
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
    content='<p>The account of their shared home and work at 2412 comes from the contributor to this archive. The telephone directories document Jim’s business here. The artists and museums describe their work and where it was exhibited.</p>'+links(artistSources)+'<h3>On Hardwick Street</h3>'+links([6,7,8,45,9]);
  }else if(key==='sources'){
    tag='Archive';title='Sources & credits';
    content='<p>Each chapter links to its own sources. The city directories and phone books below come from the University of North Texas Libraries’ Portal to Texas History. Links open in a new tab.</p>'+
      '<h3>Photographs</h3><p>Arthur Rothstein photographed the route into Dallas in 1942. These four public-domain photographs come from the Library of Congress via Peter Orozco’s reconstruction of the drive. None has been identified as a photograph of 2412.</p>'+links([0])+
      '<h3>Hardwick and West Commerce</h3>'+links([10,11,12,1,13,14,44,2,3,15,16,17,18,20,4,19,21,42])+
      '<h3>Occupancy records</h3>'+links([23,22,5,24,43])+
      '<h3>Telephone directories</h3>'+links([6,7,25,26,8,45,27,9])+
      '<h3>Linnea Glatt & James Cinquemani</h3>'+links(artistSources)+
      '<h3>Neighborhood history</h3>'+links([28,29,30,31,32,33,34,35,36,37]);
  }else{
    const p=photos[frame];
    const [date,name,intro,body,ids,area,num]=key==='photo'?['1942',p.name,p.desc,'Arthur Rothstein photographed this scene on the drive into Dallas. It shows the setting for the history of 2412 Hardwick. The building at 2412 has yet to be identified in a period photograph.',frame===3?[0]:[0,1],'photo',frame]:entries[key];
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

