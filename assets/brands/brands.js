(() => {
  const repeat = (count, draw) => Array.from({length:count}, (_,i) => draw(i)).join('');
  const mirror = content => '<g>'+content+'</g><g transform="translate(400 0) scale(-1 1)">'+content+'</g>';
  const svg = (color, content) => '<svg viewBox="0 0 400 200" style="color:'+color+'" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">'+content+'</svg>';

  function moscow() {
    const tower = `<g class="spasskaya" transform="translate(40 0)" stroke-width="1.45">
      <path d="M0 3l2 5h6l-5 4 2 6-5-4-5 4 2-6-5-4h6Z"/>
      <path d="M-14 65 0 18l14 47M-10 65V83M10 65V83M-4 83V71l4-6 4 6v12
        M-20 83l5-23 5 23M10 83l5-23 5 23M-21 83h42l3 6h-48Z"/>
      <path d="M-21 89v50M21 89v50M-30 139h60l-4 9h-52ZM-26 148v49h52v-49
        M-10 197v-21q10-20 20 0v21M-21 154h42"/>
      <circle cy="114" r="18"/>
      <path d="M-7 109l7 5 9-9M0 96v3m0 30v3m-18-18h3m30 0h3"/>
      <path d="M-40 197h14m52 0h96M-40 170h5v-6l4 3 4-3v6h1
        M26 170h6${'v-6l4 3 4-3v6h7'.repeat(6)}v27"/>
    </g>`;
    const burst = (x,y,size,color) => `<g transform="translate(${x} ${y}) scale(${size})" stroke="${color}">
      <g class="salute">${repeat(22,i=>{
        const r = 30 + i * 7 % 13;
        return `<g transform="rotate(${i * 360 / 22})">
          <path stroke-width="1.65" d="M0 -${i%2 ? 10 : 16} Q1 -22 0 -${r}"/>
          <circle cy="-${r+5}" r="1.55" fill="${color}" stroke="none"/>
          <path stroke="#e9ae40" d="M4 -7l4 -12"/>
        </g>`;
      })}</g></g>`;
    return svg('#a92a27', tower + burst(112,42,.83,'#d72d34') +
      burst(245,34,.74,'#d58c1b') + burst(359,78,.72,'#d72d34') + burst(181,29,.54,'#bf2532'));
  }

  function village() {
    const boughs = [[52,43,32,14],[51,60,-36,23],[50,76,45,19],[49,94,-39,18],[49,112,32,12]];
    const branches = boughs.map(([x,y,w,h]) =>
      `<g transform="translate(${x} ${y}) scale(${w/40} ${h/20})">
        <path d="M0 0Q15-21 27-16T40 8M14-13Q25-9 24 11M29-15Q32-4 32 15"/>
        ${[24,32,40].map((a,j)=>repeat(4,i=>{
          const sign = i%2 ? 1 : -1;
          return `<path transform="translate(${a-(i===0?2:0)} ${i*5-7+(j===1?4:0)}) scale(${sign} 1)" d="M0 0Q6 1 5 7Q0 6 0 0Z"/>`;
        })).join('')}
      </g>`).join('');
    return svg('#234884',`
      <g class="birch">
        <path d="M41 184Q47 152 46 106T55 14Q49 102 53 140L56 184M53 32Q39 9 29 28M55 14Q63 7 71 15"/>
        <path stroke-width="2.1" d="M45 169h5m-1-12h5m-9-13h4m0-14h3m-6-10h3m-1-19h2m-3-15h2m-1-18h2"/>
        ${branches}
      </g>
      <g class="cottage" stroke-width="1.45">
        <path d="M82 153l29-29h46l26 29h-46l-26-24-26 26Z M111 124l30 29M88 153v31h90v-31M134 153v31M148 124v-10h8v10m-10-10h12"/>
        <path d="M101 179v-20h19v20Zm9.5-20v20M101 167h19M98 157l12-4 13 4M98 179h25"/>
        <circle cx="111" cy="143" r="3.5"/>
        ${repeat(2,i=>`<path transform="translate(${142+i*18} 160)" d="M0 0h11v16H0ZM0 7h11M5.5 0v16M-2-2h15M-2 17h15"/>`)}
        ${repeat(5,i=>`<path transform="translate(0 ${158+i*5})" d="M87 0h10m28 0h10"/>`)}
      </g>
      <path d="M7 187q28-6 59-2t63 0q68-3 120 3M26 184l-5-7m8 6 1-10m1 10 5-6m31 7-5-8m8 7 3-10m120 12 4-9m-3 9-5-5"/>
    `);
  }

  function forest() {
    const trees = [[21,178,.57],[51,179,1.05],[84,177,.63],[115,173,.38],
      [226,174,.46],[258,176,.65],[282,180,.92],[368,176,.77],[388,178,.49]];
    const pines = trees.map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path class="pine" stroke-width="1.6" d="M0 0v-21m0-94Q-4-95-15-84l9-2q-4 12-15 24l12-3q-6 15-17 23l14-3q-6 15-18 25l19-3-3 5 14-3 14 3-3-5 19 3Q18-30 12-45l14 3Q15-50 9-65l12 3Q10-74 6-86l9 2Q4-95 0-115Z"/>
    </g>`).join('');
    return svg('#805c30', `
      <g opacity=".68">${pines}<path d="M0 179q56-8 108 0m93-4q36-5 93 5m61-2h45"/></g>
      <g class="brown-bear" stroke-width="2" fill="white">
        <path d="M129 149l18 11 5 16q10 3 8 8h-20l-16-19m54-8 21-7 11 20q10 1 11 7l-19 4-20-17"/>
        <path d="M97 139q-8-7 2-8 7-20 27-20c23 0 33-4 45-9q16-6 32 9l8 3q2-9 10-6 5 2 3 9l10 5 6 9 13 5q2 6-7 13l-21 1-12 8-11 20q9 2 8 8h-24l-3-14 3-14q-22 8-48-2l-15 15-1 7q9 3 8 8h-25l-1-12 4-12q-13-10-11-23Z"/>
        <path fill="none" d="M214 120q-2-9 5-7m8 15 4 1m11 7 9 1-3 5-6-6m-7 8q6 2 11-1M206 117l-4 8 4-2-5 10m-15 25-2-12m-46 10 5-12m-38 42H80m50 0h44m36 0h37"/>
      </g>`);
  }

  function borsch() {
    return svg('#ac2739', `
      <g stroke-width="1.8">
        <ellipse cx="176" cy="180" rx="88" ry="10"/>
        <path fill="white" d="M102 142q13 28 40 36v4q34 7 68 0v-4q27-8 40-36"/>
        <ellipse fill="white" cx="176" cy="142" rx="74" ry="17"/>
        <ellipse fill="#fae2de" cx="176" cy="143" rx="62" ry="11.5"/>
        <path d="M122 161q54 16 108 0M142 178q34 6 68 0"/>
        <path fill="white" d="M199 142l63-42q9-4 7 5l-64 39Z"/>
        <path d="M133 143l11-3m-6 7 12 1m-6-12 8 2m39 10 10-2m10-2 9-2m-60 8 8-1"/>
        <path fill="white" d="M155 143q0-5 9-5 6-9 15-3 12-2 13 7-10 9-37 1Z"/>
        <path stroke="#527344" d="M176 140l-12-10m7 6-1-6m-1 5-8-1m15 6 9-11m-5 6 7-1m-7 1v-6"/>
      </g>
      ${repeat(3,i=>`<path class="steam" stroke-width="1.7" d="M${144+i*29} 119q7-6 0-13t1-14"/>`)}`);
  }

  function cocktailBar() {
    return svg('#503348', `<g stroke-width="1.85">
      <path d="M37 173h237v7H37ZM49 180v17m213-17v17M54 186h203"/>
      ${repeat(15,i=>`<path opacity=".5" d="M${58+i*14} 190v7"/>`)}
      <g class="cocktail">
        <path d="M63 119h39l-4 53H67ZM67 167h31M80 138l-9-33-13-5"/>
        <path stroke="#b65b20" d="M65 131q8-3 17 0t18 0m-28 8 9-2 2 9-9 2Zm16 6 8 3-3 8-8-3Z"/>
        <g stroke="#72823c"><circle cx="98" cy="116" r="11"/>
          <path d="M98 107v18m-8-13 16 8m-16 0 16-8"/></g>
      </g>
      <g class="cocktail">
        <path d="M123 119h66l-33 33ZM156 152v17l-15 3h30l-15-3"/>
        <path stroke="#b42958" d="M131 127h50m-28 14 29-34"/>
        <ellipse cx="153" cy="134" rx="6" ry="4" stroke="#718042" transform="rotate(-23 153 134)"/>
      </g>
      <g class="cocktail">
        <path d="M211 131h43l-4 41h-35ZM215 167h35"/>
        <path stroke="#b65b20" d="M213 143h39m-32 6 9-3 3 10-9 3Zm17 0 9 2-2 9-9-2Z"/>
        <path stroke="#44765e" d="M230 142q-2-26 13-34m-10 15q0-12-10-13 1 11 10 13Zm1-3q9-9 16-5-5 8-16 5Z"/>
        <circle cx="216" cy="131" r="5" stroke="#b42958"/>
      </g>
    </g>`);
  }

  function oakBarrel() {
    const leaf = (x,y,angle,size) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
      <path d="M0 0Q-16-3-13-10C-11-14-6-10-7-15C-10-20-21-19-17-28C-14-34-7-26-8-32C-9-36-16-38-12-43Q-9-46-5-42C-5-61 7-60 5-42Q12-47 14-41C16-35 7-35 8-30C9-26 16-33 18-26C20-19 8-18 7-14C7-10 15-15 14-8Q12-1 0 0Z"/>
      <path d="M0 5V-47M0-8l-7-2M0-14l11-9M0-19l-12-7M0-26l9-12M0-32l-7-7"/>
    </g>`;
    const acorn = (x,y,angle) => `<g transform="translate(${x} ${y}) rotate(${angle})" stroke-width="1.8">
      <path d="M-12 1Q-14 19 0 25Q14 19 12 1M-14 2Q-15-10 0-10T14 2Q0 6-14 2Z"/>
      <path d="M-9-4l4 4 5-6 5 6 4-4M-7 7q0 7 4 10"/>
    </g>`;
    return svg('#85512b',`
      <g class="cask" stroke-width="1.8">
        <ellipse cx="57" cy="79" rx="33" ry="10"/>
        <ellipse cx="57" cy="79" rx="27" ry="6.5"/>
        <path d="M24 79q-14 45 0 92 33 19 66 0 14-47 0-92M16 181h88"/>
        ${[[-26,-9],[-14,-5],[0,0],[14,5],[26,9]].map(([x,b])=>
          `<path stroke-width="1.15" d="M${57+x} ${89-x*x/160}q${b} 45 0 91"/>`).join('')}
        ${[95,120,152].map((y,i)=>{
          const x=i===1?17:20;
          return `<path fill="white" d="M${x} ${y}q${57-x} 17 ${114-2*x} 0v8q${x-57} 17 ${2*x-114} 0Z"/>`;
        }).join('')}
        <path d="M44 76h26M37 80h40M47 84h20"/>
      </g>
      <g transform="translate(9 0)"><g class="oak-sprig" stroke="#64703b" stroke-width="1.65">
        <path d="M296 172Q330 139 342 76l1-20M326 128l-15-33M333 111l21-9M340 79l-21-23M343 65l13-14M319 141q1 10 12 14m-5-26q17-2 23 3"/>
        ${leaf(311,96,-33,.9)}${leaf(319,56,-23,.84)}${leaf(356,51,29,.91)}${leaf(354,102,45,.92)}
        <g stroke="#85512b">${acorn(334,162,-18)}${acorn(357,139,-40)}</g>
      </g>`);
  }

  function fruit() {
    return svg('#bc344a', `<g stroke-width="2.1">
      <g class="produce">
        <path d="M56 59C17 36 7 87 36 113Q43 120 55 115C73 125 86 103 89 83Q92 45 56 59Z"/>
        <path d="M32 79Q32 66 44 65M55 60Q55 43 43 34"/>
        <path stroke="#578449" d="M56 49Q57 26 85 25Q80 49 56 49L74 33"/>
      </g>
      <g class="produce" stroke="#d67c15">
        <circle cx="62" cy="156" r="32"/><circle cx="62" cy="156" r="26"/>
        ${repeat(8,i=>`<path transform="translate(62 156) rotate(${i*45})" d="M0-5V-26M6-15l1-3"/>`)}
      </g>
      <g class="produce">
        <path stroke="#578449" d="M321 76Q332 61 345 29Q363 44 366 68M345 29Q320 15 305 31Q322 44 345 29L317 30"/>
        ${[[319,90],[366,82]].map(([x,y])=>`<g transform="translate(${x} ${y})">
          <path d="M0-14C-24-25-25 16 0 17C24 19 24-23 0-14ZM-11 0Q-11-8-6-8"/></g>`).join('')}
      </g>
      <g class="produce">
        <path d="M337 133C300 120 311 175 337 184C364 171 375 120 337 133Z"/>
        <path stroke="#578449" fill="white" d="M337 129L324 116L326 127L314 127L329 135L322 142L337 137L350 143L346 134L360 125L344 127L349 115Z"/>
        ${repeat(4,j=>repeat(4-j,i=>`<path d="M${322+5*j+i*10} ${148+j*8}v2"/>`))}
      </g>
    </g>`);
  }

  function herbs() {
    const sprig = (x,y,angle,size) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
      <g class="herb-stem">
        <path d="M0 0Q-6-54 0-105M0-105Q-12-114 0-133Q12-116 0-105V-122"/>
        ${repeat(4,i=>`<g transform="translate(${i===3?-1:-2.5} ${-17-i*22}) scale(${1-i*.11})">
          <path d="M0 0Q-26 0-30-28Q-4-25 0 0L-20-19M0-4Q26-5 29-34Q4-30 0-4L19-24"/>
        </g>`)}
      </g></g>`;
    return svg('#46764c', `<g stroke-width="2">
      ${sprig(92,181,-24,1.14)}${sprig(105,183,12,.61)}
      ${sprig(308,181,24,1.14)}${sprig(295,183,-12,.61)}
      <g stroke="#875534" stroke-width="2.3">
        <ellipse cx="200" cy="135" rx="51" ry="9"/>
        <path class="pestle" fill="white" d="M199 139L249 106C261 98 271 114 258 120L218 140Z"/>
        <path fill="white" d="M149 135Q149 153 176 170L171 182Q200 189 229 182L224 170Q251 153 251 135C251 147 149 147 149 135Z"/>
        <path d="M155 151Q200 161 245 151M176 170Q200 175 224 170M145 186H255"/>
      </g>
    </g>`);
  }

  function illustration(effect) {
    switch (effect) {
      case 'fruit': return fruit();
      case 'herbs': return herbs();
      case 'oak': return oakBarrel();
      case 'bar': return cocktailBar();
      case 'forest': return forest();
      case 'borsch': return borsch();
      case 'moscow': return moscow();
      case 'rural': return village();
      case 'skyline':
        return svg('#536f86', `<path class="skyline" pathLength="1" stroke-width="1.55"
          d="M0 196H4v-13h5v-6h5v6h6v4h7v-25h4v-20h4v-10h3l3-31 3 31h3v10h4v20h4v25h9v-7h4v-6h4v6h5v-51h4v-8h4v-8h16v6h4v32h4v29h-4v16h8q0-12 3-20-6-24 0-43l-3-11h23l-3 11q6 19 0 43l3 20h6V88q16 4 18 14l7 78h5v-30h3v-40l8-5 9 5v21l5 3v16l5 2v38l6 3v-19h6v-11q-5-4 2-9l2-4 2 4q6 5 2 9v4h4v-10q-8-6 6-16l3-6 3 6q14 10 6 16v10h4v-4q-5-4 2-9l2-4 2 4q6 5 2 9v11h6v18l12-30 3-56h-2v-5h2l2-37h-2V53h3V29h2v24h3v11h-2l2 37h2v5h-2l3 56 10 23h5v-4h5v4h5v-4h5v4h6v-24h4v-17l5-16 5 16v17h4v24h6v-4h5v4h5v-4h5v4h5v11H400"/>
          <path d="M41 101V88m-2-2a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z"/>
        `);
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
        return svg('#307449',mirror('<g class="stalk"><g transform="translate(40 102) rotate(-17)"><path d="M0 0Q3 35 -2 65Q-2 37 -17 22Q-4 30 0 50M0 52Q4 24 18 12Q8 25 0 52"/>'+kernels+'</g></g>'));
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
    const lift = {skyline:22, rural:27, forest:34, borsch:35, bar:35, herbs:36}[tile.dataset.effect];
    const raised = lift && {translate:'0 -'+lift+'%',scale:'.76'};
    if (reduced.matches) {
      if (lift) mark.animate([raised,raised],1100);
      tile.animate({backgroundColor:['#f5f2f6','#f5f2f6']},1100);
      if (art) art.animate({opacity:[.62,.62]},1100);
      return;
    }
    const animate = (el,frames,duration,offset=0,easing='ease-in-out',fill='backwards') =>
      el.animate(frames,{duration,delay:offset,easing,fill});
    const each = (selector,fn) => art.querySelectorAll(selector).forEach(fn);
    if (lift) {
      const rest = {translate:'0 0',scale:'1'};
      animate(mark,[rest,{...raised,offset:.16},{...raised,offset:.85},rest],3000,0,'linear');
    } else {
      animate(mark,[{transform:'scale(1)'},{transform:'scale(1.065)',offset:.42},{transform:'scale(1)'}],art?2250:1500);
    }
    animate(tile.querySelector('.brand-shine'),[
      {transform:'translateX(-84%)',opacity:0},{opacity:1,offset:.21},
      {opacity:1,offset:.75},{transform:'translateX(84%)',opacity:0}
    ],1380,0,'linear');
    if (!art) return;
    animate(art,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.72},{opacity:0}],3000);
    switch(tile.dataset.effect) {
      case 'fruit':
        each('.produce',(el,i)=>{
          el.style.transformBox='fill-box';
          el.style.transformOrigin='center';
          animate(el,[{opacity:0,transform:'scale(.55) rotate(-12deg)'},
            {opacity:1,transform:'scale(1.05) rotate(3deg)',offset:.7},
            {transform:'scale(1)'}],680,80+i*165,'ease-out');
        });
        break;
      case 'herbs':
        each('.herb-stem',(el,i)=>animate(el,[
          {transform:'scaleY(.5)',opacity:0},
          {transform:'rotate('+(i%2?4:-4)+'deg)',opacity:1,offset:.46},
          {transform:'rotate(0)'}
        ],1450,i*110));
        each('.pestle',el=>{
          el.style.transformOrigin='209px 140px';
          animate(el,[0,-6,5,-6,0].map(angle=>({transform:'rotate('+angle+'deg)'})),1800,390);
        });
        break;
      case 'oak':
        each('.cask',el=>animate(el,[
          {opacity:0,transform:'translateX(-22px)'},{opacity:1,transform:'translateX(0)'}
        ],680,60,'ease-out'));
        each('.oak-sprig',el=>{
          el.style.transformOrigin='296px 172px';
          animate(el,[{transform:'rotate(18deg)',opacity:0},{transform:'rotate(-3deg)',opacity:1,offset:.45},
            {transform:'rotate(2deg)',offset:.72},{transform:'rotate(0)'}],1900,160);
        });
        break;
      case 'bar':
        each('.cocktail',(el,i)=>animate(el,[
          {opacity:0,transform:'translateY(-13px)'},
          {opacity:1,transform:'translateY(0)',offset:.75},
          {transform:'translateY(-2px)',offset:.88},
          {transform:'translateY(0)'}
        ],540,220+i*245,'ease-out'));
        break;
      case 'forest':
        each('.pine',(el,i)=>animate(el,[
          {transform:'scaleY(.15)',opacity:0},{transform:'scaleY(1)',opacity:1}
        ],680,i*64,'ease-out'));
        each('.brown-bear',el=>animate(el,[
          {opacity:0,transform:'translateX(-16px)'},{opacity:1,transform:'translateX(0)'}
        ],830,250,'ease-out'));
        break;
      case 'borsch':
        each('.steam',(el,i)=>animate(el,[
          {opacity:0,transform:'translateY(6px)'},{opacity:1,offset:.35},
          {opacity:0,transform:'translate(4px,-5px)'}
        ],1850,260+i*240,'ease-in-out','both'));
        break;
      case 'rural':
        each('.birch,.cottage',(el,i)=>animate(el,[
          {opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}
        ],740,150+i*215,'ease-out'));
        break;
      case 'skyline':
        each('.skyline',el=>animate(el,[
          {strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}
        ],1470,0,'ease-in-out'));
        break;
      case 'moscow':
        each('.spasskaya', el=>animate(el,[
          {transform:'translate(40px,70px)',opacity:0},
          {transform:'translate(40px,0)',opacity:1}
        ],650,0,'ease-out'));
        each('.salute',(el,i)=>{
          animate(el,[
            {transform:'scale(.03)',opacity:0},
            {transform:'scale(.28)',opacity:1,offset:.12},
            {transform:'scale(.83)',opacity:1,offset:.42},
            {transform:'translateY(4px) scale(1)',opacity:.78,offset:.68},
            {transform:'translateY(15px) scale(1.09)',opacity:0}
          ],1160,280+i*375,'linear','both');
        });
        break;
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
      if (['moscow','skyline','rural','forest','borsch','bar','oak','fruit','herbs'].includes(tile.dataset.effect) && matchMedia('(hover: none)').matches) {
        const observer = new IntersectionObserver(entries=>{
          if (entries.some(entry=>entry.intersectionRatio >= .65)) {
            play(tile);
            observer.disconnect();
          }
        }, {threshold:.65});
        observer.observe(tile);
      }
    }
    tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play(tile)});
    tile.addEventListener('focus',()=>{if(tile.matches(':focus-visible'))play(tile)});
    tile.addEventListener('click',()=>play(tile));
  });
})();
