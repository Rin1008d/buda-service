(function(){
"use strict";
var TEL="+375 29 843-77-37",D=document;
D.documentElement.classList.add("js");
D.getElementById("yr").textContent=new Date().getFullYear();

/* Статус «открыто/закрыто» по времени Беларуси */
function status(){
  var h;try{h=+new Intl.DateTimeFormat("ru-RU",{hour:"numeric",hour12:false,timeZone:"Europe/Minsk"}).format(new Date())}catch(e){h=new Date().getHours()}
  var open=h>=8&&h<19;
  D.getElementById("dot").className="dot"+(open?"":" off");
  D.getElementById("status").textContent=open?"Сейчас открыто, работаем до 19:00":"Сейчас закрыто, работаем с 8:00 до 19:00. Напишите в Telegram";
}
status();setInterval(status,60000);

/* Плавное появление блоков */
var els=D.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(el){io.observe(el)});
}else els.forEach(function(el){el.classList.add("in")});

/* Бот-консультант (по ключевым словам) */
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
var cb=D.getElementById("cb"),ci=D.getElementById("ci"),chips=D.getElementById("chips");
function add(t,c,h){var d=D.createElement("div");d.className="m "+c;h?d.innerHTML=t:d.textContent=t;cb.appendChild(d);cb.scrollTop=cb.scrollHeight}
function reply(q){
  var s=q.toLowerCase().replace(/ё/g,"е");
  for(var i=0;i<KB.length;i++)for(var j=0;j<KB[i][1].length;j++)if(s.indexOf(KB[i][1][j])>-1)return KB[i][2];
  if(/привет|здравств|добр/.test(s))return"Здравствуйте! Выберите вопрос ниже или напишите свой.";
  return"Точного ответа у меня нет, лучше уточнить у мастера."+CT;
}
function ask(q){q=q.trim();if(!q)return;add(q,"u");setTimeout(function(){add(reply(q),"b",true)},350)}
KB.forEach(function(k){var b=D.createElement("button");b.type="button";b.textContent=k[0];b.onclick=function(){ask(k[0])};chips.appendChild(b)});
add("Здравствуйте! Я помогу с вопросами о ремонте. Выберите вопрос ниже или напишите свой.","b");
D.getElementById("cf").addEventListener("submit",function(e){e.preventDefault();var v=ci.value;ci.value="";ask(v)});
})();
