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
   opener.onclick=()=>dialog.showModal();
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
       sizeFrom(button);
       featured.replaceChildren(pack);
       slide.querySelector('figcaption').textContent=volume+' л'+(gift==='true'?' · Подарочная упаковка':'');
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



