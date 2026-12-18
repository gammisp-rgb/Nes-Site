(()=>{
 const region=document.querySelector('#range'),pin=region.querySelector('.pin'),frame=region.querySelector('.slides'),
 slides=[...frame.children],options=[...region.querySelectorAll('.switches button')];
 let index=0,start,steps=[],header=0,raf;
 function show(next){
   if(next===index)return;
   slides.forEach((s,i)=>{
     s.classList.toggle('leaving',i===index);
     s.inert=i!==next;
     options[i].setAttribute('aria-pressed',String(i===next));
   });
   index=next; region.classList.toggle('light',next===1||next===3);
   region.querySelector('.arrows span').textContent=(next+1)+' / '+slides.length;
 }
 slides.forEach(slide=>{
   const buttons=[...slide.querySelectorAll('.sizes button')];
   const featured=slide.querySelector('.featured');
   function sizeFrom(button){
     featured.style.setProperty('--ratio',button.style.getPropertyValue('--ratio'));
   }
   sizeFrom(buttons.find(b=>b.getAttribute('aria-pressed')==='true'));
   const opener=slide.querySelector('.label-open');
   const dialog=document.getElementById(opener.getAttribute('aria-controls'));

   dialog.onclick=e=>{
     if(e.target!==dialog)return;
     const r=dialog.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
   };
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
       mirror(pack);
       if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
         previous.style.height=oldHeight+'px';
         previous.classList.add('departing');
         previous.setAttribute('aria-hidden','true');
         featured.append(previous);
         setTimeout(()=>previous.remove(),200);
       }
       slide.querySelector('figcaption').textContent=(document.documentElement.lang==='en'?volume.replace(',','.')+' L':volume+' л')+(gift==='true'?(document.documentElement.lang==='en'?' · Gift box':' · Подарочная упаковка'):'');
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
     const hold=extra?pin.offsetHeight*.22:pin.offsetHeight*.45;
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
   const next=(n+slides.length)%slides.length;
   window.scrollTo({top:window.scrollY+region.getBoundingClientRect().top-header+steps[next].from+2,behavior:'instant'});
   update();
 }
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
 region.onpointerdown=e=>{if(e.pointerType==='touch')start=e.clientX};
 region.onpointercancel=()=>start=undefined;
 region.onpointerup=e=>{
   const dx=e.clientX-start;start=undefined;
   if(Math.abs(dx)>50)go(index+(dx<0?1:-1));
 };
 slides.forEach(slide=>slide.addEventListener('transitionend',event=>{
   if(event.propertyName==='opacity' && slide.inert)slide.classList.remove('leaving')
 }));
})();



(()=>{
 const en=document.documentElement.lang==='en',reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=document.querySelector('.cover'),line=[...hero.querySelectorAll('.lineup a')],story=document.querySelector('#history'),still=story.querySelector('.still img'),range=document.querySelector('#range'),first=range.querySelector('article'),tabs=range.querySelector('.switches');
 const ghost=document.createElement('img');ghost.alt='';ghost.src=still.src;ghost.className='flight';ghost.hidden=true;document.body.append(ghost);
 try{if(sessionStorage.getItem('stoli-intro'))hero.classList.add('repeat');sessionStorage.setItem('stoli-intro','1')}catch{}
 line.forEach((a,i)=>{
   const img=a.querySelector('img'),shine=document.createElement('i'),name=document.createElement('span');
   shine.className='shine';shine.style.setProperty('--mask','url("'+img.src+'")');
   name.className='caption';name.textContent=img.alt;name.setAttribute('aria-hidden','true');
   a.style.setProperty('--delay',i*75+'ms');a.append(shine,name);
 });
 installScene(hero,line,reduce);
 const progress=document.createElement('i');progress.className='progress';progress.ariaHidden='true';
 range.querySelector('.arrows span').before(progress);
 function mark(){
   const b=tabs.querySelector('[aria-pressed=true]');
   tabs.style.setProperty('--bar','translate('+b.offsetLeft+'px,'+(b.offsetTop+b.offsetHeight-2)+'px) scaleX('+b.offsetWidth+')');
   range.dataset.kind=b.dataset.choice;
   progress.style.setProperty('--part',(+b.dataset.choice+1)/4);
 }
 new MutationObserver(mark).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 new ResizeObserver(mark).observe(tabs);document.fonts.ready.then(mark);mark();
 const clamp=n=>Math.min(1,Math.max(0,n)),smooth=n=>n*n*(3-2*n),mix=(a,b,t)=>a+(b-a)*t;
 let pending=false;
 function move(){
   pending=false;
   const desktop=innerWidth>900&&!reduce.matches&&innerHeight>570;
   const head=document.querySelector('.header').offsetHeight;
   const storyBox=story.getBoundingClientRect(),end=range.getBoundingClientRect().top-head;
   const stage=clamp((scrollY-10)/(hero.offsetHeight-10)),next=clamp(1-end/storyBox.height);
   const leaving=desktop&&stage>0&&stage<1,landing=desktop&&next>0&&end>0&&!first.inert;
   const visible=leaving||landing;
   ghost.hidden=!visible;
   hero.classList.toggle('in-flight',leaving);story.classList.toggle('in-flight',visible);first.classList.toggle('landing',landing);
   hero.style.opacity=desktop?1-smooth(clamp(stage*1.6)):'';
      const crossover=desktop&&next>0&&end>0;
   const reveal=crossover?smooth(clamp((next-.67)/.17)):1;


   tabs.style.opacity=reveal;
   first.querySelector('.details').style.opacity=reveal;
   first.querySelector('figcaption').style.opacity=reveal;
   story.lastElementChild.style.opacity=crossover?1-smooth(clamp((next-.32)/.17)):1;
   if(!visible)return;
   const anchor=still.getBoundingClientRect(),source=line[0].getBoundingClientRect(),target=first.querySelector('.featured .pack').getBoundingClientRect();
   const h=Math.min(source.height,source.width*650/148);
   const start={x:source.left+source.width/2,y:source.bottom+scrollY-h/2,h};
   const middle={x:anchor.left+anchor.width/2,y:anchor.top+anchor.height/2-storyBox.top+head,h:anchor.height};
   const dest={x:target.left+target.width/2,y:target.top+target.height/2-end,h:target.height};
   const a=leaving?start:middle,b=leaving?middle:dest,t=smooth(leaving?stage:clamp((next-.32)/.52));
   const height=mix(a.h,b.h,t),x=mix(a.x,b.x,t),y=mix(a.y,b.y,t);
   ghost.style.transform='translate3d('+(x-height*.114)+'px,'+(y-height/2)+'px,0) scale('+height/500+')';
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(move)}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduce.addEventListener('change',schedule);addEventListener('load',schedule);schedule();

 // Separate native dialog for each product. The label is always the photographed volume.
 document.querySelectorAll('#range article').forEach(slide=>{
   const featured=slide.querySelector('.featured'),trigger=slide.querySelector('.label-open'),dialog=document.getElementById(trigger.getAttribute('aria-controls'));
   const heading=dialog.querySelector('h2'),original=heading.textContent,back=dialog.lastElementChild;
   const view=document.createElement('div'),tools=document.createElement('div');
   view.className='viewport';tools.className='tools';
   dialog.append(view,tools);view.append(back);
   let zoom=1,x=0,y=0,mode=false;
   const points=new Map();
   function control(text,action,label){
     const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=action;
     if(label)el.setAttribute('aria-label',label);
     tools.append(el);return el;
   }
   const front=control(en?'Bottle':'Бутылка',()=>display(true)),rear=control(en?'Back label':'Контрэтикетка',()=>display(false));
   const minus=control('−',()=>scale(zoom/1.5),en?'Zoom out':'Уменьшить'),reset=control('100%',()=>scale(1),en?'Reset':'Сбросить масштаб'),plus=control('+',()=>scale(zoom*1.5),en?'Zoom in':'Увеличить');
   plus.className=minus.className='zoom';
   function paint(){
     const el=view.firstElementChild;
     const limit=(v,d)=>Math.min(d,Math.max(-d,v));
     x=limit(x,Math.max(0,(el.offsetWidth*zoom-view.clientWidth)/2));
     y=limit(y,Math.max(0,(el.offsetHeight*zoom-view.clientHeight)/2));
     el.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';
     view.style.cursor=zoom>1?'grab':'default';reset.textContent=Math.round(100*zoom)+'%';
     minus.disabled=zoom<=1;plus.disabled=zoom>=5;
   }
   function scale(v){zoom=Math.max(1,Math.min(5,v));paint()}
   function display(bottle){
     mode=bottle;points.clear();
     const el=mode?featured.querySelector('.pack').cloneNode(true):back;
     heading.textContent=mode?el.querySelector('img').alt:original;
     view.replaceChildren(el);
     front.setAttribute('aria-pressed',mode);rear.setAttribute('aria-pressed',!mode);
     const blank=el.classList.contains('blank');
     for(const button of [plus,minus,reset])button.hidden=blank;
     if(!dialog.open)dialog.showModal();
     x=y=0;scale(1);
   }
   featured.role='button';featured.tabIndex=0;featured.setAttribute('aria-haspopup','dialog');
   featured.setAttribute('aria-label',en?'Enlarge bottle':'Рассмотреть бутылку');
   featured.onclick=()=>display(true);trigger.onclick=()=>display(false);
   featured.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();display(true)}};
   function distance(){const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
   view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);points.set(e.pointerId,e)};
   view.onpointermove=e=>{
     const prior=points.get(e.pointerId);if(!prior||plus.hidden)return;
     const old=points.size===2?distance():0;points.set(e.pointerId,e);
     if(old)scale(zoom*distance()/old);
     else if(zoom>1){x+=e.x-prior.x;y+=e.y-prior.y;paint()}
   };
   view.onlostpointercapture=e=>points.delete(e.pointerId);
   view.ondblclick=()=>{if(!plus.hidden)scale(zoom>1?1:2.5)};
   dialog.onclose=()=>points.clear();
 });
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
 document.querySelectorAll('#history .still img,.slides .featured .pack,.slides .sizes .pack').forEach(mirror);
}

