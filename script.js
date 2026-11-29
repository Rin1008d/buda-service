(function(){
"use strict";
var D=document,TEL="+375 29 843-77-37",$=function(i){return D.getElementById(i)};
D.documentElement.classList.add("js");
$("yr").textContent=new Date().getFullYear();

/* Статус работы по времени Беларуси */
function status(){
  var h;try{h=+new Intl.DateTimeFormat("ru-RU",{hour:"numeric",hour12:false,timeZone:"Europe/Minsk"}).format(new Date())}catch(e){h=new Date().getHours()}
  var open=h>=8&&h<19;
  $("dot").className="dot"+(open?"":" off");
  $("status").textContent=open?"Сейчас открыто, работаем до 19:00":"Сейчас закрыто. Работаем с 8:00 до 19:00";
}
status();setInterval(status,60000);

/* Появление блоков */
var els=D.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(el){io.observe(el)});
}else els.forEach(function(el){el.classList.add("in")});

/* Прогресс прокрутки, тень шапки, подсветка раздела */
var prog=$("prog"),bar=$("top-bar"),links=[].slice.call(D.querySelectorAll("#menu a[href^='#']"));
var secs=links.map(function(a){return D.querySelector(a.getAttribute("href"))});
function onScroll(){
  var y=window.scrollY,max=D.documentElement.scrollHeight-innerHeight;
  prog.style.width=(max>0?y/max*100:0)+"%";bar.classList.toggle("sc",y>8);
  var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  links.forEach(function(a,i){a.classList.toggle("on",i===cur)});
}
addEventListener("scroll",onScroll,{passive:true});onScroll();

/* Мобильное меню */
var burger=$("burger"),menu=$("menu");
function setMenu(o){menu.classList.toggle("open",o);burger.classList.toggle("open",o);burger.setAttribute("aria-expanded",o)}
burger.onclick=function(){setMenu(!menu.classList.contains("open"))};
menu.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});

/* Бот-консультант: всплывающее окно */
var T='<a href="tel:+375298437737">'+TEL+'</a>',G='<a href="https://t.me/+375298437737" target="_blank" rel="noopener">Telegram</a>';
var CT=" Лучше связаться с мастером: "+T+" или "+G+".";
var KB=[
 ["Какую технику ремонтируете?",["техник","марк","ремонтир","холодил","морозил","стирал","машин","оборудован","витрин"],"Ремонтируем холодильники, холодильное оборудование и стиральные машины всех марок."],
 ["Сколько стоит ремонт?",["цен","стоит","стоимост","сколько","прайс","дорого","дешев"],"Цены в среднем сегменте и меняются: зависят от техники, модели и поломки, а запчасти дорожают и дешевеют. Точную цену называет мастер."+CT],
 ["Есть гарантия?",["гарант"],"Да, гарантия на работы есть. Для каждой техники она своя, срок мастер называет заранее."+CT],
 ["Где работаете?",["где","район","город","адрес","гомел","буд","кошел","приед","выезд"],"Работаем в Буда-Кошелёво, Кошелёвском районе и Гомеле."+CT],
 ["Время работы",["врем","график","часы","работает","до скольки","во сколько","открыт","выходн"],"Работаем с 8:00 до 19:00."],
 ["Диагностика",["диагност","быстр","срок","скоро","когда"],"Диагностика быстрая: определяем причину поломки и согласуем цену ремонта."+CT],
 ["Как связаться?",["связ","телефон","номер","позвон","телег","tg","тг","написать","контакт","заказать","вызвать"],"Телефон и Telegram: "+T+". Работаем с 8:00 до 19:00."]
];
var fab=$("fab"),cw=$("cw"),cb=$("cb"),ci=$("ci"),chips=$("chips"),tip=$("tip"),started=false;
function add(t,c,h){var d=D.createElement("div");d.className="m "+c;h?d.innerHTML=t:d.textContent=t;cb.appendChild(d);cb.scrollTop=cb.scrollHeight;return d}
function reply(q){
  var s=q.toLowerCase().replace(/ё/g,"е");
  for(var i=0;i<KB.length;i++)for(var j=0;j<KB[i][1].length;j++)if(s.indexOf(KB[i][1][j])>-1)return KB[i][2];
  if(/привет|здравств|добр/.test(s))return"Здравствуйте! Выберите вопрос ниже или напишите свой.";
  return"Точного ответа у меня нет, лучше уточнить у мастера."+CT;
}
function ask(q){
  q=q.trim();if(!q)return;add(q,"u");
  var t=add("<i></i><i></i><i></i>","b t",true);
  setTimeout(function(){t.remove();add(reply(q),"b",true)},700);
}
KB.forEach(function(k){var b=D.createElement("button");b.type="button";b.textContent=k[0];b.onclick=function(){ask(k[0])};chips.appendChild(b)});
function chat(o){
  cw.classList.toggle("open",o);fab.classList.toggle("open",o);fab.setAttribute("aria-expanded",o);tip.classList.remove("show");fab.classList.add("seen");
  if(o){
    if(!started){started=true;var t=add("<i></i><i></i><i></i>","b t",true);setTimeout(function(){t.remove();add("Здравствуйте! Я помогу с вопросами о ремонте. Выберите вопрос ниже или напишите свой.","b")},600)}
    setTimeout(function(){ci.focus({preventScroll:true})},350);
  }
}
fab.onclick=function(){chat(!cw.classList.contains("open"))};
$("cx").onclick=function(){chat(false)};
tip.onclick=function(){chat(true)};
addEventListener("keydown",function(e){if(e.key==="Escape"){chat(false);setMenu(false)}});
$("cf").addEventListener("submit",function(e){e.preventDefault();var v=ci.value;ci.value="";ask(v)});
/* Подсказка у кнопки чата через несколько секунд */
setTimeout(function(){if(!cw.classList.contains("open")&&!fab.classList.contains("seen"))tip.classList.add("show")},5000);
setTimeout(function(){tip.classList.remove("show")},14000);
})();
