// 신랑 지인을 위한 픽셀 인트로. 화면 전환은 완료 또는 건너뛰기 시 한 번만 실행합니다.
function playWeddingStory(done) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  const overlay = document.createElement('section');
  overlay.className = 'story-overlay';
  overlay.setAttribute('aria-label', '두 사람의 픽셀 러브 스토리');
  overlay.innerHTML = '<div class="story-header"><span>LOVE_PROTOCOL.EXE</span><button type="button">건너뛰기</button></div><div class="story-stage"><canvas width="320" height="400" aria-hidden="true"></canvas><div class="story-bottom"><p class="story-caption" aria-live="polite"></p><div class="story-progress"><i></i></div></div></div>';
  document.body.append(overlay);
  const canvas = overlay.querySelector('canvas'), ctx = canvas.getContext('2d');
  const caption = overlay.querySelector('.story-caption');
  let frame, finished = false, previousCaption = '';
  const duration = 45510;
  const finish = () => { if (finished) return; finished = true; cancelAnimationFrame(frame); done(); overlay.classList.add('story-exit'); setTimeout(() => overlay.remove(), 500); };
  overlay.querySelector('button').addEventListener('click', finish);
  function pixel(x,y,w,h,color) { ctx.fillStyle=color; ctx.fillRect(Math.round(x),Math.round(y),w,h); }
  function heart(x,y,size,color) {
    const shape=['0110110','1111111','1111111','0111110','0011100','0001000'];
    shape.forEach((row,yy)=>[...row].forEach((c,xx)=>{if(c==='1')pixel(x+xx*size,y+yy*size,size,size,color)}));
  }
  function person(x,y,kind,wedding,heartEyes=false) {
    const skin='#ffd2ac', hair=kind==='man'?'#242833':'#493239';
    // 각 부위는 정수 배율 픽셀 블록으로 구성합니다.
    pixel(x+12,y,24,7,hair); pixel(x+8,y+7,32,9,hair);
    if(kind==='woman') { pixel(x+6,y+10,7,27,hair); pixel(x+35,y+10,7,27,hair); }
    pixel(x+13,y+9,22,19,skin);
    if(heartEyes){
      for(const eyeX of [x+15,x+27]){pixel(eyeX,y+14,2,2,'#ff304b');pixel(eyeX+3,y+14,2,2,'#ff304b');pixel(eyeX,y+16,5,2,'#ff304b');pixel(eyeX+1,y+18,3,1,'#ff304b')}
    }else{pixel(x+16,y+15,3,3,'#20252c');pixel(x+29,y+15,3,3,'#20252c')}
    pixel(x+20,y+24,9,2,'#b76876');
    if(wedding && kind==='woman') {
      pixel(x+8,y+31,32,12,'#fffaf4'); pixel(x+4,y+43,40,17,'#fffaf4'); pixel(x,y+60,48,17,'#f0f1ed');
      pixel(x+18,y+31,12,5,'#f5c7d5'); pixel(x+7,y+2,3,28,'#eeeef5');pixel(x+37,y+2,3,28,'#eeeef5');
    } else {
      const outfit=kind==='man'?'#b4ffbb':'#dbb9e8';
      pixel(x+11,y+31,26,28,wedding?'#303943':outfit);pixel(x+5,y+34,6,21,skin);pixel(x+37,y+34,6,21,skin);
      pixel(x+12,y+59,9,17,'#626b73');pixel(x+27,y+59,9,17,'#626b73');
      if(wedding && kind==='man'){pixel(x+22,y+31,5,13,'#f8f7f0');pixel(x+20,y+35,9,4,'#d99ba6');}
    }
  }
  function hacker(x,y,t) {
    // 의자와 앉은 자세, 책상 위의 노트북을 픽셀 블록으로 표현합니다.
    pixel(x+2,y+40,7,48,'#5c7771');pixel(x+2,y+72,38,7,'#5c7771');
    pixel(x+9,y,24,7,'#242833');pixel(x+5,y+7,32,9,'#242833');
    pixel(x+10,y+10,22,19,'#ffd2ac');pixel(x+25,y+15,3,3,'#20252c');
    pixel(x+8,y+31,27,29,'#a4e7b0');pixel(x+29,y+38,23,6,'#ffd2ac');
    pixel(x+18,y+59,28,8,'#616c73');pixel(x+39,y+65,8,20,'#616c73');
    pixel(x+40,y+79,18,6,'#303a3e');
    pixel(x+42,y+51,60,7,'#8eab99');pixel(x+50,y+58,6,37,'#648275');pixel(x+91,y+58,6,37,'#648275');
    pixel(x+59,y+27,31,23,'#718f86');pixel(x+62,y+30,25,17,'#183d2c');
    pixel(x+65,y+34,12+(Math.floor(t/300)%3)*3,2,'#aaffbb');pixel(x+65,y+39,15,2,'#69d98b');
    pixel(x+55,y+50,39,3,'#bad8c1');
  }
  function classroom(t) {
    // 오른쪽 교실의 칠판, 학생과 책상은 신랑의 해커 공간과 나란히 보입니다.
    pixel(170,145,143,110,'#384c57');
    pixel(178,151,127,62,'#8b674c');pixel(181,154,121,56,'#624431');
    ctx.fillStyle='#d8ebd9';ctx.font='8px monospace';ctx.fillText('1 + 1 = LOVE',187,171);
    ctx.fillText('A B C',187,187);
    const chalk=Math.min(24,Math.max(0,Math.floor((t%2600)/100)));
    pixel(225,195,chalk,2,'#d8ebd9');
    // 학생 두 명이 선생님을 바라보고 앉아 있습니다.
    for (const x of [181,211]) {
      pixel(x,258,14,7,'#4a3031');pixel(x+2,265,10,9,'#f2bf9e');
      pixel(x,274,14,16,x===181?'#d3b4dd':'#9bc9df');
      pixel(x-4,287,23,4,'#b9a296');pixel(x-2,291,3,15,'#897b75');pixel(x+15,291,3,15,'#897b75');
    }
  }
  function render(now) {
    if (render.start === undefined) render.start=now;
    const elapsed=now-render.start, t=elapsed/3;
    const transition=Math.max(0,Math.min(1,(t-8000)/1500));
    const smooth=transition*transition*(3-2*transition);
    ctx.fillStyle='#08140f';ctx.fillRect(0,0,320,400);
    if (transition<1) {
      ctx.save();ctx.globalAlpha=1-smooth;
      ctx.strokeStyle='#183b28';ctx.lineWidth=1;
      for(let x=0;x<320;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,400);ctx.stroke()}
      for(let y=0;y<400;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(320,y);ctx.stroke()}
      pixel(0,310,320,90,'#102419');pixel(0,310,320,3,'#80d88c');
      classroom(t);
      ctx.fillStyle='#5ba56d';ctx.font='9px monospace';ctx.fillText('CONNECTING TWO HEARTS_',18,30);
      const pulse=Math.floor((t/180)%5);
      if(t>1800 && t<5500) { for(let i=0;i<5;i++) pixel(118+i*17,210,7,4,i<=pulse?'#a9ffb8':'#285335'); }
      if(t>4300 && t<7200){
        ctx.save();ctx.globalAlpha=Math.min(1,(t-4300)/350,(7200-t)/350);
        const flash=Math.floor(t/220)%2===0;
        pixel(165,74,145,63,flash?'#cf1029':'#710a19');
        pixel(169,78,137,55,'#24070d');
        ctx.fillStyle=flash?'#ff3b50':'#ff9a9f';ctx.font='bold 23px monospace';ctx.textAlign='center';ctx.fillText('HACKED!',237,104);
        ctx.font='bold 8px monospace';ctx.fillText('! SECURITY ALERT !',237,122);ctx.textAlign='left';
        pixel(207,143,54,3,'#ff334e');
        ctx.restore();
      }
      if(t>5800){for(let i=0;i<5;i++){const yy=175-((t-5800)/35+i*19)%85;heart(243+i*11,yy,2,i%2?'#ff86ac':'#ffd1e1')}}
      hacker(26,218,t);
      ctx.restore();
    }
    if(transition>0) {
      ctx.save();ctx.globalAlpha=smooth;
      pixel(0,0,320,400,'#24343b');
      pixel(0,307,320,93,'#b6a7a7');pixel(0,303,320,4,'#e9dad6');
      pixel(48,85,224,8,'#f8eae2');pixel(48,85,8,220,'#f8eae2');pixel(264,85,8,220,'#f8eae2');
      pixel(64,99,192,4,'#b5d5c5');pixel(76,93,9,13,'#f5c6d2');pixel(232,93,9,13,'#f5c6d2');
      for(let i=0;i<7;i++){heart(38+i*39,56+Math.sin(t/600+i)*4,1,'#f5bed4')}
      ctx.fillStyle='#f9eeec';ctx.textAlign='center';ctx.font='10px monospace';ctx.fillText('TOGETHER FOREVER',160,45);ctx.textAlign='left';
      ctx.restore();
    }
    // 앉은 해커가 일어선 모습으로 바뀌고, 두 사람이 걷는 동작 없이 중앙으로 부드럽게 이동합니다.
    if(transition>0){ctx.save();ctx.globalAlpha=smooth;person(26+58*smooth,224,'man',true,t>=9500);ctx.restore()}
    ctx.save();ctx.globalAlpha=1-smooth;person(260-69*smooth,220+4*smooth,'woman',false,t>=4300);
    if(transition===0){pixel(260,251,6,19,'#dbb9e8');const armY=247+Math.floor((Math.sin(t/350)+1)*3);pixel(250,armY,14,5,'#ffd2ac');pixel(247,armY-2,4,3,'#f5fff0')}
    ctx.restore();
    if(transition>0){ctx.save();ctx.globalAlpha=smooth;person(260-69*smooth,220+4*smooth,'woman',true,true);heart(149,203,3,'#ff9fbc');ctx.restore()}
    if(t>=12650){
      // 마지막 인사 동안 꽃잎이 화면 위에서 천천히 흩날립니다.
      const drift=(t-12650)*.035;
      for(let i=0;i<24;i++){
        const y=(i*71+drift*(.55+(i%4)*.12))%380;
        const x=(i*53+Math.sin(t/600+i)*12+320)%320;
        pixel(x,y,3+(i%2),3,i%3===0?'#fff1ef':i%3===1?'#f5b6ca':'#f9d5dd');
        pixel(x+2,y+2,3,2,'#ffe6eb');
      }
    }
    const message=t<1800?'해커로 살아가는 신랑과 아이들을 가르치던 신부':t<4300?'어느날 신랑이 신부의 마음속에 침투합니다.':t<5800?'저런 ! 해킹에 성공했군요 ?!':t<9500?'신부가 사랑에 빠졌습니다.':t<12650?'결국 두사람은 부부가 되었습니다.':'축하해주시러 오실거죠?';
    if(message!==previousCaption){caption.textContent=message;previousCaption=message}
    overlay.querySelector('.story-progress i').style.width=Math.min(100,elapsed/duration*100)+'%';
    if(elapsed>=duration){finish();return} frame=requestAnimationFrame(render);
  }
  frame=requestAnimationFrame(render);
  overlay.querySelector('button').focus();
}
