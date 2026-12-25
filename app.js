const stories=[['ಪಟ್ಟನಾಯಕನಹಳ್ಳಿ','ಊರು'],['ಸೀಬಿ ನರಸಿಂಹ ದೇವಸ್ಥಾನ','ದೇವಸ್ಥಾನ'],['BMTC ಬಸ್‌ಗಳು','ಇತರೆ'],['ಕ್ಯಾದಿಗುಂಟೆ ರಂಗನಾಥ ಸ್ವಾಮಿ','ದೇವಸ್ಥಾನ'],['ಮಧುಗಿರಿ ಕೋಟೆ','ಕೋಟೆ'],['ಶಿರಾ ಇತಿಹಾಸ + ರಂಗನಾಥಪುರ','ಊರು'],['ಅಯ್ಯಪ್ಪ · ಶಬರಿಮಲೆ','ದೇವಸ್ಥಾನ'],['ಬರಗೂರು','ಊರು'],['ದೇವರಾಯನದುರ್ಗ','ದೇವಸ್ಥಾನ']];
const $=id=>document.getElementById(id),box=$('box');
function show(f){$('grid').replaceChildren(...stories.map(([t,c],i)=>{if(f!=='ಎಲ್ಲಾ'&&f!==c)return'';
const b=document.createElement('button');b.className='card';b.innerHTML=`<img src="covers/0${i+1}.jpg" alt="" loading="lazy"><b>${t}</b>`;
b.onclick=()=>{box.querySelector('img').src=`covers/0${i+1}.jpg`;box.querySelector('h3').textContent=t;box.showModal()};
b.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*18}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*12}deg)`};
b.onpointerleave=()=>b.style.transform='';return b}).filter(Boolean))}
for(const f of ['ಎಲ್ಲಾ','ದೇವಸ್ಥಾನ','ಊರು','ಕೋಟೆ','ಇತರೆ']){const b=document.createElement('button');b.className='btn'+(f==='ಎಲ್ಲಾ'?'':' ghost');b.textContent=f;b.onclick=()=>{for(const x of $('filters').children)x.classList.toggle('ghost',x!==b);show(f)};$('filters').append(b)}
show('ಎಲ್ಲಾ');$('close').onclick=()=>box.close();
let step=0;const sets=document.querySelectorAll('fieldset');
function message(){let s='ನಮಸ್ಕಾರ SMART SPARK! ನಮಗೆ '+$('type').value+' ಬಗ್ಗೆ ಒಂದು reel ಬೇಕು.';for(const [id,l] of [['name','ಹೆಸರು'],['place','ಸ್ಥಳ'],['details','ವಿವರ']]){const v=$(id).value.trim();if(v)s+=`\n${l}: ${v}`}$('preview').textContent=s;return s}
function go(n){step=n;sets.forEach((s,i)=>s.hidden=i!==n);$('back').hidden=!n;$('next').textContent=n===2?'Message copy ಮಾಡಿ':'ಮುಂದೆ';$('status').textContent=''}
$('form').oninput=message;$('back').onclick=()=>go(step-1);
$('form').onsubmit=async e=>{e.preventDefault();if(step<2)return go(step+1);try{await navigator.clipboard.writeText(message());$('status').textContent='Copy ಆಯಿತು. Instagram DM ನಲ್ಲಿ paste ಮಾಡಿ.'}catch{$('status').textContent='Message select ಮಾಡಿ copy ಮಾಡಿ.'}};
message();
