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
  last:['2007','Twenty-four years in print','The January 2007 Yellow Pages again listed James Cinquemani Metals Craftsman at 2412 Hardwick.','The entries in this archive span 24 calendar years, from 1983 to 2007. The last date here marks the latest directory in this selection. It does not give a closing date.',[6,8,9],'direct']
};
const chapterKeys=['market','mercantile','gap','metals'];
const recordKeys=['market','mercantile','grocery','certificate','metals','fabrication','craftsman','last'];
$('#chapters').innerHTML=chapterKeys.map(key=>{
  const [year,title,intro]=entries[key];
  return '<article><div class="label">'+year+'</div><h2>'+title+'</h2><p>'+intro+'</p><button class="more" data-open="'+key+'">'+(key==='gap'?'Examine the clues':'Read the record')+icon('plus')+'</button></article>';
}).join('');
$('#rows').innerHTML=recordKeys.map(key=>{
  const [year,title,,,,area]=entries[key];
  return '<button class="row" data-open="'+key+'" data-area="'+area+'"><b>'+year+'</b><span class="name">'+title+'</span><small>'+(area==='direct'?'2412 Hardwick':'Nearby')+'</small><span class="round">'+icon('plus')+'</span></button>';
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
  if(key==='sources'){
    tag='Archive';title='Sources & credits';
    content='<p>The Dallas directories and telephone books are available through the University of North Texas Libraries’ Portal to Texas History. Each link opens the relevant record in a new tab.</p>'+links(sources.map((_,i)=>i))+'<h3>About the photographs</h3><p>Arthur Rothstein photographed the route into Dallas in 1942. The four public-domain images come from the Library of Congress via Peter Orozco’s reconstruction of the drive. They show the neighborhood and the approach to Dallas. None is identified as 2412 Hardwick.</p>';
  }else{
    const p=photos[frame];
    const [date,name,intro,body,ids,area,num]=key==='photo'?['1942',p.name,p.desc,'Arthur Rothstein photographed this scene on the drive into Dallas. It shows the setting for the history of 2412 Hardwick. The building at 2412 has yet to be identified in a period photograph.',frame===3?[0]:[0,1],'photo',frame]:entries[key];
    tag=date+' · '+({area:'Nearby',photo:'Photograph',direct:'2412 Hardwick'})[area];
    title=name;
    content=(num===undefined?'':'<button class="zoom" data-zoom="'+num+'" aria-label="Enlarge '+photos[num].name+'"><img src="'+photos[num].file+'.jpg" alt="'+photos[num].desc+'">'+icon('expand')+'</button>')+'<p>'+intro+'</p><p>'+body+'</p><h3>Original sources</h3>'+links(ids);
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
}
function refresh(){
  document.body.classList.toggle('motion',!reduce.matches);
  positionSpots();paint();
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(paint)}},{passive:true});
addEventListener('resize',refresh);
reduce.addEventListener('change',refresh);
show(0);refresh();
