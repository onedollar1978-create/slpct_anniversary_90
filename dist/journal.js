const $ = id => document.getElementById(id);
const make = (tag, text = '') => Object.assign(document.createElement(tag), {textContent: text});
const eras = [
  ['1927 — 1952','開拓曠野','1927 年，三位發起人在樹林車站前的舊市場設立佈道所。樹林教會的故事，就從這間市場裡的聚會處讀起。',41,'00334a315ecf351c.jpg','典藏影像｜酒廠野外主日學'],
  ['1953 — 1999','得地為業','從日式房舍到白色禮拜堂，會友們為聚會尋找更寬敞的地方。1966 年，新堂啟用。',47,'5bfeb5a7b56042e6.jpg','典藏影像｜1988 年'],
  ['2000 — 2010','聖靈充滿','2000 年，教會開始兩場禮拜，社區活動室也在年底完工，取名「橄欖園」。',15,'1bc0a95600844a01.png','典藏影像｜樹林教會'],
  ['2010 — 2017','外展宣教','北大禮拜堂設立，牧人與北大兩處社區關懷據點陸續展開服務。跟著編年史讀教會走進社區的足跡。',61,'277852960e7b3d75.jpg','典藏影像｜北大教會']
];
function showEra(i) {
  const [years,title,intro,index,image,caption] = eras[i];
  $('years').textContent=years; $('coverTitle').textContent=title; $('intro').textContent=intro;
  $('read').href=records[index].url; $('heroImg').src='archive/media/'+image;
  $('heroImg').alt=caption.split('｜')[1]; $('caption').textContent=caption;
  [...$('eras').children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
}
eras.forEach(([years,title],i)=>{
  const b=make('button'); b.append(make('span',years),title); b.onclick=()=>showEra(i); $('eras').append(b);
});
showEra(0);
for (const [i,img,category] of [[49,'5bfeb5a7b56042e6.jpg','建築記憶'],[46,'33c200498000f678.jpg','人物口述'],[100,'d3f1219b62357263.jpg','宣教足跡']]) {
  const item=records[i], a=make('a'), picture=make('img');
  a.href=item.url; picture.src='archive/media/'+img; picture.alt=''; picture.loading='lazy';
  a.append(picture,make('small',category),make('h3',item.title)); $('stories').append(a);
}
function fillSelect(id, field, title){
  $(id).add(new Option(title,''));
  for(const value of new Set(records.map(r=>r[field]))) $(id).add(new Option(value,value));
}
fillSelect('kind','type','全部類型'); fillSelect('state','status','全部狀態');
let page=1;
function render(){
  const q=$('query').value.trim().normalize('NFKC').toLowerCase();
  const filtered=records.filter(r=>(!$('kind').value||r.type===$('kind').value)&&(!$('state').value||r.status===$('state').value)&&(r.title+' '+decodeURI(r.source)).normalize('NFKC').toLowerCase().includes(q));
  const max=Math.max(1,Math.ceil(filtered.length/15));
  page=Math.min(max,page); $('total').textContent=filtered.length?'共 '+filtered.length+' 筆':'找不到符合的條目，請調整關鍵字或篩選條件。';
  $('results').replaceChildren();
  for(const item of filtered.slice((page-1)*15,page*15)){
    const a=make('a'); a.href=item.url; a.className='entry';
    const meta=make('span',item.status==='已保存公開頁面'?item.date:item.status);
    if(item.status!=='已保存公開頁面')meta.className='note';
    a.append(make('span',item.type),make('strong',item.title),meta); $('results').append(a);
  }
  $('pager').replaceChildren();
  if(max>1){
    const prev=make('button','上一頁'), next=make('button','下一頁');
    prev.disabled=page===1; next.disabled=page===max;
    const move=n=>{page+=n;render();$('total').scrollIntoView({block:'center'});$('results').querySelector('a')?.focus({preventScroll:true});};
    prev.onclick=()=>move(-1);next.onclick=()=>move(1);
    $('pager').append(prev,make('span',page+' / '+max),next);
  }
}
for(const id of ['kind','state','query'])$(id).addEventListener(id==='query'?'input':'change',()=>{page=1;render()});
let photoIndex=0;
function openPhoto(i){
  photoIndex=(i+photos.length)%photos.length;const photo=photos[photoIndex];
  $('large').src=photo.src;$('large').alt=photo.title;$('photoTitle').textContent=photo.title;
  $('photoLink').href=photo.url; $('photoLink').hidden=!photo.url;
  $('position').textContent=(photoIndex+1)+' / '+photos.length;
  if(!$('lightbox').open)$('lightbox').showModal();
}
photos.forEach((photo,i)=>{
  const b=make('button'),img=make('img');img.src=photo.src;img.loading='lazy'; img.alt='';b.append(img,photo.title);
  b.onclick=()=>openPhoto(i);$('gallery').append(b);
});
$('close').onclick=()=>$('lightbox').close();$('prev').onclick=()=>openPhoto(photoIndex-1);$('next').onclick=()=>openPhoto(photoIndex+1);
$('lightbox').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openPhoto(photoIndex-1);if(e.key==='ArrowRight')openPhoto(photoIndex+1)});
function route(){
  const view=['catalog','photos'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
  for(const id of ['home','catalog','photos'])$(id).hidden=view!==id;
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  window.scrollTo(0,0);
}
$('searchNav').onclick=()=>{location.hash='catalog';route();$('query').focus()};
window.addEventListener('hashchange',route);render();route();
