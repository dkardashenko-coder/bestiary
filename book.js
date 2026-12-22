const $=s=>document.querySelector(s), page=$('article'), list=$('#list'), rail=$('#rail'), thumb=$('#thumb'), right=$('#right'), art=$('#art'), detail=$('#detail');
const mobile=matchMedia('(max-aspect-ratio:4/5)');
function size(){page.style.transform='scale('+($('main').getBoundingClientRect().width/page.offsetWidth)+')'}
onresize=size;size();
const labels=['Кодекс','Карта','Бестиарий','Алхимия','Гербарий'];
let selected=Math.max(0,animals.findIndex(x=>x[0]==="Kneazle")),zoom=false;
labels.forEach((name,n)=>{
 const b=document.createElement('button');
 b.textContent=name;b.disabled=true;
 if(n===2){b.setAttribute('aria-pressed','true');b.setAttribute('aria-current','page')}
 $('nav').append(b);
});
animals.forEach(([id,name,,,icon],j)=>{
 const b=document.createElement('button');b.className='row';
 const img=new Image(),label=document.createElement('span');
 img.alt='';img.src=icon||id+'.webp';label.textContent=name;b.append(img,label);
 b.onclick=()=>choose(j,true);list.append(b)
});
function choose(j,read=false){
 selected=j;zoom=false;if(read)page.classList.add('read');
 [...list.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===j));render();
}
function render(){
 const [id,name,en,desc,icon]=animals[selected];
 right.classList.toggle('large',zoom);
 $('h1').textContent=name;$('h1').style.fontSize=Math.min(62,820/name.length)+'px';
 $('i').textContent=en;$('p').textContent=desc.replace(/<br>/gi,'\n');
 art.className='';const picture=new Image();picture.alt=name;picture.src=motion[id]||icon||id+'.webp';art.replaceChildren(picture);
 detail.textContent=zoom?'‹ Назад':'Рассмотреть ближе ›';art.onclick=()=>{zoom=!zoom;render()};
 art.setAttribute('aria-label',detail.textContent);detail.onclick=art.onclick;
}
$('#back').onclick=()=>{page.classList.remove('read');sync()};
function sync(){if(!list.clientHeight)return;let max=list.scrollHeight-list.clientHeight,t=max?list.scrollTop/max:0;rail.hidden=!max;thumb.style.top=t*525+'px';rail.setAttribute('aria-valuenow',Math.round(t*100))}
list.onscroll=sync;
function drag(e){let r=rail.getBoundingClientRect();list.scrollTop=((e.clientY-r.top)*570/r.height-22.5)/525*(list.scrollHeight-list.clientHeight)}
rail.onpointerdown=e=>{rail.setPointerCapture(e.pointerId);drag(e)};
rail.onpointermove=e=>{if(rail.hasPointerCapture(e.pointerId))drag(e)};
rail.onkeydown=e=>{let v={Home:-list.scrollHeight,End:list.scrollHeight,ArrowDown:97,ArrowUp:-97,PageDown:485,PageUp:-485}[e.key];if(v){e.preventDefault();list.scrollTop+=v}};
document.onkeydown=e=>{if(e.key==='Escape'){if(zoom){zoom=false;render()}else page.classList.remove('read')}};
sync();choose(selected);
