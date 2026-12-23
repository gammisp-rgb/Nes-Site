(()=>{
 const region=document.querySelector('#range'),pin=region.querySelector('.pin'),frame=region.querySelector('.slides'),
 slides=[...frame.children],options=[...region.querySelectorAll('.switches button')];
 let index=0,start,steps=[],header=0,raf;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let transitions=[];
 function show(next){
   if(next===index)return;
   const outgoing=slides[index],incoming=slides[next];
   const direction=next>index?1:-1;
   transitions.forEach(animation=>animation.cancel());
   transitions=[];
   slides.forEach((slide,i)=>{
     slide.classList.remove('departing-slide');
     slide.inert=i!==next;
     options[i].setAttribute('aria-pressed',String(i===next));
   });
   index=next;
   region.querySelector('.arrows span').textContent=(next+1)+' / '+slides.length;
   if(reduced.matches)return;
   const timing={duration:540,easing:'cubic-bezier(.65,0,.25,1)'};
   const position=n=>({transform:'translateX('+n*direction*100+'vw)'});
   outgoing.classList.add('departing-slide');
   const exit=outgoing.animate([position(0),position(-1)],timing);
   exit.onfinish=()=>outgoing.classList.remove('departing-slide');
   transitions=[exit,incoming.animate([position(1),position(0)],timing)];
 }
 slides.forEach(slide=>{
   const buttons=[...slide.querySelectorAll('.sizes button')];
   if(!buttons.length)return;
   const featured=slide.querySelector('.featured');
   const mark=slide.querySelector('.quality-mark');
   const markObserver=mark && new ResizeObserver(()=>{
     const pack=featured.querySelector('.pack:not(.departing)');
     mark.style.setProperty('--mark-top',pack.offsetTop+'px');
     mark.style.setProperty('--mark-gap',Math.max(26,pack.offsetWidth*.32+8)+'px');
   });
   function sizeFrom(button){
     featured.style.setProperty('--ratio',button.style.getPropertyValue('--ratio'));
   }
   sizeFrom(buttons.find(b=>b.getAttribute('aria-pressed')==='true'));
   markObserver?.observe(featured.querySelector('.pack'));
   buttons.forEach(button=>{
     button.onclick=()=>{
       if(button.getAttribute('aria-pressed')==='true')return;
       const pack=button.querySelector('.pack').cloneNode(true);
       pack.querySelector('img').alt=button.getAttribute('aria-label');
       const {volume,gift}=button.dataset;
       const previous=featured.querySelector('.pack');
       const oldHeight=previous.offsetHeight;
       sizeFrom(button);
       featured.replaceChildren(pack);
       if(markObserver){
         markObserver.disconnect();
         markObserver.observe(pack);
       }
       mirror(pack);
       if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
         previous.style.height=oldHeight+'px';
         previous.classList.add('departing');
         previous.setAttribute('aria-hidden','true');
         featured.append(previous);
         setTimeout(()=>previous.remove(),200);
       }
       slide.querySelector('figcaption').textContent=button.dataset.caption || (document.documentElement.lang==='en'?volume.replace(',','.')+' L':volume+' л')+(gift==='true'?(document.documentElement.lang==='en'?' · Gift box':' · Подарочная упаковка'):'');
       buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
     };
   });
 });
 function update(){
   const offset=header-region.getBoundingClientRect().top;
   let current=0;
   while(current<steps.length-1 && offset>=steps[current+1].from)current++;
   show(current);
   const step=steps[current];
   slides[current].style.translate='0 '+(-Math.min(step.extra,Math.max(0,offset-step.from-step.hold)))+'px';
 }
 function layout(){
   header=document.querySelector('.header').offsetHeight;
   let distance=0;
   steps=slides.map((slide,i)=>{
     const extra=Math.max(0,slide.offsetHeight-frame.clientHeight);
     const hold=extra?pin.offsetHeight*.22:pin.offsetHeight*.68;
     const from=distance;
     distance+=hold+extra+(extra?pin.offsetHeight*.22:0);
     return {from,extra,hold};
   });
   region.style.height=Math.ceil(distance+pin.offsetHeight)+'px';
   update();
 }
 const observer=new ResizeObserver(layout);
 [pin,frame,...slides].forEach(el=>observer.observe(el));
 layout();
 window.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(update)},{passive:true});
 function go(n){
   if(n===slides.length && region.dataset.next){
     const nextSection=document.getElementById(region.dataset.next);
     if(nextSection){
       nextSection.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
       return;
     }
   }
   const next=(n+slides.length)%slides.length;
   window.scrollTo({top:window.scrollY+region.getBoundingClientRect().top-header+steps[next].from+2,behavior:'instant'});
   update();
 }
 async function openLinkedSlide(){
   const hash=location.hash;
   if(!hash)return;
   const target=options.findIndex(b=>b.dataset.slide===hash.slice(1) ||
     (hash==='#organic' && b.hasAttribute('data-organic')));
   if(target===-1)return;
   await document.fonts.ready;
   if(location.hash!==hash)return;
   layout();
   go(target);
 }
 window.addEventListener('load',openLinkedSlide,{once:true});
 window.addEventListener('hashchange',openLinkedSlide);
 document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=e=>{
   e.preventDefault();go(+b.dataset.choice);
   if(b.tagName==='A')options[index].focus({preventScroll:true});
 });
 region.querySelectorAll('.arrows button').forEach((b,i)=>b.onclick=()=>go(index+(i?1:-1)));
 region.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){
     const list=e.target.closest('.sizes');
     if(list){
       e.preventDefault();
       const buttons=[...list.querySelectorAll('button')];
       const next=buttons[(buttons.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];
       next.focus({preventScroll:true});next.click();return;
     }
     e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));options[index].focus({preventScroll:true});
   }
 };
 region.onpointerdown=e=>{
   if(e.pointerType==='touch' && e.isPrimary)start={x:e.clientX,y:e.clientY};
 };
 region.onpointercancel=()=>start=undefined;
 region.onpointerup=e=>{
   if(!start)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y;start=undefined;
   if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy))go(index+(dx<0?1:-1));
 };
})();



(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=document.querySelector('.cover'),line=[...hero.querySelectorAll('.lineup a')];
 const range=document.querySelector('#range'),tabs=range.querySelector('.switches');
 if(!hero.hasAttribute('data-static-cover')){
   const introKey=hero.dataset.intro || 'stoli-intro';
   try{if(sessionStorage.getItem(introKey))hero.classList.add('repeat');sessionStorage.setItem(introKey,'1')}catch{}
   line.forEach((a,i)=>{
     const img=a.querySelector('img'),shine=document.createElement('i'),name=document.createElement('span');
     shine.className='shine';shine.style.setProperty('--mask','url("'+img.src+'")');
     name.className='caption';name.textContent=img.alt;name.setAttribute('aria-hidden','true');
     a.style.setProperty('--delay',i*75+'ms');a.append(shine,name);
   });
   installScene(hero,line,reduce);
 }
 const progress=document.createElement('i');progress.className='progress';progress.ariaHidden='true';
 range.querySelector('.arrows span').before(progress);
 function mark(){
   const b=tabs.querySelector('[aria-pressed=true]');
   tabs.style.setProperty('--bar','translate('+b.offsetLeft+'px,'+(b.offsetTop+b.offsetHeight-2)+'px) scaleX('+b.offsetWidth+')');

   progress.style.setProperty('--part',(+b.dataset.choice+1)/tabs.querySelectorAll('button').length);
 }
 new MutationObserver(mark).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 new ResizeObserver(mark).observe(tabs);document.fonts.ready.then(mark);mark();
})();



// Mirrors inherit the original image bounds and crop. They are decorative only.
function mirror(source){
 const copy=source.cloneNode(true);
 copy.setAttribute('aria-hidden','true');
 copy.classList.remove('pack');
 copy.classList.add('mirror');
 copy.removeAttribute('alt');
 source.after(copy);
}

function installScene(hero,line,reduce){
 const stage=hero.querySelector('.stage'),row=hero.querySelector('.lineup');
 const world=document.createElement('div');
 world.className='moscow';world.setAttribute('aria-hidden','true');
 world.innerHTML='<div class="city"><div class="sky"></div><div class="square"></div></div>';
 hero.prepend(world);
 const city=world.firstElementChild,sky=city.firstElementChild,stone=city.lastElementChild;
 const fit=()=>{
   // Use one 16:9 coordinate space for every layer, keeping the pavement in view.
   for(const a of line){
     const img=a.querySelector('img');
     if(img.naturalWidth)a.querySelector('.shine').style.height=Math.min(a.clientHeight,a.clientWidth*img.naturalHeight/img.naturalWidth)+'px';
   }
   const width=Math.max(hero.clientWidth*1.04,hero.clientHeight*16/9*1.04);
   world.style.width=width+'px';
   world.style.top=Math.min(-10,(hero.clientHeight-width*9/16)*.82)+'px';
 };
 new ResizeObserver(fit).observe(stage);addEventListener("load",fit);fit();
 const desktop=matchMedia('(hover:hover) and (pointer:fine) and (min-width:761px)');
 let x=0,y=0,frame;
 function place(){
   frame=0;
   const shift=(el,dx,dy)=>el.style.translate=(x*dx)+'px '+(y*dy)+'px';
   shift(city,6,3);shift(sky,-4,-2);shift(stone,5,2);row.style.translate=Math.round(x*14)+'px '+Math.round(y*5)+'px';
 }
 function move(x1,y1){x=x1;y=y1;if(!frame)frame=requestAnimationFrame(place)}
 hero.onpointermove=e=>{
   if(reduce.matches||!desktop.matches||e.pointerType!=='mouse')return;
   const box=hero.getBoundingClientRect();
   move(1-2*(e.clientX-box.left)/box.width,1-2*(e.clientY-box.top)/box.height);
 };
 const center=()=>move(0,0);
 hero.onpointerleave=center;
 reduce.addEventListener('change',center);desktop.addEventListener('change',center);
 const last=line.at(-1);
 async function light(){
   await Promise.all(line.map(a=>a.querySelector('img').decode().catch(()=>{})));
   fit();if(!reduce.matches)hero.classList.add('lit');
 }
 last.addEventListener('animationend',e=>{if(e.target===last&&e.animationName==='appear')light()});
 for(const a of line)mirror(a.querySelector('img'));
 document.querySelectorAll('.slides .featured .pack,.slides .sizes .pack').forEach(mirror);
}

(()=>{
 const gallery=document.querySelector('.bottle-history');
 if(!gallery || !gallery.querySelector('button'))return;
 const photos=[...gallery.querySelectorAll('.still img')];
 const counter=gallery.querySelector('figcaption span');
 const [previous,next]=gallery.querySelectorAll('button');
 let index=photos.length-1, touch;
 function step(direction){
   photos[index].setAttribute('aria-hidden','true');
   index=(index+direction+photos.length)%photos.length;
   photos[index].removeAttribute('aria-hidden');
   counter.textContent=(index+1)+' / '+photos.length;
 }
 previous.onclick=()=>step(-1);
 next.onclick=()=>step(1);
 gallery.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();
   step(event.key==='ArrowRight'?1:-1);
 });
 gallery.addEventListener('touchstart',event=>{
   touch=event.touches.length===1?event.touches[0]:null;
 },{passive:true});
 gallery.addEventListener('touchend',event=>{
   if(!touch)return;
   const end=event.changedTouches[0],dx=end.clientX-touch.clientX;
   if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-touch.clientY)*1.5))step(dx<0?1:-1);
   touch=null;
 },{passive:true});
})();
