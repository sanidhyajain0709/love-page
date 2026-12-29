const r=["Because you stayed.","Because your love feels honest and safe.","Because you care for me in the smallest ways.","Because your loyalty never made me wonder.","Because you make me happy without even trying.","Because your arms are where I find peace.","Because you are you, and that is everything."];
let i=0;
document.querySelectorAll('.card3d').forEach(c=>c.onclick=()=>c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true'));
const s=['🌹','😘','❤️','💖','💕','💘','🥰','🧸','🎀','✨','💋','🌸'];
document.querySelectorAll('.rain').forEach(b=>{for(let n=0;n<(b.parentElement===document.body?110:45);n++){const e=document.createElement('i');e.textContent=s[n%s.length];e.style.cssText=`left:${(n*37)%97}%;font-size:${1+n%4*.3}rem;animation-duration:${7+n%6}s;animation-delay:-${(n*.618%1)*(7+n%6)}s`;b.append(e)}});
const openCard=()=>{document.getElementById('fold').classList.add('open');document.querySelector('.paper').inert=false};
document.getElementById('front').onclick=openCard;
document.getElementById('front').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCard()}};
const $=q=>document.querySelector(q);
const show=page=>{$('#pop').hidden=true;$('#intro').hidden=page!=='intro';$('main').hidden=page!=='main';$('#memories').hidden=page!=='memories';scrollTo(0,0)};
document.querySelectorAll('.mail').forEach((m,n)=>m.onclick=()=>{
if(n===0)return show('main');
if(n===1)return show('memories');
$('#big').textContent=n===2?'🤗':'🫂';
$('#msg').textContent=n===2?'A virtual hug, covered in kisses, just for you 😘':'The hugest hug from me. I am holding you tight ❤️';
$('#intro').hidden=true;$('#pop').hidden=false;$('#pop .back').focus()});
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show('intro'));
document.getElementById('btn').onclick=e=>{document.getElementById('why').textContent=r[i];i=(i+1)%r.length;e.target.textContent="Tell me another"};
