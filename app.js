const stories=[['ಪಟ್ಟನಾಯಕನಹಳ್ಳಿ','ಊರು'],['ಸೀಬಿ ನರಸಿಂಹ ದೇವಸ್ಥಾನ','ದೇವಸ್ಥಾನ'],['BMTC ಬಸ್‌ಗಳು','ಇತರೆ'],['ಕ್ಯಾದಿಗುಂಟೆ ರಂಗನಾಥ ಸ್ವಾಮಿ','ದೇವಸ್ಥಾನ'],['ಮಧುಗಿರಿ ಕೋಟೆ','ಕೋಟೆ'],['ಶಿರಾ ಇತಿಹಾಸ + ರಂಗನಾಥಪುರ','ಊರು'],['ಅಯ್ಯಪ್ಪ · ಶಬರಿಮಲೆ','ದೇವಸ್ಥಾನ'],['ಬರಗೂರು','ಊರು'],['ದೇವರಾಯನದುರ್ಗ','ದೇವಸ್ಥಾನ']];
const $=id=>document.getElementById(id);
function show(f){$('road').replaceChildren(...stories.filter(([,c])=>f==='ಎಲ್ಲಾ'||f===c).map(([t,c])=>{
const li=document.createElement('li');li.innerHTML=`<a href="https://www.instagram.com/smartspark.in/" target="_blank" rel="noopener"><small>${c}</small><b>${t}</b><span>Instagram ನಲ್ಲಿ ನೋಡಿ</span></a>`;return li}))}
for(const f of ['ಎಲ್ಲಾ','ದೇವಸ್ಥಾನ','ಊರು','ಕೋಟೆ','ಇತರೆ']){const b=document.createElement('button');b.className='btn'+(f==='ಎಲ್ಲಾ'?'':' ghost');b.textContent=f;b.onclick=()=>{for(const x of $('filters').children)x.classList.toggle('ghost',x!==b);show(f)};$('filters').append(b)}
show('ಎಲ್ಲಾ');
let step=0;const sets=document.querySelectorAll('fieldset');
// web3forms.com ಇಂದ ಬಂದ access key ಇಲ್ಲಿ ಹಾಕಿ
const KEY='6635e980-6683-4a77-b1d2-7f17119085b4';
function go(n){step=n;sets.forEach((s,i)=>s.hidden=i!==n);$('back').hidden=!n;$('next').textContent=n===2?'ಕಳುಹಿಸಿ':'ಮುಂದೆ';$('status').textContent=''}
$('back').onclick=()=>go(step-1);
$('form').onsubmit=async e=>{e.preventDefault();if(step<2)return go(step+1);
const say=t=>$('status').textContent=t,v=id=>$(id).value.trim();
if(!v('contact')){go(1);say('ನಿಮ್ಮ Phone ಅಥವಾ Instagram ID ಹಾಕಿ.');return}
if(!KEY){say('Message ಕಳುಹಿಸುವ ವ್ಯವಸ್ಥೆ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ.');return}
$('next').disabled=true;say('ಕಳುಹಿಸುತ್ತಿದೆ…');
try{const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:KEY,subject:'ಹೊಸ reel request: '+(v('place')||v('type')),'ವಿಷಯ':v('type'),'ಊರು':v('place'),'ಹೆಸರು':v('name'),'ಸಂಪರ್ಕ':v('contact'),'ವಿವರ':v('details')})});
const d=await res.json();if(!d.success)throw 0;say('ನಿಮ್ಮ message ತಲುಪಿದೆ. ಧನ್ಯವಾದ!');dispatchEvent(new Event('sent'))}
catch{say('ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.')}
$('next').disabled=false};
