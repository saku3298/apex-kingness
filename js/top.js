/* アペックスキングネス トップページ（タブ切り替え・話数の並べ替え） */
(()=>{const tabs=[...document.querySelectorAll('.jp-tab')],panels=[...document.querySelectorAll('.jp-panel')];function openTab(id,hash=true){if(!panels.some(p=>p.id===id))id='episodes';tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===id));panels.forEach(p=>p.classList.toggle('active',p.id===id));if(hash)history.replaceState(null,'',id==='episodes'?location.pathname:'#'+id)}tabs.forEach(t=>t.addEventListener('click',()=>openTab(t.dataset.tab)));openTab(location.hash.slice(1)||'episodes',false);addEventListener('hashchange',()=>openTab(location.hash.slice(1)||'episodes',false));const sortButtons=[...document.querySelectorAll('.episode-sort .sort-btn')],episodeList=document.querySelector('.episode-list');sortButtons.forEach(button=>button.addEventListener('click',()=>{sortButtons.forEach(item=>item.classList.toggle('active',item===button));[...episodeList.querySelectorAll('.episode-row')].sort((a,b)=>button.dataset.order==='desc'?Number(b.dataset.ep)-Number(a.dataset.ep):Number(a.dataset.ep)-Number(b.dataset.ep)).forEach(row=>episodeList.appendChild(row))}))})();

/* 公開から30日以内の話に「新着」を付ける */
document.querySelectorAll('.episode-date[data-date]').forEach(el=>{
  const t=new Date(el.dataset.date+'T00:00:00+09:00').getTime();
  if(Date.now()-t<30*24*3600*1000 && Date.now()>=t-24*3600*1000){const s=document.createElement('span');s.className='new-badge';s.textContent='新着';el.appendChild(s);}
});
/* あらすじ：読み上げと英語切り替え */
(()=>{const box=document.querySelector('.sum-box');if(!box)return;let au=null;const btn=box.querySelector('.sum-listen'),ja=box.querySelector('.sum-ja'),en=box.querySelector('.sum-en'),cr=box.querySelector('.sum-credit');let lang='ja';const synth=window.speechSynthesis;
function reset(){if(au){au.pause();au=null}if(synth)synth.cancel();if(btn){btn.classList.remove('on');btn.querySelector('.sum-ic').textContent='▶';const lb=btn.querySelector('.sum-lb');lb.textContent=lb.dataset[lang]}}
function enVoice(){const v=(synth?synth.getVoices():[]).filter(x=>/^en/i.test(x.lang));const fem=/Samantha|Ava|Allison|Susan|Zira|Aria|Jenny|Karen|Moira|Tessa|Serena|Victoria|Joanna|Emma|Michelle|Libby|Sonia|Female|Google US English/i;const q=x=>(/Natural|Neural/i.test(x.name)?4:/Premium|Enhanced/i.test(x.name)?3:/Online|Google/i.test(x.name)?2:0)+(fem.test(x.name)&&!/Male/.test(x.name)?5:0);return v.sort((a,b)=>q(b)-q(a))[0]||null}
if(btn)btn.addEventListener('click',()=>{if(btn.classList.contains('on')){reset();return}btn.classList.add('on');btn.querySelector('.sum-ic').textContent='■';btn.querySelector('.sum-lb').textContent=lang==='ja'?'止める':'Stop';
if(lang==='ja'){au=new Audio(btn.dataset.audio);au.onended=reset;au.onerror=reset;const p=au.play();if(p&&p.catch)p.catch(reset)}
else if(synth){const u=new SpeechSynthesisUtterance(en.querySelector('.work-summary').textContent);u.lang='en-US';const v=enVoice();if(v)u.voice=v;u.rate=.95;u.onend=reset;u.onerror=reset;synth.speak(u)}else reset()});
box.querySelectorAll('.sum-lang button').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.l;box.querySelectorAll('.sum-lang button').forEach(x=>x.setAttribute('aria-pressed',x===b));ja.hidden=lang!=='ja';if(en)en.hidden=lang!=='en';if(cr)cr.hidden=lang!=='ja';reset()}));})();
/* 予告編：ボタンで画面の真ん中に再生（押したときだけ音が出る） */
(()=>{const btn=document.querySelector('.trailer-btn');if(!btn)return;
const box=document.createElement('div');box.className='trailer-modal';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','予告編');
box.innerHTML='<div class="trailer-frame"><button type="button" class="trailer-close" aria-label="閉じる">×</button><video controls playsinline preload="none"></video></div>';
document.body.appendChild(box);const v=box.querySelector('video');
function close(){v.pause();box.hidden=true;document.body.classList.remove('trailer-lock');btn.focus()}
btn.addEventListener('click',()=>{if(!v.src){v.src=btn.dataset.trailer;if(btn.dataset.poster)v.poster=btn.dataset.poster}box.hidden=false;document.body.classList.add('trailer-lock');v.currentTime=0;const p=v.play();if(p&&p.catch)p.catch(()=>{});box.querySelector('.trailer-close').focus()});
box.addEventListener('click',ev=>{if(ev.target===box||ev.target.classList.contains('trailer-close'))close()});
document.addEventListener('keydown',ev=>{if(!box.hidden&&ev.key==='Escape')close()});
v.addEventListener('ended',()=>setTimeout(close,600));
const inl=document.querySelector('.trailer-inline video');if(inl)inl.addEventListener('play',()=>{if(!box.hidden)close()});})();
