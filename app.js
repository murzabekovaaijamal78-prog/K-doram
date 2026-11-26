"use strict";
/* ===== Данные: [название, рус., год, категория, жанры, напряжение, сюжет, особенность/герои, цвет, постер(URL, необязательно)] =====
   Чтобы показать настоящий постер, вставьте URL изображения в последнее поле. Без него показывается стильная заглушка. */
const D = [
["Weak Hero Class 1","Слабый герой, класс 1",2022,"school","Школа, экшен",4,"Отличник Ён Си Ын с помощью ума и расчёта противостоит школьному насилию.","Главная особенность: стратегия вместо силы.","#1d4ed8"],
["Pyramid Game","Игра в пирамиду",2024,"school","Школа, триллер",5,"В школе для девочек голосование определяет «жертву» — класс пирамиды решает чью-то судьбу.","Главная особенность: социальная система травли.","#7f1d1d"],
["Study Group","Учебная группа",2025,"school","Школа, экшен",4,"Школьник создаёт учебную группу, чтобы противостоять школьным группировкам и несправедливости.","Главная особенность: сила коллектива.","#0f766e"],
["Night Has Come","Пришла ночь",2023,"school","Школа, триллер",4,"Школьники оказываются втянуты в опасную игру, где каждое решение имеет цену.","Главная особенность: давление выбора.","#312e81"],
["Extracurricular","Внеклассные занятия",2020,"school","Школа, криминал",4,"Отличник из примерной семьи втягивается в подпольный криминальный бизнес.","Главная особенность: двойная жизнь школьника.","#4c1d95"],
["Beyond Evil","За гранью зла",2021,"detective","Детектив, триллер",5,"Два детектива расследуют серию убийств в городе Мандже, связанную с делом 20-летней давности.","Герои: Ли Дон Шик и Хан Чжу Вон.","#991b1b"],
["Signal","Сигнал",2016,"detective","Детектив, фантастика",5,"Через старую рацию детектив из 2015 года общается с полицейским из 1989-го, и вместе они раскрывают дела.","Герои: Пак Хэ Ён, Ли Чже Хан, Ча Су Хён.","#0369a1"],
["Stranger","Тайный лес",2017,"detective","Детектив, политический",5,"Прокурор Хван Ши Мок, почти лишённый эмоций, и детектив Хан Ё Джин расследуют убийство и коррупцию.","Герои: Хван Ши Мок и Хан Ё Джин.","#14532d"],
["Mouse","Мышь",2021,"detective","Детектив, мистика",5,"Полицейский начинает охоту на серийного убийцу, а правда о «психопатах от рождения» оказывается страшнее.","Герои: Чон Ба Ым и Ко Му Чхи.","#9a3412"],
["The Good Detective","Хороший детектив",2020,"detective","Детектив, драма",3,"Опытный детектив и молодой напарник раскрывают дела в одном полицейском участке.","Герои: Ким Гын Хо и О Чжи Хёк.","#475569"],
["Through the Darkness","Сквозь тьму",2022,"detective","Криминал, драма",4,"Первые профайлеры Кореи 1990-х пытаются понять психологию убийц.","Герои: Сон Ха Ён и Ким Нам Гиль.","#1e293b"],
["My Name","Моё имя",2021,"agent","Экшен, криминал",5,"Дочь убитого отца вступает в банду и внедряется в полицию, чтобы найти убийцу.","Главная особенность: мотив мести и двойная личность.","#be123c"],
["The Veil","Вуаль",2021,"agent","Шпионаж, триллер",4,"Агент разведки ищет предателя после операции, обернувшейся катастрофой.","Главная особенность: охота на двойного агента.","#334155"],
["Moving","Движение",2023,"agent","Фантастика, экшен",5,"Дети с суперспособностями и их родители с засекреченным прошлым оказываются в центре заговора.","Главная особенность: суперсилы и секреты родителей.","#0891b2"],
["Vagabond","Вагабонд",2019,"agent","Шпионаж, экшен",5,"Каскадёр расследует гибель племянника в авиакатастрофе и выходит на заговор.","Главная особенность: большая международная интрига.","#a16207"],
["Healer","Целитель",2014,"agent","Экшен, детектив",4,"Ночной курьер-«целитель» берётся за опасные задания и раскрывает тайну прошлого.","Главная особенность: тайная личность героя.","#065f46"],
["Taxi Driver","Таксист",2021,"agent","Экшен, криминал",4,"Тайная служба такси помогает жертвам, которым не помогла система правосудия.","Главная особенность: частное возмездие.","#ca8a04"],
["Flower of Evil","Цветок зла",2020,"psycho","Триллер, драма",5,"Муж скрывает своё прошлое, а жена-детектив начинает подозревать, что он не тот, за кого себя выдаёт.","Главная особенность: брак как расследование.","#6b21a8"],
["Save Me","Спаси меня",2017,"psycho","Триллер, драма",4,"Семья пытается вырвать девушку из религиозной секты.","Главная особенность: психологическое давление секты.","#7c2d12"],
["The King of Pigs","Король свиней",2022,"psycho","Триллер, драма",5,"Двое взрослых мстят обидчикам из школьного прошлого.","Главная особенность: месть через годы.","#450a0a"],
["Blind","Слепой",2022,"psycho","Триллер, детектив",5,"Детектив, потерявший зрение, и бывший полицейский охотятся на убийцу.","Главная особенность: расследование без зрения.","#1e3a8a"],
["The Glory","Слава",2022,"psycho","Триллер, драма",5,"Женщина годами готовит месть тем, кто мучил её в школе.","Главная особенность: холодный план мести.","#164e63"]
].map((a,i)=>({id:i,t:a[0],ru:a[1],y:a[2],c:a[3],g:a[4],n:a[5],d:a[6],x:a[7],col:a[8],img:a[9]||""}));

const CATS={all:"Все",school:"Школа",detective:"Детектив",agent:"Тайные агенты",psycho:"Психологический триллер"};
const BTN={school:"Подробнее",detective:"Раскрыть дело",agent:"Узнать больше",psycho:"Подробнее"};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const state={cat:"all",q:"",sort:"",min:0};
let favs=[];
try{favs=JSON.parse(localStorage.getItem("favs")||"[]")}catch(e){favs=[]}
const saveFavs=()=>{try{localStorage.setItem("favs",JSON.stringify(favs))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ===== Карточки ===== */
function card(d){
  const poster=d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" onerror="this.remove()">`:"";
  return `<article class="card rv" data-id="${d.id}">
    <div class="poster" style="--c1:${d.col}">${poster}<span>${esc(d.t)}</span></div>
    <div class="cb"><h3>${esc(d.t)}</h3><div class="meta">${esc(d.ru)} • ${d.y} • ${esc(d.g)}</div>
    <div class="tn" title="Напряжение ${d.n} из 5">${"●".repeat(d.n)}${"○".repeat(5-d.n)}</div>
    <p>${esc(d.d)}</p>
    <div class="row"><button class="btn more">${BTN[d.c]}</button>
    <button class="fav ${favs.includes(d.id)?"on":""}" aria-label="В избранное">${favs.includes(d.id)?"♥":"♡"}</button></div></div></article>`;
}
function list(){
  let r=D.filter(d=>{
    const q=state.q.toLowerCase();
    return (state.cat==="all"||d.c===state.cat)&&d.n>=state.min&&(!q||(d.t+d.ru+d.g).toLowerCase().includes(q));
  });
  if(state.sort==="new")r.sort((a,b)=>b.y-a.y);
  if(state.sort==="old")r.sort((a,b)=>a.y-b.y);
  return r;
}
function render(){
  const r=list();
  $$(".grid[data-cat]").forEach(g=>{
    const items=r.filter(d=>d.c===g.dataset.cat);
    g.innerHTML=items.map(card).join("");
    g.parentElement.hidden=!items.length;
  });
  $("#empty").hidden=r.length>0;
  renderFavs();observe();
}
function renderFavs(){
  const items=D.filter(d=>favs.includes(d.id));
  $("#favGrid").innerHTML=items.map(card).join("");
  $("#count").textContent=items.length;
  $("#favEmpty").hidden=items.length>0;
  $("#mine").hidden=false;
}
function toggleFav(id){
  favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
  saveFavs();render();
}

/* ===== Фильтры и поиск ===== */
$("#chips").innerHTML=Object.entries(CATS).map(([k,v])=>`<button class="chip ${k==="all"?"on":""}" data-k="${k}">${v}</button>`).join("");
$("#chips").addEventListener("click",e=>{
  const b=e.target.closest(".chip");if(!b)return;
  state.cat=b.dataset.k;$$(".chip").forEach(c=>c.classList.toggle("on",c===b));render();
});
$("#q").addEventListener("input",e=>{state.q=e.target.value.trim();render()});
$("#sort").addEventListener("change",e=>{state.sort=e.target.value;render()});
$("#tens").addEventListener("change",e=>{state.min=+e.target.value;render()});
$("#searchBtn").addEventListener("click",()=>{$("#catalog").scrollIntoView();$("#q").focus()});

/* ===== Клики по карточкам и модальное окно ===== */
document.addEventListener("click",e=>{
  const c=e.target.closest(".card");if(!c)return;
  const id=+c.dataset.id;
  if(e.target.closest(".fav"))toggleFav(id);
  else if(e.target.closest(".more"))openModal(D[id]);
});
function openModal(d){
  $("#mbody").innerHTML=`<h2>${esc(d.t)}</h2><p class="meta">${esc(d.ru)} • ${d.y} • ${esc(d.g)}</p>
  <p class="tn">Напряжение: ${"●".repeat(d.n)}${"○".repeat(5-d.n)}</p><p>${esc(d.d)}</p><p class="meta">${esc(d.x)}</p>`;
  $("#modal").hidden=false;
}
const closeModal=()=>{$("#modal").hidden=true};
$("#close").addEventListener("click",closeModal);
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

/* ===== Навигация ===== */
$("#burger").addEventListener("click",()=>$("#menu").classList.toggle("open"));
$("#menu").addEventListener("click",()=>$("#menu").classList.remove("open"));
$("#top").addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
addEventListener("scroll",()=>{
  $("#nav").classList.toggle("solid",scrollY>40);
  $("#top").classList.toggle("show",scrollY>500);
},{passive:true});
$("#year").textContent=new Date().getFullYear();

/* ===== Анимация появления ===== */
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1}):null;
function observe(){$$(".rv:not(.in)").forEach(el=>io?io.observe(el):el.classList.add("in"))}

/* ===== Доска расследований ===== */
const CLUES=[
["Фото в коридоре","На снимке видна тень человека у шкафчиков после уроков."],
["Красная нить","Эта нить связывает старую записку с последним днём наблюдений."],
["Записка","«Не верь тому, кто слишком много улыбается»."],
["Дело №7","Свидетели описывают разные версии одного и того же вечера."],
["Ключ","Ключ подходит к замку, которым давно никто не пользуется."]
];
$("#wall").innerHTML=CLUES.map((c,i)=>`<div class="clue" style="--r:${(i%2?2:-2)-i%3}deg" tabindex="0"><b>${c[0]}</b>Нажми, чтобы прочитать<div class="note">${c[1]}</div></div>`).join("");
$("#wall").addEventListener("click",e=>{const c=e.target.closest(".clue");if(c)c.classList.toggle("open")});

/* ===== Случайное вымышленное дело ===== */
const CASES=[
{t:"Дело о пропавшем ключе от архива",cl:["Ключ нашли в кармане дежурного.","Камера в 22:00 показала человека в синем шарфе.","Журнал посещений исправлен чужой рукой."],s:["Дежурный","Библиотекарь","Курьер"],a:1},
{t:"Дело о ночном звонке",cl:["Звонок поступил из закрытого офиса.","На столе остался недопитый чай.","Охранник уснул раньше обычного."],s:["Охранник","Бухгалтер","Уборщик"],a:2},
{t:"Дело о сорванной афише",cl:["Афиша порвана снизу вверх.","На полу капли краски цвета индиго.","Один из учеников пришёл с чистыми руками."],s:["Староста","Художник","Новичок"],a:0}
];
$("#caseBtn").addEventListener("click",()=>{
  const c=CASES[Math.floor(Math.random()*CASES.length)],box=$("#caseBox");
  box.hidden=false;
  box.innerHTML=`<h3>${c.t}</h3><ul>${c.cl.map(x=>`<li>${x}</li>`).join("")}</ul><p><b>Кто виновен?</b></p>`+
  c.s.map((s,i)=>`<button class="opt" data-i="${i}">${s}</button>`).join("")+`<p id="verdict"></p>`;
  box.onclick=e=>{const b=e.target.closest(".opt");if(!b)return;
    $$(".opt",box).forEach(o=>o.disabled=true);
    const ok=+b.dataset.i===c.a;b.classList.add(ok?"good":"bad");
    $$(".opt",box)[c.a].classList.add("good");
    $("#verdict",box).textContent=ok?"Верно: улики сходятся.":"Не совпало. Правильный ответ подсвечен, попробуй новое дело.";};
});

/* ===== Тест ===== */
const Q=[
["Что тебя больше всего интересует?",["Школьные тайны","Раскрытие преступлений","Секретные операции","Психологические игры"]],
["Как ты действуешь в опасной ситуации?",["Пытаюсь понять мотивы других","Ищу доказательства","Действую быстро","Анализирую происходящее"]],
["Какой сюжет тебе ближе?",["Борьба за справедливость","Загадочное убийство","Тайная миссия","Сложная психологическая игра"]],
["Что для тебя важнее?",["Справедливость","Правда","Свобода","Доверие"]],
["Какой финал тебе нравится?",["Победа справедливости","Разоблачение преступников","Неожиданное раскрытие тайны","Финал, который заставляет задуматься"]]
];
const CK=["school","detective","agent","psycho"];
const REC={school:"Weak Hero Class 1",detective:"Signal",agent:"My Name",psycho:"The Glory"};
let qi=0,score={school:0,detective:0,agent:0,psycho:0};
function quiz(){
  const box=$("#quizBox");
  if(qi>=Q.length){
    const w=CK.reduce((a,b)=>score[b]>score[a]?b:a);
    const d=D.find(x=>x.t===REC[w]);
    box.innerHTML=`<h3>Твоя дорама: ${esc(d.t)}</h3><p>${esc(d.d)}</p><button class="btn" id="again">Пройти заново</button>`;
    $("#again").onclick=()=>{qi=0;score={school:0,detective:0,agent:0,psycho:0};quiz()};
    return;
  }
  box.innerHTML=`<p class="meta">Вопрос ${qi+1} из ${Q.length}</p><h3>${Q[qi][0]}</h3>`+
  Q[qi][1].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("");
}
$("#quizBox").addEventListener("click",e=>{
  const b=e.target.closest(".opt");if(!b)return;
  score[CK[+b.dataset.i]]++;qi++;quiz();
});

/* ===== Старт ===== */
try{render();quiz()}catch(err){console.error(err)}