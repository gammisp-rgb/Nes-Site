(() => {
  const repeat = (count, draw) => Array.from({length:count}, (_,i) => draw(i)).join('');
  const mirror = content => '<g>'+content+'</g><g transform="translate(400 0) scale(-1 1)">'+content+'</g>';
  const svg = (color, content) => '<svg viewBox="0 0 400 200" style="color:'+color+'" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">'+content+'</svg>';

  function illustration(effect) {
    switch (effect) {
      case 'snow': {
        const crystal = repeat(6,i => '<path transform="rotate('+60*i+')" d="M0 0V-8M-2 -6L0 -4L2 -6"/>');
        return svg('#356fae', repeat(26,i =>
          '<g transform="translate('+(18+i*79%365)+' '+(9+i*57%185)+') scale('+(.5+i%5*.15)+')"><g class="flake">'+crystal+'</g></g>'));
      }
      case 'aurora': {
        const colors = '<defs><linearGradient id="polar-sky" x2="95%" y2="30%"><stop stop-color="#118cbb"/><stop offset=".46" stop-color="#28c79f"/><stop offset="1" stop-color="#8f74cd"/></linearGradient></defs>';
        return svg('#074f91', colors + repeat(2,j =>
          '<g class="curtain" stroke="url(#polar-sky)">'+repeat(42,i =>
            '<path opacity="'+(.045+.18*Math.sin(i/42*Math.PI))+'" d="M-50 '+(116+i)+'C96 '+(-65+i*3+j*130)+' 246 '+(215-i*2-j*155)+' 450 '+(24+i+j*104)+'"/>')+'</g>'));
      }
      case 'grain': {
        const kernels = repeat(6,i => '<g transform="translate(0 '+(-i*7)+') scale('+(1-i*.064)+')"><path d="M0 0Q-9 -4 -8 -12Q-1 -9 0 0M0 -3Q9 -7 8 -15Q1 -12 0 -3" fill="currentColor" fill-opacity=".26"/><path d="M-8 -12l-4 -9M8 -15l4 -8"/></g>');
        return svg('#307449',mirror('<g class="stalk"><g transform="translate(46 102) rotate(-17)"><path d="M0 0Q3 35 -2 65Q-2 37 -17 22Q-4 30 0 50M0 52Q4 24 18 12Q8 25 0 52"/>'+kernels+'</g></g>'));
      }
      case 'home':
        return svg('#a3442e',mirror('<g transform="translate(44 50)" stroke-width="1.9">'+repeat(3,i =>
          '<path class="stitch" pathLength="1" transform="translate(0 '+i*34+')" d="M0 17 20 0 40 17 20 34Z M10 17 20 9 30 17 20 25Z M-5 10 5 0M35 0 45 10 M-5 24 5 34 M35 34 45 24"/>')+'</g>'));
      case 'water':
        return svg('#178ac9',repeat(4,()=>'<ellipse class="ripple" cx="200" cy="145" rx="182" ry="40" stroke-width="1.6" vector-effect="non-scaling-stroke"/>'));
      case 'mountains':
        return svg('#ad792b',[
          'M6 140 74 79 92 87 129 61 141 66 191 16 226 53 239 47 268 81 294 64 313 78 332 75 394 140',
          'M133 72 163 58 172 64 191 39 205 50 211 44 235 62',
          'M7 155 52 128 65 116 93 131 112 127 169 156 188 149 224 167 272 143 302 151 343 113 393 154',
          'M26 166 75 147 133 169 162 163 214 183 261 166 289 174 347 145 381 167'
        ].map((d,i)=>'<path class="ridge" pathLength="1" opacity="'+(i<2?.92:.55)+'" d="'+d+'"/>').join(''));
      default: return '';
    }
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function play(tile) {
    // Restart the brand effects without interrupting the preview's CSS transitions.
    for (const animation of tile.getAnimations({subtree:true})) {
      if (animation.constructor === Animation) animation.cancel();
    }
    const mark = tile.querySelector('.brand-mark');
    const art = tile.querySelector('.brand-art');
    if (reduced.matches) {
      tile.animate({backgroundColor:['#f5f2f6','#f5f2f6']},1100);
      if (art) art.animate({opacity:[.62,.62]},1100);
      return;
    }
    const animate = (el,frames,duration,offset=0,easing='ease-in-out') =>
      el.animate(frames,{duration,delay:offset,easing,fill:'backwards'});
    const each = (selector,fn) => art.querySelectorAll(selector).forEach(fn);
    animate(mark,[{transform:'scale(1)'},{transform:'scale(1.065)',offset:.42},{transform:'scale(1)'}],art?2250:1500);
    animate(tile.querySelector('.brand-shine'),[
      {transform:'translateX(-84%)',opacity:0},{opacity:1,offset:.21},
      {opacity:1,offset:.75},{transform:'translateX(84%)',opacity:0}
    ],1380,0,'linear');
    if (!art) return;
    animate(art,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.72},{opacity:0}],3000);
    switch(tile.dataset.effect) {
      case 'snow':
        each('.flake',(el,i)=>{
          const drift = (i%2?1:-1)*(10+i%6*3);
          animate(el,[
            {transform:'translate(0,-48px) rotate(0deg)',opacity:0},
            {transform:'translate('+drift+'px,-15px) rotate(57deg)',opacity:.95},
            {transform:'translate('+(-drift)+'px,24px) rotate(123deg)',opacity:.8},
            {transform:'translate(0,66px) rotate(195deg)',opacity:0}
          ],2050+i%5*135,i%4*120,'linear');
        });
        break;
      case 'aurora':
        each('.curtain',(el,i)=>animate(el,[
          {transform:'translate(-12%,10%) skewY(-6deg)',opacity:i?.6:1},
          {transform:'translate(1%,-6%) skewY(4deg)',opacity:i?.8:1},
          {transform:'translate(10%,4%) skewY(-5deg)',opacity:i?.32:1}
        ],2800,i*140));
        break;
      case 'grain':
        each('.stalk',(el,i)=>animate(el,[
          {transform:'scaleY(.04) rotate(-6deg)'},{transform:'scaleY(1) rotate(-3deg)',offset:.33},
          {transform:'rotate(5deg)',offset:.51},{transform:'rotate(-4deg)',offset:.72},
          {transform:'rotate(2deg)'}
        ],2790,i*115));
        break;
      case 'home':
      case 'mountains':
        each('.ridge,.stitch',(el,i)=>animate(el,[
          {strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}
        ],tile.dataset.effect==='home'?980:1360,(i%3)*210));
        break;
      case 'water':
        each('.ripple',(el,i)=>animate(el,[
          {transform:'scale(.06)',opacity:0},{opacity:.9,offset:.22},
          {transform:'scale(1)',opacity:0}
        ],1770,i*345,'ease-out'));
        break;
    }
  }

  const tiles = document.querySelectorAll('.brand-tile');
  tiles.forEach(tile=>{
    if (tile.dataset.effect) {
      const art = document.createElement('span');
      art.className='brand-art';
      art.setAttribute('aria-hidden','true');
      art.innerHTML=illustration(tile.dataset.effect);
      tile.prepend(art);
    }
    tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play(tile)});
    tile.addEventListener('focus',()=>{if(tile.matches(':focus-visible'))play(tile)});
    tile.addEventListener('click',()=>play(tile));
  });
})();
