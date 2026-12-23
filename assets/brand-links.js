(()=>{
 const scene=document.querySelector('.hero'),wave=document.querySelector('.wave-world');
 const names=['Moskovskaya','Stolichnaya','Sibirskaya'];
 scene.querySelectorAll('.bottle').forEach((el,i)=>{
   const link=document.createElement('a');
   link.className='brand-route';link.setAttribute('aria-label',names[i]);
   const page=names[i].toLowerCase();
   link.href=page+'.html';
   link.dataset.hrefEn=page+'-en.html';
   el.append(link);
 });
 scene.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'&&!document.body.classList.contains('motion-paused'))wave.style.setProperty('--depth',8*(.5-e.clientX/innerWidth)+'px');
 });
 scene.addEventListener('pointerleave',()=>wave.style.removeProperty('--depth'));
})();
