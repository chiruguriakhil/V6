
let currentQuote=0;
let brideName='';

const quotes=[
`Love is patient and kind.<br>Marriage is built on trust.<br>God stands at the center.<br>Faith strengthens our bond.<br>Prayer guides our hearts.<br>Commitment defines us.<br>Forever is our promise.`,
`Marriage is sacred.<br>Love is divine.<br>God joins our souls.<br>Respect builds our home.<br>Trust protects us.<br>Faith unites us.<br>We walk together.`,
`Two hearts become one.<br>God blesses our union.<br>Love grows daily.<br>Marriage is holy.<br>Prayer sustains us.<br>Promises are eternal.<br>We are one.`
];

function goToPage(n){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById('page'+n).classList.add('active');
}

function nextQuote(){
 if(currentQuote<quotes.length){
  document.getElementById('quoteBox').innerHTML=quotes[currentQuote++];
 } else {
  goToPage(3);
 }
}

function showLock(){
 document.getElementById('lockPopup').style.display='flex';
}

function unlock(){
 if(document.getElementById('lockPass').value==='7'){
  document.getElementById('lockPopup').style.display='none';
 }
}

function saveBride(){
 brideName=document.getElementById('brideName').value||'My Love';
 document.getElementById('certificateText').innerHTML=`
 Today, I’m not just giving you my hand; I’m giving you my whole heart, trusting that God led me straight to you.<br><br>
 We’ve found a love that feels like coming home, a beautiful gift from Jesus that we promise to protect every single day.<br><br>
 I promise to see you the way Christ sees us—with endless grace, a soft heart, and a love that never gives up.<br><br>
 From this moment on, your joy is my joy, and your burdens are mine to carry alongside you, just as the Lord intended.<br><br>
 We aren’t just starting a marriage; we’re building a sanctuary where we can grow closer to each other and closer to God.<br><br>
 Through the quiet mornings and the loudest storms, I vow to be your constant, anchored by the love that Jesus poured into us.<br><br>
 "I have found the one whom my soul loves," and I promise to choose you, cherish you, and honor you in every season.<br><br>
 Let’s build a life that reflects God’s kindness, where our laughter is loud, our forgiveness is quick, and our devotion is deep.<br><br>
 I give you my yesterday, my today, and all of my tomorrows, knowing that what God has joined, nothing can ever tear apart.<br><br>
 Hand in hand, we step into this future, two imperfect people made perfect for each other through His incredible grace.<br><br>
 — Akhil & ${brideName}
 `;
 goToPage(5);
}

function emojiRain(e){
 for(let i=0;i<25;i++){
  let s=document.createElement('span');
  s.innerText=e;
  s.style.position='fixed';
  s.style.left=Math.random()*100+'%';
  s.style.top='0';
  document.body.appendChild(s);
  s.animate([{top:'0px'},{top:'100vh'}],{duration:2000});
  setTimeout(()=>s.remove(),2000);
 }
}

for(let i=0;i<20;i++){
 let f=document.createElement('span');
 f.innerText='🌸';
 f.style.left=Math.random()*100+'%';
 f.style.animationDuration=10+Math.random()*10+'s';
 document.querySelector('.flowers').appendChild(f);
}
