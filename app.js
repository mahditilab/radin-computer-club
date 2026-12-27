const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]).replace(".","٫");

// Two-choice sorting game: <div class="sorter" data-items='[["word","a"|"b"],...]' data-a="..." data-b="...">
document.querySelectorAll(".sorter").forEach(el=>{
  const items=JSON.parse(el.dataset.items),A=el.dataset.a,B=el.dataset.b;
  el.innerHTML='<div class="big"></div><div class="row"><button data-k="a">'+A+'</button><button data-k="b">'+B+'</button></div><p class="msg-line" aria-live="polite"></p><p class="muted" style="text-align:center"></p>';
  const [item,,msg,sc]=el.children;let i=0,score=0,tries=0;
  const show=()=>{item.textContent=i<items.length?items[i][0]:"🎉 تمام شد!";sc.textContent="امتیاز: "+fa(score)+" از "+fa(tries)};
  el.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    if(i>=items.length)return;
    const [name,ans]=items[i],label=ans==="a"?A:B;tries++;
    if(b.dataset.k===ans){score++;msg.className="msg-line good";msg.textContent="✅ آفرین! «"+name+"»: "+label}
    else{msg.className="msg-line bad";msg.textContent="❌ نه دقیقاً. «"+name+"»: "+label}
    i++;show();
  });
  show();
});

// Mouse practice: click the star 10 times
document.querySelectorAll(".star-game").forEach(el=>{
  el.innerHTML='<div class="pad"><button class="star" aria-label="ستاره" style="left:calc(50% - 28px);top:100px">★</button></div><p class="msg-line" aria-live="polite">برای شروع روی ستاره کلیک کن!</p>';
  const pad=el.firstChild,s=pad.firstChild,msg=el.lastChild;let hits=0,start=0,best=null;
  s.onclick=()=>{
    if(hits===0)start=performance.now();
    if(++hits>=10){
      const t=+((performance.now()-start)/1000).toFixed(1);
      if(best===null||t<best)best=t;
      msg.textContent="🎉 ۱۰ ستاره در "+fa(t)+" ثانیه! بهترین رکورد: "+fa(best)+" ثانیه. برای بازی دوباره کلیک کن.";
      hits=0;return;
    }
    msg.textContent=fa(hits)+" از ۱۰";
    s.style.left=Math.random()*(pad.clientWidth-56)+"px";
    s.style.top=Math.random()*(pad.clientHeight-56)+"px";
  };
});

// Typing practice: <div class="typing" data-words='["cat",...]'>
document.querySelectorAll(".typing").forEach(el=>{
  const words=JSON.parse(el.dataset.words);
  el.innerHTML='<div class="big"></div><div class="row"><input id="typeIn" autocomplete="off" spellcheck="false" aria-label="اینجا تایپ کن"></div><p class="msg-line" aria-live="polite"></p>';
  const [w,,msg]=el.children,inp=el.querySelector("input");let i=0,start=0;
  const show=()=>{w.textContent=words[i];inp.value=""};
  inp.oninput=()=>{
    if(!start)start=performance.now();
    if(inp.value!==words[i])return;
    if(++i<words.length){msg.textContent="✅ "+fa(i)+" از "+fa(words.length);show();return}
    msg.textContent="🎉 همه را در "+fa(Math.round((performance.now()-start)/1000))+" ثانیه تایپ کردی! دوباره؟ یک کلمه تایپ کن.";
    i=0;start=0;show();
  };
  show();
});

// Mouse lab, session 2. Each experiment shows what one mouse action does.
const say=(el,t,ok)=>{const m=el.querySelector(":scope > .msg-line")||el.querySelector(".msg-line");m.textContent=t;m.className="msg-line"+(ok==="bad"?" bad":ok?" good":"")};

// 1. Click: each box turns green
document.querySelectorAll(".lab-click").forEach(el=>{
  el.innerHTML='<div class="tiles">'+'<button class="tile" aria-label="جعبه"></button>'.repeat(6)+'</div><p class="msg-line" aria-live="polite">روی هر جعبه یک بار کلیک کن.</p>';
  const tiles=[...el.querySelectorAll(".tile")];
  tiles.forEach(t=>t.onclick=()=>{
    t.classList.add("on");t.textContent="✓";
    const n=tiles.filter(x=>x.classList.contains("on")).length;
    n===tiles.length?say(el,"🎉 همه سبز شدند! کلیک یعنی «این را انتخاب کن».",1):say(el,fa(n)+" از "+fa(tiles.length));
  });
  el.append(Object.assign(document.createElement("button"),{textContent:"دوباره",onclick:()=>{tiles.forEach(t=>{t.classList.remove("on");t.textContent=""});say(el,"روی هر جعبه یک بار کلیک کن.")}}));
});

// 2. Double-click: one click only selects, two quick clicks open
document.querySelectorAll(".lab-dbl").forEach(el=>{
  el.innerHTML='<div class="row"><button class="tile big-tile" aria-label="هدیه">🎁</button></div><p class="msg-line" aria-live="polite">هدیه را باز کن! (دو بار سریع کلیک کن)</p>';
  const g=el.querySelector(".tile");
  const gifts=["🧸","🚀","⚽","🐶","🎮","🍦"];
  g.onclick=()=>{if(g.textContent==="🎁"){g.classList.add("sel");say(el,"یک کلیک فقط انتخابش کرد. حالا دو بار سریع بزن!")}};
  g.ondblclick=()=>{
    if(g.textContent!=="🎁"){g.textContent="🎁";g.classList.remove("on","sel");say(el,"دوباره بسته شد. یک بار دیگر بازش کن!");return}
    g.textContent=gifts[Math.floor(Math.random()*gifts.length)];g.classList.add("on");g.classList.remove("sel");
    say(el,"🎉 باز شد! دابل‌کلیک یعنی «باز کن». (برای بستن دوباره دابل‌کلیک کن)",1);
  };
});

// 3. Right-click: opens a hidden menu to change the colour
document.querySelectorAll(".lab-right").forEach(el=>{
  const colors=[["قرمز","#e5484d"],["آبی","#2563c9"],["زرد","#f2b705"],["بنفش","#8e4ec6"]];
  el.innerHTML='<div class="row" style="position:relative"><div class="tile big-tile" tabindex="0">🐱</div><div class="ctx" hidden>'+colors.map(c=>'<button data-c="'+c[1]+'">'+c[0]+'</button>').join("")+'</div></div><p class="msg-line" aria-live="polite">روی گربه راست‌کلیک کن. یک منوی مخفی باز می‌شود!</p>';
  const cat=el.querySelector(".tile"),menu=el.querySelector(".ctx");
  cat.onclick=()=>say(el,"این کلیک چپ بود. دکمه‌ی راست ماوس را بزن!");
  cat.oncontextmenu=e=>{e.preventDefault();const r=cat.parentElement.getBoundingClientRect();menu.style.left=(e.clientX-r.left)+"px";menu.style.top=(e.clientY-r.top)+"px";menu.hidden=false;say(el,"منوی مخفی باز شد! یک رنگ انتخاب کن.",1)};
  menu.querySelectorAll("button").forEach(b=>b.onclick=()=>{cat.style.background=b.dataset.c;menu.hidden=true;say(el,"🎉 رنگ عوض شد! راست‌کلیک یعنی «چه کارهایی می‌توانم بکنم؟»",1)});
  document.addEventListener("click",e=>{if(!el.contains(e.target))menu.hidden=true});
});

// 4. Drag and drop: put the fruits in the basket
document.querySelectorAll(".lab-drag").forEach(el=>{
  const fruits=["🍎","🍌","🍇","🍓","🍊"];
  el.innerHTML='<div class="row fruits">'+fruits.map(f=>'<span class="fruit" draggable="true">'+f+'</span>').join("")+'</div><div class="basket">🧺<div class="in"></div></div><p class="msg-line" aria-live="polite">میوه را بگیر (دکمه را نگه دار)، ببر روی سبد و رها کن.</p>';
  const basket=el.querySelector(".basket"),inside=basket.querySelector(".in");let dragged=null;
  el.querySelectorAll(".fruit").forEach(f=>{f.ondragstart=e=>{dragged=f;e.dataTransfer.setData("text/plain",f.textContent);f.classList.add("lift")};f.ondragend=()=>f.classList.remove("lift")});
  basket.ondragover=e=>{e.preventDefault();basket.classList.add("over")};
  basket.ondragleave=()=>basket.classList.remove("over");
  basket.ondrop=e=>{
    e.preventDefault();basket.classList.remove("over");if(!dragged)return;
    inside.append(dragged);dragged.draggable=false;dragged=null;
    const n=inside.children.length;
    n===fruits.length?say(el,"🎉 همه‌ی میوه‌ها در سبد! کشیدن و رها کردن یعنی «جابجا کن».",1):say(el,fa(n)+" از "+fa(fruits.length)+" میوه در سبد");
  };
});

// Copy the Bale message
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{
  const src=document.getElementById(b.dataset.copy),note=b.nextElementSibling;
  navigator.clipboard.writeText(src.textContent).then(()=>note.textContent="کپی شد.").catch(()=>{
    const r=document.createRange();r.selectNodeContents(src);const s=getSelection();s.removeAllRanges();s.addRange(r);
    note.textContent="انتخاب شد. Ctrl+C یا Cmd+C را بزنید.";
  });
});

// ================= Session labs =================
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Checklist of small missions; returns tick(id)
const checklist=(el,ul,tasks,doneMsg)=>{
  ul.innerHTML=tasks.map(t=>'<li data-t="'+t[0]+'">⬜ '+t[1]+'</li>').join("");
  return t=>{const li=ul.querySelector('[data-t="'+t+'"]');if(!li||li.classList.contains("ok"))return;
    li.classList.add("ok");li.textContent="✅"+li.textContent.slice(1);
    if(ul.querySelectorAll(".ok").length===tasks.length)say(el,doneMsg,1)};
};

// S1: click each part of the computer drawing
document.querySelectorAll(".lab-parts").forEach(el=>{
  const parts=[...el.querySelectorAll("[data-name]")],found=new Set();
  parts.forEach(p=>{
    const go=()=>{p.classList.add("hit");found.add(p);
      const all=found.size===parts.length;
      say(el,(all?"🎉 همه را پیدا کردی! ":"")+p.dataset.name+": "+p.dataset.role+" ("+fa(found.size)+" از "+fa(parts.length)+")",all)};
    p.onclick=go;p.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}};
  });
});

// S1: input -> processor -> memory -> output, step by step
document.querySelectorAll(".lab-ipo").forEach(el=>{
  const st=[["⌨️","ورودی"],["🧠","پردازنده"],["💾","حافظه"],["🖥️","خروجی"]];
  el.innerHTML='<div class="row"><input id="ipoIn" placeholder="اسمت را بنویس" aria-label="ورودی"><button>بفرست به کامپیوتر</button></div><div class="flow">'
    +st.map(s=>'<div class="step"><span class="emo">'+s[0]+'</span><b>'+s[1]+'</b><small></small></div>').join('<span class="arrow"><span class="ar">←</span></span>')
    +'</div><p class="msg-line" aria-live="polite">اسمت را بنویس و ببین داخل کامپیوتر چه اتفاقی می‌افتد.</p>';
  const inp=el.querySelector("input"),btn=el.querySelector("button"),steps=[...el.querySelectorAll(".step")],mem=[];
  btn.onclick=async()=>{
    const name=inp.value.trim();if(!name){say(el,"اول یک چیزی تایپ کن!","bad");return}
    btn.disabled=true;steps.forEach(s=>{s.classList.remove("on");s.querySelector("small").textContent=""});
    mem.push(name);
    const out=["«"+name+"» وارد شد","حرف‌ها را شمرد: "+fa([...name].length),"یادش ماند: "+mem.slice(-3).join("، "),"سلام "+name+"! 👋"];
    say(el,"کامپیوتر دارد کار می‌کند...");
    for(let i=0;i<4;i++){steps[i].classList.add("on");steps[i].querySelector("small").textContent=out[i];await sleep(800)}
    say(el,"🎉 می‌گیره، فکر می‌کنه، یادش می‌مونه، جواب میده! یک اسم دیگر امتحان کن.",1);btn.disabled=false;
  };
  inp.onkeydown=e=>{if(e.key==="Enter")btn.click()};
});

// S3: drag files into the right folder, double-click a folder to open it
document.querySelectorAll(".lab-files").forEach(el=>{
  const folders=[["نقاشی‌ها","png"],["آهنگ‌ها","mp3"],["قصه‌ها","txt"]];
  const files=[["🖼️","گربه.png"],["🎵","تولد.mp3"],["📝","ربات.txt"],["🖼️","خورشید.png"],["🎵","باران.mp3"],["📝","دایناسور.txt"]];
  el.innerHTML='<div class="desk"><div class="row">'+files.map(f=>'<span class="file" draggable="true" data-n="'+f[1]+'" data-ext="'+f[1].split(".")[1]+'"><span class="emo">'+f[0]+'</span>'+f[1]+'</span>').join("")
    +'</div><div class="row">'+folders.map(f=>'<div class="folder" tabindex="0" data-ext="'+f[1]+'"><span class="emo">📁</span><b>'+f[0]+'</b><small>خالی</small></div>').join("")
    +'</div></div><p class="msg-line" aria-live="polite">هر فایل را بکش و در پوشه‌ی درست رها کن. راهنما: به پسوند آخر اسم فایل نگاه کن.</p>';
  let dragged=null,done=0;
  el.querySelectorAll(".file").forEach(f=>f.ondragstart=e=>{dragged=f;e.dataTransfer.setData("text/plain",f.dataset.n)});
  el.querySelectorAll(".folder").forEach(d=>{
    const items=[],small=d.querySelector("small"),emo=d.querySelector(".emo");
    d.ondragover=e=>{e.preventDefault();d.classList.add("over")};
    d.ondragleave=()=>d.classList.remove("over");
    d.ondrop=e=>{e.preventDefault();d.classList.remove("over");if(!dragged)return;
      const f=dragged;dragged=null;
      if(f.dataset.ext!==d.dataset.ext){say(el,"🤔 «"+f.dataset.n+"» مال این پوشه نیست. پسوندش ‎."+f.dataset.ext+" است.","bad");return}
      items.push(f.dataset.n);f.remove();small.textContent=fa(items.length)+" فایل";
      ++done===files.length?say(el,"🎉 همه مرتب شد! حالا روی یک پوشه دابل‌کلیک کن تا باز شود.",1):say(el,"✅ درست! "+fa(done)+" از "+fa(files.length));
    };
    const open=()=>{const o=d.classList.toggle("open");emo.textContent=o?"📂":"📁";
      if(o)say(el,"📂 پوشه‌ی «"+d.querySelector("b").textContent+"» باز شد: "+(items.join("، ")||"خالی است"),1)};
    d.ondblclick=open;d.onkeydown=e=>{if(e.key==="Enter")open()};
  });
});

// S4: mini word processor with missions
document.querySelectorAll(".lab-editor").forEach(el=>{
  el.innerHTML='<div class="toolbar"><button data-cmd="bold"><b>B</b> پررنگ</button><button data-cmd="color">🎨 رنگ</button><button data-cmd="big">A+ بزرگ</button></div>'
    +'<div class="editor" id="ed" contenteditable="true" spellcheck="false">گربه‌ی من اسمش پیشی است. او شیر دوست دارد و روی مبل می‌خوابد.</div><ul class="checks"></ul><p class="msg-line" aria-live="polite">اول یک کلمه را با ماوس انتخاب کن (دکمه را نگه دار و بکش)، بعد یک دکمه را بزن.</p>';
  const ed=el.querySelector(".editor"),colors=["#e5484d","#2563c9","#1f9d55","#8e4ec6","#f76b15"];let ci=0;
  const tick=checklist(el,el.querySelector(".checks"),[["bold","یک کلمه را پررنگ کن"],["color","یک کلمه را رنگی کن"],["big","یک کلمه را بزرگ کن"],["copy","یک کلمه را کپی کن (Ctrl+C)"],["paste","جای دیگری پیست کن (Ctrl+V)"],["undo","یک کار را برگردان (Ctrl+Z)"]],"🎉 همه‌ی ماموریت‌ها انجام شد! تو یک نویسنده‌ی کامپیوتری هستی.");
  const hasSel=()=>{const s=getSelection();return s.rangeCount&&!s.isCollapsed&&ed.contains(s.anchorNode)};
  el.querySelectorAll("[data-cmd]").forEach(b=>{
    b.onmousedown=e=>e.preventDefault(); // keep the text selection
    b.onclick=()=>{
      if(!hasSel()){say(el,"اول یک کلمه را انتخاب کن: دکمه‌ی ماوس را نگه دار و روی کلمه بکش.","bad");return}
      const c=b.dataset.cmd;
      if(c==="bold")document.execCommand("bold");
      if(c==="color")document.execCommand("foreColor",false,colors[ci++%colors.length]);
      if(c==="big")document.execCommand("fontSize",false,"6");
      tick(c);say(el,"آفرین! ✨",1);
    };
  });
  ed.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.code==="KeyB")setTimeout(()=>tick("bold"))});
  ed.addEventListener("copy",()=>tick("copy"));
  ed.addEventListener("paste",()=>tick("paste"));
  ed.addEventListener("beforeinput",e=>{if(e.inputType==="historyUndo")tick("undo")});
});

// S5: pretend browser with tabs, address bar, back button and search
document.querySelectorAll(".lab-browser").forEach(el=>{
  const SITES={
    "":{t:"تب جدید",b:'<p>یک آدرس در نوار آدرس بنویس و «برو» را بزن:</p><p class="en">zoo.kids · space.kids · search.kids</p>'},
    "zoo.kids":{t:"باغ‌وحش 🦁",b:'<p>به باغ‌وحش خوش آمدی! کدام حیوان را می‌خواهی ببینی؟</p><p><a data-go="zoo.kids/penguin">🐧 پنگوئن</a> · <a data-go="zoo.kids/lion">🦁 شیر</a></p>'},
    "zoo.kids/penguin":{t:"پنگوئن 🐧",b:"<p>پنگوئن‌ها پرنده‌اند ولی پرواز نمی‌کنند. در آب خیلی سریع شنا می‌کنند!</p>"},
    "zoo.kids/lion":{t:"شیر 🦁",b:"<p>شیرها روزی تا ۲۰ ساعت می‌خوابند! 😴</p>"},
    "space.kids":{t:"فضا 🚀",b:'<p>زمین هر سال یک بار دور خورشید می‌چرخد. <a data-go="space.kids/moon">🌙 درباره‌ی ماه</a></p>'},
    "space.kids/moon":{t:"ماه 🌙",b:"<p>رد پای فضانوردها هنوز روی ماه هست، چون آنجا باد نمی‌آید.</p>"},
    "search.kids":{t:"جستجو 🔍",b:'<p class="row" style="justify-content:flex-start"><input class="q" id="q" placeholder="سؤالت را بنویس" aria-label="جستجو"><button class="qgo">جستجو</button></p><div class="res"></div>'}
  };
  el.innerHTML='<div class="browser"><div class="tabs"></div><div class="bar"><button class="back" title="برگشت" aria-label="برگشت">→</button><button class="reload" title="رفرش" aria-label="رفرش">⟳</button><input class="addr" id="addr" aria-label="نوار آدرس" spellcheck="false"><button class="go">برو</button></div><div class="page"></div></div><ul class="checks"></ul><p class="msg-line" aria-live="polite"></p>';
  const tick=checklist(el,el.querySelector(".checks"),[["type","یک آدرس تایپ کن و برو"],["link","روی یک لینک کلیک کن"],["back","دکمه‌ی برگشت → را بزن"],["tab","یک تب جدید باز کن (+)"],["search","در search.kids یک سؤال دقیق (حداقل ۳ کلمه) بپرس"]],"🎉 تو حالا مرورگر را بلدی!");
  const tabs=[{h:[""],i:0}];let cur=0;
  const page=el.querySelector(".page"),addr=el.querySelector(".addr");
  const norm=u=>u.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/$/,"");
  const render=()=>{
    const T=tabs[cur],url=T.h[T.i],S=SITES[url];
    el.querySelector(".tabs").innerHTML=tabs.map((t,i)=>{const u=t.h[t.i];return '<button data-tab="'+i+'"'+(i===cur?' class="cur"':'')+'>'+(SITES[u]?SITES[u].t:"پیدا نشد")+'</button>'}).join("")+'<button data-tab="new" aria-label="تب جدید">+</button>';
    addr.value=url;
    page.innerHTML=S?S.b:'<p>😕 سایت «<span class="en">'+url+'</span>» پیدا نشد. آدرس را درست تایپ کردی؟</p><p class="en">zoo.kids · space.kids · search.kids</p>';
    page.querySelectorAll("[data-go]").forEach(a=>a.onclick=()=>{go(a.dataset.go);tick("link")});
    const q=page.querySelector(".q");
    if(q){const run=()=>{const words=q.value.trim().split(/\s+/).filter(Boolean),res=page.querySelector(".res");
      if(words.length<3){res.innerHTML="<p>😵 ۱٬۲۰۰٬۰۰۰ نتیجه پیدا شد! خیلی زیاد است. دقیق‌تر بپرس (حداقل ۳ کلمه).</p>";return}
      const hit=[["پنگوئن","zoo.kids/penguin"],["شیر","zoo.kids/lion"],["ماه","space.kids/moon"]].find(h=>q.value.includes(h[0]));
      res.innerHTML="<p>🎯 فقط ۳ نتیجه‌ی دقیق پیدا شد!</p>"+(hit?'<p><a data-go="'+hit[1]+'">'+SITES[hit[1]].t+'</a></p>':"<p>کلمه‌های دقیق = جواب‌های بهتر.</p>");
      res.querySelectorAll("[data-go]").forEach(a=>a.onclick=()=>{go(a.dataset.go);tick("link")});tick("search")};
      el.querySelector(".qgo").onclick=run;q.onkeydown=e=>{if(e.key==="Enter")run()}}
    el.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{if(b.dataset.tab==="new"){tabs.push({h:[""],i:0});cur=tabs.length-1;tick("tab")}else cur=+b.dataset.tab;render()});
  };
  const go=u=>{const T=tabs[cur];T.h=T.h.slice(0,T.i+1);T.h.push(norm(u));T.i++;render()};
  const typed=()=>{if(!addr.value.trim())return;go(addr.value);tick("type");say(el,"")};
  el.querySelector(".go").onclick=typed;addr.onkeydown=e=>{if(e.key==="Enter")typed()};
  el.querySelector(".back").onclick=()=>{const T=tabs[cur];if(T.i>0){T.i--;render();tick("back")}else say(el,"صفحه‌ی قبلی وجود ندارد.","bad")};
  el.querySelector(".reload").onclick=()=>{page.style.opacity=.2;setTimeout(()=>{page.style.opacity=1},300)};
  render();
});

// S6: the "you won!" pop-up trap
document.querySelectorAll(".lab-popup").forEach(el=>{
  el.innerHTML='<div class="screen"><div class="game"><span class="emo">🏎️</span><b>بازی ماشین‌سواری</b><button class="start">شروع بازی</button></div><div class="pop" hidden><button class="x" aria-label="بستن">✕</button><div class="big">🎉 تبریک!</div><p>تو برنده‌ی یک گوشی جدید شدی!<br>فقط ۱۰ ثانیه وقت داری!</p><button class="win">همین الان کلیک کن و جایزه را بگیر!</button></div></div><p class="msg-line" aria-live="polite">بازی را شروع کن...</p>';
  const pop=el.querySelector(".pop"),start=el.querySelector(".start");
  start.onclick=async()=>{start.hidden=true;say(el,"🏎️ در حال بازی...");await sleep(1500);pop.hidden=false;say(el,"یک پنجره باز شد! چه کار می‌کنی؟")};
  el.querySelector(".win").onclick=()=>{pop.hidden=true;start.hidden=false;say(el,"⛔ این یک تله بود! این پنجره‌ها دروغ می‌گویند تا اطلاعاتت را بدزدند. دوباره امتحان کن.","bad")};
  el.querySelector(".x").onclick=()=>{pop.hidden=true;start.hidden=false;say(el,"🎉 آفرین! پنجره را با ✕ بستی. حالا به بابا یا مامان بگو چه دیدی.",1)};
});

// S6: practice-password strength meter
document.querySelectorAll(".lab-pass").forEach(el=>{
  const rules=[[p=>[...p].length>=10,"حداقل ۱۰ حرف"],[p=>/[0-9۰-۹]/.test(p),"یک عدد"],[p=>/[^\p{L}\p{N}]/u.test(p),"یک علامت یا فاصله (مثل ! یا ?)"],[p=>/\S+\s+\S+/.test(p),"دو کلمه یا بیشتر"],[p=>p.length>0&&!/(1234|0000|radin|رادین|password)/i.test(p),"اسم خودت یا ۱۲۳۴ نباشد"]];
  el.innerHTML='<p class="muted">⚠️ رمز واقعی‌ات را اینجا ننویس! فقط یک رمز تمرینی بساز، مثل «گربه‌ام ۳ تا پا داره!»</p><div class="row"><input id="pw" autocomplete="off" placeholder="یک رمز تمرینی" aria-label="رمز تمرینی"></div><div class="meter"><span></span></div><ul class="checks"></ul><p class="msg-line" aria-live="polite"></p>';
  const inp=el.querySelector("input"),bar=el.querySelector(".meter span"),ul=el.querySelector(".checks");
  const upd=()=>{const p=inp.value,ok=rules.map(r=>r[0](p)),n=ok.filter(Boolean).length;
    ul.innerHTML=rules.map((r,i)=>'<li'+(ok[i]?' class="ok"':'')+'>'+(ok[i]?"✅ ":"⬜ ")+r[1]+'</li>').join("");
    bar.style.width=n*20+"%";bar.style.background=n<=2?"var(--bad)":n<5?"var(--sun)":"var(--good)";
    if(!p)say(el,"");else n<=2?say(el,"ضعیف 😟 یک دزد زود حدسش می‌زند.","bad"):n<5?say(el,"متوسط 🙂 کمی قوی‌ترش کن."):say(el,"🎉 قوی مثل قلعه! 🏰",1)};
  inp.oninput=upd;upd();
});

// S7: program the robot with arrows
document.querySelectorAll(".lab-robot").forEach(el=>{
  const LV=[{s:[0,4],g:[4,4],w:[]},{s:[0,4],g:[4,0],w:[[2,4],[2,3],[2,2]]},{s:[0,0],g:[4,4],w:[[1,0],[1,1],[1,2],[3,4],[3,3],[3,2]]}];
  const D={"↑":[0,-1],"↓":[0,1],"←":[-1,0],"→":[1,0]};
  el.innerHTML='<p class="lvl"></p><div class="grid5"></div><div class="prog"></div><div class="pad5"><span></span><button data-d="↑">↑</button><span></span><button data-d="←">←</button><button data-d="↓">↓</button><button data-d="→">→</button></div>'
    +'<div class="row"><button class="run">▶ اجرا</button><button class="undo">⌫ حذف آخری</button><button class="clear">🗑️ از اول</button><button class="next" hidden>مرحله‌ی بعد</button></div><p class="msg-line" aria-live="polite">با دکمه‌های جهت برنامه بنویس، بعد ▶ اجرا را بزن.</p>';
  const grid=el.querySelector(".grid5"),prog=el.querySelector(".prog"),next=el.querySelector(".next");let lv=0,cmds=[],busy=false;
  const cell=(x,y)=>grid.children[y*5+x];
  const isWall=(x,y)=>LV[lv].w.some(w=>w[0]===x&&w[1]===y);
  const draw=()=>{const L=LV[lv];grid.innerHTML="";
    for(let y=0;y<5;y++)for(let x=0;x<5;x++){const d=document.createElement("div");if(isWall(x,y)){d.className="wall";d.textContent="🧱"}if(x===L.g[0]&&y===L.g[1])d.textContent="⭐";grid.append(d)}
    cell(...L.s).textContent="🤖";el.querySelector(".lvl").textContent="مرحله‌ی "+fa(lv+1)+" از "+fa(LV.length)+": ربات 🤖 را به ستاره ⭐ برسان."};
  const show=(now=-1)=>{prog.innerHTML=cmds.map((c,i)=>'<span'+(i===now?' class="now"':'')+'>'+c+'</span>').join("")||'<small class="muted">برنامه خالی است</small>'};
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(!busy&&cmds.length<20){cmds.push(b.dataset.d);show()}});
  el.querySelector(".undo").onclick=()=>{if(!busy){cmds.pop();show()}};
  el.querySelector(".clear").onclick=()=>{if(!busy){cmds=[];show();draw()}};
  next.onclick=()=>{lv=(lv+1)%LV.length;cmds=[];show();draw();next.hidden=true;say(el,"مرحله‌ی جدید! 💪")};
  el.querySelector(".run").onclick=async()=>{
    if(busy||!cmds.length)return;busy=true;draw();const L=LV[lv];let [x,y]=L.s;
    for(let i=0;i<cmds.length;i++){
      show(i);await sleep(450);
      const [dx,dy]=D[cmds[i]],nx=x+dx,ny=y+dy,inside=nx>=0&&ny>=0&&nx<5&&ny<5;
      if(!inside||isWall(nx,ny)){if(inside)cell(nx,ny).classList.add("crash");
        say(el,"🐞 باگ! در دستور شماره‌ی "+fa(i+1)+" ربات "+(inside?"به دیوار":"به لبه")+" خورد. برنامه را درست کن و دوباره اجرا کن.","bad");busy=false;return}
      cell(x,y).textContent=x===L.g[0]&&y===L.g[1]?"⭐":"";x=nx;y=ny;cell(x,y).textContent="🤖";
    }
    show();busy=false;
    if(x===L.g[0]&&y===L.g[1]){say(el,"🎉 رسیدی! الگوریتم تو "+fa(cmds.length)+" دستور داشت."+(lv===LV.length-1?" همه‌ی مرحله‌ها تمام شد! 🏆":""),1);next.hidden=false}
    else say(el,"ربات به ستاره نرسید. شاید چند دستور کم داری؟","bad");
  };
  draw();show();
});

// S8: Scratch-like blocks and stage
document.querySelectorAll(".lab-scratch").forEach(el=>{
  const B={flag:["ev","🏁 وقتی پرچم سبز کلیک شد"],move:["mo","➡️ ۵۰ قدم برو"],turn:["mo","↩️ برگرد"],jump:["mo","⬆️ بپر"],say:["lo","💬 بگو «سلام!»"],forever:["ct","🔁 همیشه تکرار کن"]};
  el.innerHTML='<div class="scr2"><div><p class="label">بلوک‌ها (کلیک کن تا اضافه شود)</p><div class="palette">'+Object.entries(B).map(([k,v])=>'<button class="blk '+v[0]+'" data-b="'+k+'">'+v[1]+'</button>').join("")
    +'</div></div><div><p class="label">برنامه‌ی تو (روی بلوک کلیک کن تا حذف شود)</p><div class="script"></div></div></div>'
    +'<div class="stage"><span class="bubble" hidden>سلام!</span><span class="cat">🐈</span></div><div class="row"><button class="go">🏁 پرچم سبز</button><button class="stop">⏹ توقف</button></div><p class="msg-line" aria-live="polite">برنامه بساز و پرچم سبز را بزن.</p>';
  let prog=[],run=0,x=10,dir=1;
  const scr=el.querySelector(".script"),cat=el.querySelector(".cat"),bub=el.querySelector(".bubble"),stage=el.querySelector(".stage");
  const show=()=>{scr.innerHTML=prog.map((k,i)=>'<button class="blk '+B[k][0]+'" data-i="'+i+'">'+B[k][1]+'</button>').join("")||'<small class="muted">هنوز بلوکی نیست</small>';
    scr.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{prog.splice(+b.dataset.i,1);show()})};
  const place=()=>{cat.style.left=x+"px";cat.style.transform="scaleX("+(-dir)+")";bub.style.left=Math.max(0,x-10)+"px"};
  const exec=async(k,id)=>{if(id!==run)return;
    if(k==="move"){const max=stage.clientWidth-60;x+=50*dir;if(x>max||x<0){x=Math.max(0,Math.min(max,x));dir=-dir}place()}
    if(k==="turn"){dir=-dir;place()}
    if(k==="jump"){cat.style.bottom="70px";await sleep(250);cat.style.bottom="10px"}
    if(k==="say"){bub.hidden=false;await sleep(700);bub.hidden=true}
    await sleep(380)};
  el.querySelectorAll(".palette .blk").forEach(b=>b.onclick=()=>{if(prog.length<12){prog.push(b.dataset.b);show()}});
  el.querySelector(".stop").onclick=()=>{run++;say(el,"⏹ متوقف شد.")};
  el.querySelector(".go").onclick=async()=>{
    const id=++run;
    if(prog[0]!=="flag"){say(el,"😴 گربه کاری نکرد! برنامه باید با «🏁 وقتی پرچم سبز کلیک شد» شروع شود. به این می‌گویند رویداد.","bad");return}
    const f=prog.indexOf("forever"),once=prog.slice(1,f<0?undefined:f),loop=f<0?[]:prog.slice(f+1);
    say(el,"▶ در حال اجرا...");
    for(const k of once)await exec(k,id);
    if(f>=0&&!loop.length){say(el,"🔁 داخل «همیشه تکرار کن» خالی است. بلوک‌هایی که باید تکرار شوند را بعد از آن بگذار.","bad");return}
    for(let n=0;n<15&&loop.length;n++)for(const k of loop){if(id!==run)return;await exec(k,id)}
    if(id===run)say(el,f>=0?"🔁 حلقه! گربه کارها را بارها تکرار کرد. (اینجا بعد از ۱۵ بار خسته شد 😅)":"🎉 گربه برنامه‌ی تو را اجرا کرد!",1)};
  show();place();
});

// S22: teach the computer warm vs cold colours (nearest-neighbour on hue)
document.querySelectorAll(".lab-teach").forEach(el=>{
  el.innerHTML='<div class="row"><div class="swatch"></div></div><div class="row ctl"></div><div class="row"><button class="mode">🤖 حالا کامپیوتر حدس بزند</button></div>'
    +'<div class="bins"><div><b>🔥 گرم</b><div class="dots" data-l="w"></div></div><div><b>❄️ سرد</b><div class="dots" data-l="c"></div></div></div><p class="score muted" style="text-align:center"></p><p class="msg-line" aria-live="polite"></p>';
  const sw=el.querySelector(".swatch"),ctl=el.querySelector(".ctl"),mode=el.querySelector(".mode"),score=el.querySelector(".score");
  const L={w:"🔥 گرم",c:"❄️ سرد"},ex=[];let h=0,testing=false,right=0,total=0;
  const color=()=>{h=Math.floor(Math.random()*360);sw.style.background="hsl("+h+" 85% 52%)"};
  const dist=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
  const learn=l=>{ex.push({h,l});const i=document.createElement("i");i.style.background="hsl("+h+" 85% 52%)";el.querySelector('.dots[data-l="'+l+'"]').append(i)};
  const teach=()=>{testing=false;mode.textContent="🤖 حالا کامپیوتر حدس بزند";color();
    ctl.innerHTML='<button data-l="w">'+L.w+'</button><button data-l="c">'+L.c+'</button>';
    say(el,"👩‍🏫 به کامپیوتر یاد بده: این رنگ گرم است یا سرد؟");
    ctl.querySelectorAll("button").forEach(b=>b.onclick=()=>{learn(b.dataset.l);color();say(el,"📚 کامپیوتر "+fa(ex.length)+" مثال دیده. ادامه بده، یا بگذار حدس بزند!")})};
  const test=()=>{testing=true;mode.textContent="👩‍🏫 برگرد به یاد دادن";color();
    if(!ex.length){ctl.innerHTML="";say(el,"🤖 من هنوز هیچ مثالی ندیده‌ام! اول یادم بده.","bad");return}
    const g=ex.reduce((a,e)=>dist(e.h,h)<dist(a.h,h)?e:a).l;
    say(el,"🤖 فکر می‌کنم این «"+L[g]+"» است. درست گفتم؟");
    ctl.innerHTML='<button data-ok="1">✅ درست</button><button data-ok="0">❌ غلط</button>';
    ctl.querySelectorAll("button").forEach(b=>b.onclick=()=>{total++;
      if(b.dataset.ok==="1")right++;else learn(g==="w"?"c":"w");
      score.textContent="امتیاز کامپیوتر: "+fa(right)+" از "+fa(total)+(b.dataset.ok==="1"?"":" · از اشتباهش یاد گرفت!");test()})};
  mode.onclick=()=>testing?teach():test();
  teach();
});

// S23: one-sided training data. The "computer" is nearest-neighbour and trusts colour more than shape.
document.querySelectorAll(".lab-bias").forEach(el=>{
  const C={red:["قرمز","#d8392f"],yel:["زرد","#f2c230"],grn:["سبز","#5fae3e"]},N={a:"سیب",b:"موز"};
  const KINDS=["a","b"].flatMap(s=>Object.keys(C).map(c=>({s,c})));
  const svg=k=>'<svg viewBox="0 0 60 60" width="46" height="46" aria-hidden="true">'+(k.s==="a"
    ?'<circle cx="30" cy="35" r="19" fill="'+C[k.c][1]+'"/><path d="M30 18q0-9 7-12" stroke="#6b4a2b" stroke-width="4" fill="none" stroke-linecap="round"/>'
    :'<path d="M10 14q4 34 40 34q4-1 4-6q-26-2-36-30z" fill="'+C[k.c][1]+'"/><path d="M10 14l8-2-2-6-6 2z" fill="#6b4a2b"/>')+'</svg>';
  const name=k=>N[k.s]+" "+C[k.c][0];
  const dist=(x,y)=>(x.c!==y.c?2:0)+(x.s!==y.s?1:0);
  let ex=[];
  el.innerHTML='<p><b>۱. به کامپیوتر نشان بده:</b></p><div class="fruits pool">'+KINDS.map((k,i)=>'<button data-i="'+i+'">'+svg(k)+'<small>'+name(k)+'</small></button>').join("")+'</div>'
    +'<p><b>۲. مثال‌هایی که دیده:</b></p><div class="fruits seen"></div>'
    +'<div class="row"><button class="go">🧠 امتحان بگیر</button><button class="reset">🗑️ از نو</button></div><div class="fruits out"></div><p class="msg-line" aria-live="polite"></p>';
  const seen=el.querySelector(".seen"),out=el.querySelector(".out");
  const start=()=>{ex=[];seen.innerHTML="";out.innerHTML="";say(el,"اول فقط سیب قرمز و موز زرد را نشان بده و امتحان بگیر.")};
  el.querySelectorAll(".pool button").forEach(b=>b.onclick=()=>{const k=KINDS[+b.dataset.i];ex.push(k);out.innerHTML="";
    const d=document.createElement("span");d.innerHTML=svg(k);seen.append(d);say(el,"📚 "+fa(ex.length)+" مثال. این را یاد گرفت: "+name(k))});
  el.querySelector(".reset").onclick=start;
  el.querySelector(".go").onclick=()=>{
    if(!ex.length){say(el,"🤖 هنوز هیچ مثالی ندیده‌ام!","bad");return}
    let ok=0;
    out.innerHTML=KINDS.map(k=>{const g=ex.reduce((a,e)=>dist(e,k)<dist(a,k)?e:a).s,r=g===k.s;ok+=r;
      return '<span class="'+(r?"ok":"no")+'">'+svg(k)+'<small>🤖 «'+N[g]+'» '+(r?"✅":"❌")+'</small></span>'}).join("");
    const one=new Set(ex.map(e=>e.s)).size===1;
    if(ok===6)say(el,"🎉 ۶ از ۶! با مثال‌های متفاوت، فهمید که شکل مهم است نه فقط رنگ.",1);
    else say(el,"نمره: "+fa(ok)+" از ۶. "+(one?"کامپیوتر فقط یک میوه دیده، پس همه‌چیز را همان می‌بیند!":"گول رنگ را خورد! کدام رنگ‌ها را از هر میوه ندیده؟"),"bad")};
  start();
});

// S31: savings calculator; S32-33: lemonade stand (all amounts in toman)
const toman=n=>n.toLocaleString("fa-IR")+" تومان";
const num=v=>+v.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[^0-9]/g,"");
document.querySelectorAll(".lab-save").forEach(el=>{
  const F=[["goal","🎯 قیمت هدف",600000],["have","🏦 الان دارم",0],["week","📅 هر هفته",50000]];
  if(el.dataset.inflation)F.push(["rise","🎈 هر هفته قیمت چقدر گران‌تر می‌شود",+el.dataset.inflation]);
  el.innerHTML='<div class="money-in">'+F.map(f=>'<label>'+f[1]+'<input inputmode="numeric" data-k="'+f[0]+'" value="'+f[2].toLocaleString("fa-IR")+'"></label>').join("")+'</div><div class="savebars" aria-hidden="true"></div><p class="msg-line" aria-live="polite"></p>';
  const get=k=>num(el.querySelector('[data-k="'+k+'"]').value),bars=el.querySelector(".savebars");
  const run=()=>{const g=get("goal"),h=get("have"),w=get("week"),r=F.length>3?get("rise"):0;bars.innerHTML="";
    if(!g){say(el,"قیمت هدفت را بنویس.","bad");return}
    if(h>=g){say(el,"🎉 همین حالا پولش را داری! هنوز هم آن را می‌خواهی؟",1);return}
    if(!w){say(el,"اگر هیچ پولی کنار نگذاری، هیچ‌وقت نمی‌رسی! یک عدد بنویس.","bad");return}
    if(r>=w){say(el,"🏃 قیمت از پس‌انداز تو تندتر می‌دود! هیچ‌وقت به آن نمی‌رسی. بیشتر کنار بگذار یا هدف دیگری انتخاب کن.","bad");return}
    const n=Math.ceil((g-h)/(w-r)),show=Math.min(n,20);
    for(let i=1;i<=show;i++){const k=Math.ceil(n*i/show),d=document.createElement("i");d.style.height=Math.max(4,Math.min(100,(h+w*k)/(g+r*k)*100))+"%";d.innerHTML="<small>"+k.toLocaleString("fa-IR")+"</small>";if(k===n)d.className="hit";bars.append(d)}
    const n2=Math.ceil((g-h)/(w*2-r)),n0=Math.ceil((g-h)/w);
    if(r){say(el,"⏳ "+n.toLocaleString("fa-IR")+" هفته. بدون تورم "+n0.toLocaleString("fa-IR")+" هفته می‌شد. قیمت آن روز: "+toman(g+r*n),1);return}
    say(el,"⏳ "+n.toLocaleString("fa-IR")+" هفته تا هدف."+(n2<n?" اگر هر هفته دو برابر کنار بگذاری: "+n2.toLocaleString("fa-IR")+" هفته.":""),1)};
  el.querySelectorAll("input").forEach(i=>{i.oninput=run;i.onblur=()=>{i.value=num(i.value).toLocaleString("fa-IR")}});
  run();
});
// Customers fall by 1 for every 1,000 toman of price; "crowd" is how many would take it for free.
document.querySelectorAll(".lab-shop").forEach(el=>{
  const N={t:"☁️ یک روز معمولی",crowd:35,cost:15};
  const DAYS=el.dataset.mode==="events"?[N,{t:"☀️ هوا خیلی گرم شد! همه تشنه‌اند.",crowd:50,cost:15},{t:"❄️ هوا سرد شد. کمتر کسی لیموناد می‌خواهد.",crowd:26,cost:15},
    {t:"🍋 لیمو کم و گران شد. حالا هر لیوان ۲۵٬۰۰۰ تومان خرج دارد!",crowd:40,cost:25},{t:"🏪 یک دکه‌ی دیگر روبه‌رویت باز شد و مشتری‌ها نصف شدند.",crowd:26,cost:15}]:[N,N,N];
  let day,total;
  const start=()=>{day=0;total=0;
    el.innerHTML='<p class="news"></p><div class="money-in"><label>🏷️ قیمت هر لیوان: <b class="pv"></b><input type="range" class="p" min="5" max="50" step="5" value="20"></label><label>🥤 چند لیوان بسازم: <b class="qv"></b><input type="range" class="q" min="0" max="30" value="10"></label></div><div class="row"><button class="sell">باز کن!</button></div><p class="msg-line" aria-live="polite"></p><div class="wrap"><table hidden><tr><th>روز</th><th>قیمت</th><th>ساختم</th><th>فروختم</th><th>سود</th></tr></table></div>';
    const p=el.querySelector(".p"),q=el.querySelector(".q"),btn=el.querySelector(".sell"),tb=el.querySelector("table"),f=n=>n.toLocaleString("fa-IR");
    const show=()=>{el.querySelector(".pv").textContent=toman(p.value*1000);el.querySelector(".qv").textContent=f(+q.value)};
    const news=()=>{el.querySelector(".news").textContent="روز "+f(day+1)+" از "+f(DAYS.length)+": "+DAYS[day].t};
    p.oninput=q.oninput=show;show();news();say(el,"قیمت و تعداد را انتخاب کن، بعد دکه را باز کن.");
    btn.onclick=()=>{
      if(day>=DAYS.length){start();return}
      const D=DAYS[day],want=Math.max(0,D.crowd-p.value),sold=Math.min(want,+q.value),profit=(sold*p.value-q.value*D.cost)*1000;
      total+=profit;day++;tb.hidden=false;
      tb.insertAdjacentHTML("beforeend","<tr><td>"+f(day)+"</td><td>"+f(p.value*1000)+"</td><td>"+f(+q.value)+"</td><td>"+f(sold)+"</td><td>"+(profit<0?"ضرر ":"")+f(Math.abs(profit))+"</td></tr>");
      const why=+q.value===0?"هیچ لیوانی نساختی!":+p.value<D.cost?"ارزان‌تر از هزینه فروختی؛ هر لیوان ضرر است.":want>q.value?"لیموناد تمام شد و "+f(want-q.value)+" مشتری دست خالی رفتند.":want<q.value?f(q.value-want)+" لیوان ماند و دور ریخته شد.":"دقیقاً به اندازه ساختی! 👏";
      const res=(profit<0?"😟 ضرر: ":"💚 سود: ")+toman(Math.abs(profit))+" · "+why;
      if(day<DAYS.length){news();say(el,res,profit<0?"bad":1)}
      else{btn.textContent="🔁 دوباره بازی کن";el.querySelector(".news").textContent="🏁 بازار تمام شد. جمع: "+(total<0?"ضرر ":"سود ")+toman(Math.abs(total));say(el,res+" · می‌توانی رکوردت را بهتر کنی؟",profit<0?"bad":1)}
    }};
  start();
});

// S35-40: circuit lab. Parts sit on the edges of a 4x3 grid of points; voltages come from nodal analysis.
const CK={ // r: ohms; dir: has a direction (battery + end, LED/buzzer current) drawn at point b
  wire:{n:"سیم",e:"➖",r:.02},battery:{n:"باتری",e:"🔋",r:.5,v:3,dir:1},bulb:{n:"لامپ",e:"💡",r:15},switch:{n:"کلید",e:"🎚️"},
  led:{n:"LED",e:"🔴",r:10,vf:1.9,dir:1},resistor:{n:"مقاومت",e:"〰️",r:100},buzzer:{n:"بیزر",e:"🔔",r:120,vf:.6,dir:1},
  spoon:{n:"قاشق فلزی",e:"🥄",r:.02},coin:{n:"سکه",e:"🪙",r:.02},foil:{n:"فویل",e:"🥡",r:.02},pencil:{n:"مغز مداد",e:"✏️",r:20},
  eraser:{n:"پاک‌کن",e:"🧽",r:1e7},paper:{n:"کاغذ",e:"📄",r:1e7},ruler:{n:"خط‌کش پلاستیکی",e:"📏",r:1e7},wood:{n:"چوب",e:"🪵",r:1e7}};
const CX=4,CY=3,EDGES=[];
for(let n=0;n<CX*CY;n++){if(n%CX<CX-1)EDGES.push([n,n+1]);if(n+CX<CX*CY)EDGES.push([n,n+CX])}
// slots: array aligned with EDGES of {k,rev,on} or undefined -> per slot {i: amps a->b, lvl: 0..1 light/sound, burnt}
const solveCircuit=slots=>{
  const N=CX*CY,OFF=1e-7,ends=(s,i)=>s.rev?[EDGES[i][1],EDGES[i][0]]:EDGES[i],act=slots.map(()=>false);let V;
  for(let it=0;it<30;it++){
    const A=Array.from({length:N},(_,r)=>Array.from({length:N+1},(_,c)=>r===c?1e-6:0));
    slots.forEach((s,i)=>{if(!s)return;const P=CK[s.k],[a,b]=ends(s,i);
      let g=s.k==="switch"?(s.on?50:OFF):P.vf&&!act[i]?OFF:1/P.r,src=P.v?P.v*g:P.vf&&act[i]?-P.vf*g:0;
      A[a][a]+=g;A[b][b]+=g;A[a][b]-=g;A[b][a]-=g;A[b][N]+=src;A[a][N]-=src});
    for(let c=0;c<N;c++){let p=c;for(let r=c+1;r<N;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
      for(let r=0;r<N;r++)if(r!==c){const f=A[r][c]/A[c][c];if(f)for(let k=c;k<=N;k++)A[r][k]-=f*A[c][k]}}
    V=A.map((r,i)=>r[N]/r[i]);
    let changed=false;
    slots.forEach((s,i)=>{if(!s||!CK[s.k].vf)return;const [a,b]=ends(s,i),on=V[a]-V[b]>CK[s.k].vf;if(on!==act[i]){act[i]=on;changed=true}});
    if(!changed)break}
  return slots.map((s,i)=>{if(!s)return null;const P=CK[s.k],[a,b]=ends(s,i),d=V[a]-V[b];
    const I=s.k==="switch"?(s.on?d*50:0):P.v?(d+P.v)/P.r:P.vf?(act[i]?(d-P.vf)/P.r:0):d/P.r,o={i:I,lvl:0,burnt:false};
    if(s.k==="bulb"){o.burnt=Math.abs(d)>4.5;o.lvl=o.burnt?0:Math.min(1,d*d/8.4)}
    if(s.k==="led"){o.burnt=I>.03;o.lvl=o.burnt?0:Math.min(1,I/.01)}
    if(s.k==="buzzer")o.lvl=Math.min(1,I/.015);
    if(o.lvl<.03)o.lvl=0;return o})};
document.querySelectorAll(".lab-circuit").forEach(el=>{
  const at=(a,b)=>EDGES.findIndex(e=>e[0]===a&&e[1]===b),f=n=>n.toLocaleString("fa-IR");
  const ids=(S,k)=>S.map((s,i)=>s&&s.k===k?i:-1).filter(i=>i>=0),lit=(S,k)=>{const r=solveCircuit(S);return ids(S,k).filter(i=>r[i].lvl)};
  const sw=(S,on)=>{const q=ids(S,"switch");return S.map((s,i)=>s&&s.k==="switch"?{...s,on:on[q.indexOf(i)]}:s)},without=(S,i)=>S.map((s,j)=>j===i?undefined:s);
  const two=(S,a,b,c)=>ids(S,"switch").length===2&&!!lit(sw(S,[true,true]),"bulb").length&&!!lit(sw(S,[true,false]),"bulb").length===a&&!!lit(sw(S,[false,true]),"bulb").length===b&&!lit(sw(S,[false,false]),"bulb").length;
  const B=[[at(9,10),{k:"battery"}]],seen={};
  const MODES={
    loop:{tools:["wire","battery","bulb"],start:[...B,[at(1,2),{k:"bulb"}]],m:[
      ["لامپ را روشن کن. سیم‌ها باید یک راه کامل بسازند.",S=>lit(S,"bulb").length],
      ["حالا مدار را از یک جا قطع کن (یک سیم را پاک کن). چه شد؟",S=>ids(S,"bulb").length&&ids(S,"battery").length&&!lit(S,"bulb").length],
      ["دوباره وصلش کن و باتری را برعکس کن (دست 👆 را بردار و روی باتری بزن). لامپ هنوز روشن می‌شود؟",S=>lit(S,"bulb").length&&S[B[0][0]]?.rev]]},
    test:{tools:["spoon","coin","foil","pencil","eraser","paper","ruler","wood"],only:at(2,6),start:[...B,[at(1,2),{k:"bulb"}],[at(1,5),{k:"wire"}],[at(5,9),{k:"wire"}],[at(6,10),{k:"wire"}]],m:[
      ["۳ چیز پیدا کن که برق را رد می‌کنند.",()=>Object.values(seen).filter(x=>x).length>=3],
      ["۳ چیز پیدا کن که برق را رد نمی‌کنند.",()=>Object.values(seen).filter(x=>!x).length>=3],
      ["همه‌ی ۸ چیز را امتحان کن. کدام لامپ را کم‌نور روشن کرد؟",()=>Object.keys(seen).length===8]]},
    switch:{tools:["wire","battery","bulb","switch"],start:[...B,[at(1,2),{k:"bulb"}]],m:[
      ["مداری بساز که یک کلید داشته باشد و لامپ را روشن کند.",S=>ids(S,"switch").length&&lit(S,"bulb").length],
      ["فقط با کلید لامپ را خاموش کن (با دست 👆 روی کلید بزن).",S=>ids(S,"switch").length&&!lit(S,"bulb").length&&lit(sw(S,[true,true,true,true]),"bulb").length],
      ["دو کلید بگذار که لامپ فقط وقتی روشن شود که کلید ۱ «و» کلید ۲ بسته باشند.",S=>two(S,false,false)],
      ["سخت! دو کلید که با کلید ۱ «یا» کلید ۲ روشن شود.",S=>two(S,true,true)]]},
    led:{tools:["wire","battery","led","resistor","switch"],start:B,m:[
      ["LED را با کمک مقاومت روشن کن.",S=>lit(S,"led").length&&ids(S,"resistor").length],
      ["LED را برعکس کن (دست 👆). چه شد؟",S=>ids(S,"led").length&&!lit(S,"led").length&&ids(S,"led").some(i=>lit(S.map((s,j)=>j===i?{...s,rev:!s.rev}:s),"led").length)],
      ["فقط روی صفحه: مقاومت را بردار و به‌جایش سیم بگذار. چه بلایی سر LED آمد؟",S=>{const r=solveCircuit(S);return ids(S,"led").some(i=>r[i].burnt)}]]},
    series:{tools:["wire","battery","bulb"],start:B,m:[
      ["دو لامپ را پشت سر هم در یک راه بگذار (سری). پرنور هستند یا کم‌نور؟",S=>{const l=lit(S,"bulb"),r=solveCircuit(S);return ids(S,"bulb").length===2&&l.length===2&&l.every(i=>r[i].lvl<.5)}],
      ["حالا به هر لامپ راه خودش را بده (موازی) تا هر دو پرنور شوند.",S=>{const l=lit(S,"bulb"),r=solveCircuit(S);return ids(S,"bulb").length===2&&l.length===2&&l.every(i=>r[i].lvl>.7)}],
      ["از مدار موازی یک لامپ را پاک کن. آن یکی هنوز روشن است؟",S=>{const l=lit(S,"bulb");return ids(S,"bulb").length===1&&l.length===1&&solveCircuit(S)[l[0]].lvl>.7}]]},
    free:{tools:["wire","battery","bulb","switch","led","resistor","buzzer"],start:B,m:[
      ["بیزر را به صدا دربیاور. اگر ساکت است، برعکسش کن.",S=>lit(S,"buzzer").length],
      ["یک زنگ بساز: بیزر فقط با کلید صدا بدهد.",S=>ids(S,"switch").length&&lit(S,"buzzer").length&&!lit(sw(S,[false,false,false,false]),"buzzer").length],
      ["نور و صدا با هم: بیزر و یک لامپ یا LED همزمان کار کنند.",S=>lit(S,"buzzer").length&&(lit(S,"bulb").length||lit(S,"led").length)]]}};
  const mode=MODES[el.dataset.mode],xy=n=>[40+n%CX*110,40+(n/CX|0)*95];
  let S,tool,done;
  el.innerHTML='<ol class="tight missions"></ol><div class="row tools" role="group" aria-label="قطعه‌ها"></div><svg class="board" viewBox="0 0 410 270" role="group" aria-label="صفحه‌ی مدار"></svg><p class="msg-line" aria-live="polite"></p><div class="row"><button class="reset">🗑️ از نو</button></div>';
  const svg=el.querySelector(".board"),tools=el.querySelector(".tools");
  const TOOLS=mode.only===undefined?["hand",...mode.tools,"erase"]:mode.tools;
  const label=t=>t==="hand"?"👆 دست":t==="erase"?"❌ پاک کردن":CK[t].e+" "+CK[t].n;
  tools.innerHTML=TOOLS.map(t=>'<button class="chip-b" data-t="'+t+'">'+label(t)+'</button>').join("");
  const draw=(s,o)=>{ // drawn along the x axis from 0 to len, direction a->b
    const lead=(p,q)=>'<path class="w" d="M'+p+' 0H'+q+'"/>';
    return len=>{const m=len/2,t=(x,c)=>'<text x="'+m+'" y="'+x+'" text-anchor="middle" class="up">'+c+'</text>';
      switch(s.k){
        case"wire":return lead(0,len);
        case"battery":return lead(0,m-26)+lead(m+26,len)+'<rect x="'+(m-26)+'" y="-12" width="52" height="24" rx="4" fill="#3b4252" stroke="currentColor"/><rect x="'+(m+10)+'" y="-12" width="16" height="24" rx="4" fill="#e0a100"/><path d="M'+(m+13)+' 0h10M'+(m+18)+' -5v10M'+(m-20)+' 0h10" stroke="#fff" stroke-width="2.5"/>';
        case"bulb":return lead(0,m-16)+lead(m+16,len)+(o.lvl?'<circle cx="'+m+'" r="'+(18+16*o.lvl)+'" fill="#ffd23f" opacity="'+(.25+.45*o.lvl)+'"/>':"")+'<circle cx="'+m+'" r="16" fill="'+(o.lvl?"#ffd23f":"var(--card)")+'" fill-opacity="'+(o.lvl?.35+.65*o.lvl:1)+'" stroke="currentColor" stroke-width="2.5"/><path d="M'+(m-9)+' -9l18 18m0-18l-18 18" stroke="currentColor" stroke-width="2"/>';
        case"switch":return lead(0,m-18)+lead(m+18,len)+'<circle cx="'+(m-18)+'" r="4" fill="currentColor"/><circle cx="'+(m+18)+'" r="4" fill="currentColor"/><path d="M'+(m-18)+' 0L'+(m+(s.on?18:12))+' '+(s.on?0:-20)+'" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>';
        case"led":return lead(0,m-12)+lead(m+12,len)+(o.lvl?'<circle cx="'+m+'" r="'+(16+12*o.lvl)+'" fill="#ff4d4d" opacity=".45"/>':"")+'<path d="M'+(m-11)+' -12v24l22 -12z" fill="'+(o.burnt?"#555":o.lvl?"#ff4d4d":"#a33")+'" stroke="currentColor" stroke-width="2"/><path d="M'+(m+11)+' -12v24" stroke="currentColor" stroke-width="3"/>';
        case"resistor":return lead(0,m-22)+lead(m+22,len)+'<path d="M'+(m-22)+' 0l4 -9 7 18 7 -18 7 18 7 -18 7 18 5 -9" fill="none" stroke="currentColor" stroke-width="2.5"/>';
        case"buzzer":return lead(0,m-15)+lead(m+15,len)+(o.lvl?'<circle cx="'+m+'" r="26" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="6 5"/>':"")+'<circle cx="'+m+'" r="15" fill="#222" stroke="currentColor" stroke-width="2"/><circle cx="'+m+'" r="4" fill="#888"/><path class="plus" d="M'+(m-28)+' -14h8m-4 -4v8" stroke="currentColor" stroke-width="2"/>';
        default:return lead(0,m-16)+lead(m+16,len)+t(8,CK[s.k].e)}}};
  const render=()=>{
    const R=solveCircuit(S),act=document.activeElement,keep=svg.contains(act)?act.dataset.i:null;
    let h="";
    EDGES.forEach((e,i)=>{const s=S[i],flip=s&&s.rev,[p,q]=(flip?[e[1],e[0]]:e).map(xy),len=Math.hypot(q[0]-p[0],q[1]-p[1]),ang=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
      const free=mode.only===undefined||mode.only===i;
      h+='<g class="slot'+(free?"":" fixed")+'" data-i="'+i+'"'+(free?' tabindex="0" role="button"':"")+' aria-label="'+(s?CK[s.k].n:"خالی")+'" transform="translate('+p+') rotate('+ang+')"><rect class="hit" x="14" y="-22" width="'+(len-28)+'" height="44" rx="8"/>'
        +(s?draw(s,R[i])(len)+(Math.abs(R[i].i)>.001?'<path class="flow-i'+(R[i].i<0?" back":"")+'" d="M4 0H'+(len-4)+'"/>':"")+(R[i].burnt?'<g transform="translate('+len/2+') rotate('+(-ang)+')"><text y="9" text-anchor="middle" font-size="26">💥</text></g>':""):'<path class="empty" d="M18 0H'+(len-18)+'"/>')+'</g>'});
    for(let n=0;n<CX*CY;n++){const [x,y]=xy(n);h+='<circle cx="'+x+'" cy="'+y+'" r="5" class="pt"/>'}
    svg.innerHTML=h;
    svg.querySelectorAll(".up").forEach(t=>{const g=t.closest(".slot"),a=/rotate\(([^)]+)/.exec(g.getAttribute("transform"))[1];t.setAttribute("transform","rotate("+(-a)+" "+t.getAttribute("x")+" 0)")});
    if(keep!==null)svg.querySelector('[data-i="'+keep+'"]')?.focus();
    el.querySelector(".missions").innerHTML=mode.m.map((m,i)=>'<li class="'+(i<done?"ok":i===done?"now":"later")+'">'+(i<done?"✅ ":"")+m[0]+"</li>").join("");
    return R};
  const update=()=>{
    let R=solveCircuit(S);
    const hot=S.some((s,i)=>s&&s.k==="battery"&&Math.abs(R[i].i)>1.5),burnt=S.findIndex((s,i)=>s&&R[i].burnt);
    if(mode.only!==undefined&&S[mode.only])seen[S[mode.only].k]=!!lit(S,"bulb").length;
    let won=false;
    while(done<mode.m.length&&!hot&&mode.m[done][1](S)){done++;won=true}
    render();
    const on=S.filter((s,i)=>s&&R[i].lvl).length,test=mode.only!==undefined&&S[mode.only];
    const status=hot?"🔥 اتصال کوتاه! برق از یک راه خیلی آسان می‌رود و باتری داغ می‌شود. فوراً یک سیم را بردار."
      :burnt>=0?"💥 "+CK[S[burnt].k].n+" سوخت! برق زیادی از آن رد شد."
      :test?CK[test.k].n+(seen[test.k]?(R[at(1,2)].lvl<.5?" برق را کمی رد می‌کند: کم‌نور!":" برق را رد می‌کند ✅ (رسانا)"):" برق را رد نمی‌کند ⛔ (نارسانا)")
      :on?"⚡ برق می‌چرخد!":"هنوز چیزی روشن نیست. راه از + تا − باتری کامل است؟";
    say(el,status+(won?(done===mode.m.length?" 🎉 همه‌ی ماموریت‌ها تمام شد!":" 🎯 ماموریت "+f(done)+" انجام شد!"):""),hot||(burnt>=0&&!won)?"bad":won||on?1:0)};
  const pick=t=>{tool=t;tools.querySelectorAll("button").forEach(b=>{b.classList.toggle("sel",b.dataset.t===t);b.setAttribute("aria-pressed",b.dataset.t===t)})};
  const tap=i=>{const s=S[i];
    if(tool==="erase")S[i]=undefined;
    else if(tool==="hand"||(s&&s.k===tool&&mode.only===undefined)){if(!s){say(el,"اینجا خالی است. اول یک قطعه از بالا انتخاب کن.");return}
      if(s.k==="switch")s.on=!s.on;else if(CK[s.k].dir)s.rev=!s.rev;else return}
    else S[i]={k:tool};
    update()};
  const hit=e=>{const g=e.target.closest(".slot");return g&&!g.classList.contains("fixed")?+g.dataset.i:-1};
  svg.onclick=e=>{const i=hit(e);if(i>=0)tap(i)};
  svg.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){const i=hit(e);if(i>=0){e.preventDefault();tap(i)}}};
  tools.onclick=e=>{const b=e.target.closest("button");if(b)pick(b.dataset.t)};
  const start=()=>{S=EDGES.map(()=>undefined);mode.start.forEach(([i,s])=>S[i]={...s});done=0;Object.keys(seen).forEach(k=>delete seen[k]);pick(mode.tools[0]);render();say(el,mode.only===undefined?"یک قطعه انتخاب کن و روی خط‌چین‌ها بزن.":"اول حدس بزن، بعد یک چیز را در جای خالی بگذار.")};
  el.querySelector(".reset").onclick=start;start();
});

// S26: build a good prompt, protect private info, catch the AI's mistake
document.querySelectorAll(".lab-prompt").forEach(el=>{
  const G=[["موضوع",["ربات","گربه","دایناسور"]],["چه چیزی",["یک داستان","۳ نکته‌ی جالب"]],["برای چه کسی",["برای یک بچه‌ی ۹ ساله"]],["اندازه",["کوتاه"]]];
  const FACTS={
    "ربات":[["بعضی ربات‌ها روی مریخ حرکت می‌کنند.",1],["همه‌ی ربات‌ها شکل آدم هستند.",0],["جاروبرقی‌های رباتی خودشان خانه را تمیز می‌کنند.",1]],
    "گربه":[["گربه‌ها روزی حدود ۱۵ ساعت می‌خوابند.",1],["گربه‌ها با سبیل‌شان فاصله‌ها را حس می‌کنند.",1],["گربه‌ها ۶ پا دارند.",0]],
    "دایناسور":[["دایناسورها با آدم‌ها زندگی می‌کردند.",0],["پرنده‌ها از نسل دایناسورها هستند.",1],["بعضی دایناسورها از یک اتوبوس هم بلندتر بودند.",1]]};
  const STORY={
    "ربات":["یک ربات کوچک به اسم بیپ دلش می‌خواست برقصد.","هر بار که می‌چرخید، پیچ‌هایش جیرجیر می‌کرد!","یک روز گربه‌ی همسایه به او یاد داد نرم بچرخد و بیپ بهترین رقصنده‌ی شهر شد.","همه‌ی ربات‌های شهر برای دیدن رقصش جمع می‌شدند.","بیپ فهمید که دوست خوب از هر پیچ و مهره‌ای مهم‌تر است."],
    "گربه":["پیشی یک گربه‌ی کنجکاو بود که عاشق جعبه بود.","یک روز داخل یک جعبه‌ی بزرگ پرید و... جعبه یک سفینه بود!","پیشی تا ماه پرواز کرد و با یک تکه پنیر برگشت.","همه‌ی گربه‌های محله می‌خواستند سوار سفینه شوند.","پیشی به نوبت همه را به ماه برد."],
    "دایناسور":["دینو یک دایناسور کوچک بود که نمی‌توانست بلند غرش کند.","به‌جایش سوت می‌زد!","یک روز با سوتش دوستانش را از یک خطر نجات داد و همه فهمیدند هر کسی یک استعداد دارد.","از آن روز همه‌ی دایناسورها سوت زدن یاد گرفتند.","و جنگل پر از آهنگ شد."]};
  el.innerHTML='<p class="muted">تکه‌ها را انتخاب کن تا سؤالت دقیق‌تر شود. می‌توانی خودت هم بنویسی.</p><div class="chips">'
    +G.map((g,gi)=>'<div class="grp"><span>'+g[0]+'</span>'+g[1].map(o=>'<button class="chip-b" data-g="'+gi+'">'+o+'</button>').join("")+'</div>').join("")
    +'</div><div class="row"><input id="prompt" aria-label="سؤال تو" placeholder="سؤال تو برای هوش مصنوعی"></div><div class="row"><button class="send">بفرست به هوش مصنوعی 🤖</button></div><div class="chat" aria-live="polite"></div><p class="msg-line"></p>';
  const sel=[null,null,null,null],inp=el.querySelector("#prompt"),chat=el.querySelector(".chat");
  const build=()=>{const [t,w,a,s]=sel;inp.value=[w||"چیزی",s?"کوتاه":"",t?"درباره‌ی "+t:"",a||"","بنویس"].filter(Boolean).join(" ")};
  el.querySelectorAll(".chip-b").forEach(b=>b.onclick=()=>{const g=+b.dataset.g,on=sel[g]===b.textContent;
    el.querySelectorAll('.chip-b[data-g="'+g+'"]').forEach(x=>x.classList.remove("sel"));
    sel[g]=on?null:b.textContent;if(!on)b.classList.add("sel");build()});
  const add=(cls,html)=>{const d=document.createElement("div");d.className=cls;d.innerHTML=html;chat.append(d);return d};
  const send=()=>{
    const p=inp.value.trim();if(!p)return;chat.innerHTML="";add("u",p.replace(/</g,"&lt;"));
    if(/[0-9۰-۹]{4,}|آدرس|تلفن|رمز|خیابان|پلاک|مدرسه/.test(p)){add("b","⛔ صبر کن! به نظر می‌رسد اطلاعات خصوصی نوشتی. هیچ‌وقت این‌ها را به هوش مصنوعی نده.");say(el,"قانون ۲: اطلاعات خصوصی را به هوش مصنوعی نمی‌دهم.","bad");return}
    const topic=Object.keys(FACTS).find(t=>p.includes(t)),facts=/نکته|چیز جالب/.test(p),kid=/۹|9|بچه|ساده/.test(p),short=/کوتاه/.test(p);
    const stars=[topic,/داستان|نکته/.test(p),kid,short].filter(Boolean).length,
      missing=[!topic&&"موضوع",!/داستان|نکته/.test(p)&&"چه چیزی می‌خواهی",!kid&&"برای چه کسی",!short&&"اندازه"].filter(Boolean);
    const quality="⭐".repeat(stars)+"☆".repeat(4-stars);
    if(!topic){add("b","🤔 درباره‌ی چی؟ سؤالت خیلی کلی است. نمی‌دانم چه جوابی بدهم!");say(el,"دقت سؤال: "+quality+" · بگو درباره‌ی چه چیزی.","bad");return}
    if(facts){const b=add("b","<p>بفرما، ۳ نکته درباره‌ی "+topic+":</p><ol class=\"tight\">"+FACTS[topic].map((f,i)=>'<li data-i="'+i+'">'+f[0]+'</li>').join("")+"</ol>");
      say(el,"دقت سؤال: "+quality+" · 🔍 هوش مصنوعی یک اشتباه کرده! روی جمله‌ی غلط کلیک کن.");
      b.querySelectorAll("li").forEach(li=>li.onclick=()=>{const ok=!FACTS[topic][+li.dataset.i][1];
        li.classList.add(ok?"wrong":"right-ok");say(el,ok?"🎉 پیدایش کردی! هوش مصنوعی گاهی با اطمینان اشتباه می‌کند. همیشه چک کن.":"نه، این یکی درست است. دوباره بگرد! 🔍",ok?1:"bad")})}
    else{const s=STORY[topic].slice(0,short?3:5);add("b",(kid?"":"<small class=\"muted\">(با کلمه‌های سخت، چون نگفتی برای چه کسی است)</small><br>")+s.join(" "));
      say(el,"دقت سؤال: "+quality+(missing.length?" · می‌توانستی بگویی: "+missing.join("، "):" · 🎉 سؤال عالی! هرچه دقیق‌تر بپرسی، جواب بهتر می‌گیری."),!missing.length)}
  };
  el.querySelector(".send").onclick=send;inp.onkeydown=e=>{if(e.key==="Enter")send()};
});

// ================= On-screen Windows keyboard (English + Persian labels) =================
// Some systems leave e.code empty for clipboard shortcuts; fall back to the letter.
const codeOf=e=>e.code||(/^[a-z]$/i.test(e.key)?"Key"+e.key.toUpperCase():"");
const kbPairs=(en,fa)=>[...en].map((c,i)=>["Key"+c,c,fa[i]]);
const KB_ROWS=[
  [["Backquote","`",""],..."1234567890".split("").map(d=>["Digit"+d,d,"۰۱۲۳۴۵۶۷۸۹"[d]]),["Minus","-","-"],["Equal","=","="],["Backspace","⌫ Backspace","پاک کردن",2]],
  [["Tab","Tab ⇥","",1.5],...kbPairs("QWERTYUIOP","ضصثقفغعهخح"),["BracketLeft","[","ج"],["BracketRight","]","چ"],["Backslash","\\","پ",1.5]],
  [["CapsLock","Caps Lock","",1.8],...kbPairs("ASDFGHJKL","شسیبلاتنم"),["Semicolon",";","ک"],["Quote","'","گ"],["Enter","Enter ↵","",2.2]],
  [["ShiftLeft","⇧ Shift","",2.3],...kbPairs("ZXCVBNM","ظطزرذدئ"),["Comma",",","و"],["Period",".","."],["Slash","/","/"],["ShiftRight","⇧ Shift","",2.7]],
  [["ControlLeft","Ctrl","",1.4],["MetaLeft","⊞ Win","",1.4],["AltLeft","Alt","",1.4],["Space","Space","فاصله",6],["AltRight","Alt","",1.4],["ControlRight","Ctrl","",1.4],"ARROWS"]
];
const ARROW_INFO="کلیدهای جهت ← ↑ → ↓: نشانگر متن را جابجا می‌کنند، یا در بازی‌ها حرکت می‌دهند.";
const KB_INFO={
  Space:"Space (فاصله): بین کلمه‌ها فاصله می‌گذارد. بزرگ‌ترین کلید کیبورد!",
  Enter:"Enter: خط جدید می‌سازد، یا یعنی «تأیید، برو!».",
  Backspace:"Backspace: حرفِ قبل از نشانگر را پاک می‌کند.",
  ShiftLeft:"Shift: نگهش دار و یک حرف بزن = حرف بزرگ. با یک عدد = علامتِ روی آن (مثل ! یا @).",
  CapsLock:"Caps Lock: روشنش کنی همه‌ی حروف انگلیسی بزرگ می‌شوند. دوباره بزنی خاموش می‌شود.",
  Tab:"Tab: چند فاصله جلو می‌رود، یا به خانه‌ی بعدیِ یک فرم می‌پرد.",
  ControlLeft:"Ctrl: تنها کاری نمی‌کند. با یک حرف میانبر می‌سازد، مثل Ctrl + C برای کپی.",
  AltLeft:"Alt: با Shift با هم (Alt + Shift) زبان کیبورد را بین فارسی و انگلیسی عوض می‌کند.",
  MetaLeft:"کلید ویندوز ⊞: منوی Start را باز می‌کند. (این صفحه نمی‌تواند آن را بگیرد، چون مال خود ویندوز است.)",
  Backquote:"علامت ` (در فارسی با Shift: ÷)",
  ArrowLeft:ARROW_INFO,ArrowRight:ARROW_INFO,ArrowUp:ARROW_INFO,ArrowDown:ARROW_INFO
};
const kbFind=c=>KB_ROWS.flat().find(x=>Array.isArray(x)&&x[0]===c);
const kbInfo=(c,shift)=>{
  const k=kbFind(c),n=c.replace(/(Shift|Control|Alt)Right/,"$1Left");
  if(KB_INFO[c]||KB_INFO[n])return KB_INFO[c]||KB_INFO[n];
  if(c.startsWith("Key"))return shift?"Shift + "+k[1]+" = حرف بزرگ «"+k[1]+"» 💪":"حرف «"+k[1].toLowerCase()+"» · در فارسی: «"+k[2]+"» · با Shift: «"+k[1]+"»";
  if(c.startsWith("Digit"))return "عدد "+k[1]+" · در فارسی: "+k[2]+" · با Shift: یک علامت (مثل ! یا @)";
  return k?"علامت «"+k[1]+"»"+(k[2]&&k[2]!==k[1]?" · در فارسی: «"+k[2]+"»":""):"";
};
const kbLabel=c=>{const k=kbFind(c);return k?k[1]:{ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[c]||c};
// Draws the keyboard into host; returns helpers
const makeKb=host=>{
  const kb=document.createElement("div");
  kb.className="kb";kb.tabIndex=0;kb.setAttribute("role","application");kb.setAttribute("aria-label","کیبورد روی صفحه");
  const key=([code,en,fa,w=1])=>'<div class="key'+(w>1?" wide":"")+'" data-code="'+code+'" style="flex-grow:'+w+'"><span class="en">'+en+'</span>'+(fa?'<span class="fa">'+fa+'</span>':"")+'</div>';
  const arrows='<div class="arrows"><div class="key ar1" data-code="ArrowLeft">←</div><div class="ud"><div class="key ar1" data-code="ArrowUp">↑</div><div class="key ar1" data-code="ArrowDown">↓</div></div><div class="key ar1" data-code="ArrowRight">→</div></div>';
  kb.innerHTML='<div class="kb-hint">👆 اول روی کیبورد کلیک کن تا روشن شود</div>'+KB_ROWS.map(r=>'<div class="kb-row">'+r.map(k=>k==="ARROWS"?arrows:key(k)).join("")+'</div>').join("");
  host.append(kb);
  const get=c=>kb.querySelector('[data-code="'+c+'"]');
  const flash=(c,cls,ms=300)=>{const k=get(c);if(k){k.classList.add(cls);setTimeout(()=>k.classList.remove(cls),ms)}};
  kb.addEventListener("keyup",e=>{const k=get(codeOf(e));if(k)k.classList.remove("down")});
  kb.addEventListener("blur",()=>kb.querySelectorAll(".down").forEach(k=>k.classList.remove("down")));
  return {kb,get,flash};
};

// S2: press a real key, see it light up and learn what it does
document.querySelectorAll(".lab-keys").forEach(el=>{
  el.innerHTML='<div class="kb-wrap"></div><p class="msg-line" aria-live="polite">یک کلید روی کیبورد واقعی‌ات فشار بده، یا روی یک کلید اینجا کلیک کن.</p>';
  const K=makeKb(el.firstChild),seen=new Set();
  K.kb.addEventListener("keydown",e=>{const k=K.get(codeOf(e));if(!k)return;e.preventDefault();
    k.classList.add("down");seen.add(codeOf(e));say(el,kbInfo(codeOf(e),e.shiftKey)+"   ("+fa(seen.size)+" کلید امتحان کردی)")});
  K.kb.querySelectorAll(".key").forEach(k=>k.addEventListener("click",()=>{K.flash(k.dataset.code,"down");say(el,kbInfo(k.dataset.code,false))}));
});

// S2: the page lights a key, Radin finds it on his real keyboard
document.querySelectorAll(".lab-findkey").forEach(el=>{
  const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  const LV=[
    ()=>shuffle([..."ASDFGHJKLQWERTYUIOPZXCVBNM"]).slice(0,10).map(c=>["Key"+c,false]),
    ()=>shuffle(["Space","Enter","Backspace","ShiftLeft","Tab","CapsLock","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]).map(c=>[c,false]),
    ()=>[..."RADIN"].map(c=>["Key"+c,true])
  ];
  el.innerHTML='<div class="row"><button data-lv="0">۱. حروف</button><button data-lv="1">۲. کلیدهای ویژه</button><button data-lv="2">۳. Shift + حرف</button></div><div class="big target-text" aria-live="polite">؟</div><div class="kb-wrap"></div><p class="msg-line" aria-live="polite">یک مرحله را انتخاب کن.</p>';
  const K=makeKb(el.querySelector(".kb-wrap")),T=el.querySelector(".target-text");
  let list=[],i=0,lv=0,start=0,wrong=0,typed="";
  const clear=()=>K.kb.querySelectorAll(".target").forEach(k=>k.classList.remove("target"));
  const show=()=>{clear();const [c,sh]=list[i];K.get(c).classList.add("target");
    if(sh){K.get("ShiftLeft").classList.add("target");K.get("ShiftRight").classList.add("target")}
    T.textContent=(sh?"Shift + ":"")+kbLabel(c);say(el,"کلید زرد را روی کیبورد واقعی‌ات پیدا کن و فشار بده! ("+fa(i+1)+" از "+fa(list.length)+")"+(typed?"   نوشتی: "+typed:""))};
  el.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;list=LV[lv]();i=0;wrong=0;typed="";start=performance.now();show();K.kb.focus()});
  K.kb.addEventListener("keydown",e=>{
    if(!K.get(codeOf(e)))return;e.preventDefault();K.get(codeOf(e)).classList.add("down");
    if(i>=list.length||!list.length)return;
    const [c,sh]=list[i];
    if(/^Shift/.test(codeOf(e))&&sh)return; // holding Shift on the way to the letter
    const ok=(codeOf(e)===c||(c==="ShiftLeft"&&codeOf(e)==="ShiftRight"))&&(!sh||e.shiftKey);
    if(!ok){wrong++;K.flash(codeOf(e),"bad");
      say(el,sh&&codeOf(e)===c?"تقریباً! Shift را نگه دار و همزمان «"+kbLabel(c)+"» را بزن.":"این «"+kbLabel(codeOf(e))+"» بود. دنبال «"+T.textContent+"» بگرد!","bad");return}
    K.flash(c,"ok");if(sh)typed+=kbLabel(c);i++;
    if(i<list.length){show();return}
    clear();T.textContent="🏆";
    const secs=Math.round((performance.now()-start)/1000);
    say(el,(lv===2?"🎉 اسمت را با حروف بزرگ نوشتی: "+typed+"! ":"🎉 همه را پیدا کردی! ")+fa(list.length)+" کلید در "+fa(secs)+" ثانیه، "+fa(wrong)+" اشتباه.",1);
  });
});

// S4: practise keyboard shortcuts (Ctrl + letter)
document.querySelectorAll(".lab-shortcut").forEach(el=>{
  const SC=[["KeyC","کپی"],["KeyV","پیست"],["KeyZ","برگرداندن"],["KeyB","پررنگ"],["KeyS","ذخیره"],["KeyA","انتخاب همه"]];
  el.innerHTML='<div class="row sc-list">'+SC.map((s,j)=>'<button data-j="'+j+'"><span class="en">Ctrl + '+kbLabel(s[0])+'</span><br><small>'+s[1]+'</small></button>').join("")+'</div><div class="big target-text" aria-live="polite"></div><div class="kb-wrap"></div><p class="msg-line" aria-live="polite"></p>';
  const K=makeKb(el.querySelector(".kb-wrap")),T=el.querySelector(".target-text"),btns=[...el.querySelectorAll("[data-j]")],done=new Set();let cur=0;
  const show=()=>{K.kb.querySelectorAll(".target").forEach(k=>k.classList.remove("target"));
    K.get("ControlLeft").classList.add("target");K.get("ControlRight").classList.add("target");K.get(SC[cur][0]).classList.add("target");
    btns.forEach((b,j)=>b.classList.toggle("sel",j===cur));
    T.textContent="Ctrl + "+kbLabel(SC[cur][0]);say(el,"Ctrl را نگه دار و همزمان «"+kbLabel(SC[cur][0])+"» را بزن تا "+SC[cur][1]+" کنی.")};
  btns.forEach(b=>b.onclick=()=>{cur=+b.dataset.j;show();K.kb.focus()});
  K.kb.addEventListener("keydown",e=>{
    if(!K.get(codeOf(e)))return;e.preventDefault();K.get(codeOf(e)).classList.add("down");
    if(/^Control/.test(codeOf(e)))return;
    if(codeOf(e)===SC[cur][0]&&e.ctrlKey){
      done.add(cur);btns[cur].classList.add("ok");K.flash(codeOf(e),"ok");
      if(done.size===SC.length){say(el,"🎉 همه‌ی ۶ میانبر جادویی را بلدی! اینجا یک تمرین بود؛ در Word همین کلیدها واقعاً کار می‌کنند.",1);return}
      say(el,"✅ آفرین! Ctrl + "+kbLabel(codeOf(e))+" یعنی «"+SC[cur][1]+"».",1);
      cur=SC.findIndex((s,j)=>!done.has(j));setTimeout(show,900);
    }else say(el,e.ctrlKey?"این Ctrl + "+kbLabel(codeOf(e))+" بود. دنبال «"+T.textContent+"» بگرد!":"یادت نرود: اول Ctrl را نگه دار!","bad");
  });
  show();
});
