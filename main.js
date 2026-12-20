
const $=q=>document.querySelector(q);
function remember(key,value){try{if(value!=null)localStorage.setItem(key,value);return localStorage.getItem(key)}catch{}}
let zh=remember('language')==='zh', dark=remember('theme')==='night';
const t=(en,cn)=>zh?cn:en, tr=pair=>pair[Number(zh)];
const paths={
moon:'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
location:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18A11 11 0 0 1 12 6.34c.98 0 1.96.13 2.88.38 2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.06.79 2.14v3.14c0 .3.2.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>',
orcid:'<circle cx="12" cy="12" r="10.5"/><path d="M7.6 10v7m0-10v.3M11 7.5h2a4.7 4.7 0 1 1 0 9.4h-2Z"/>',
email:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 5 10 8 10-8"/>',
paper:'<path d="M5 3h10l4 4v14H5ZM14 3v5h5M9 12h6m-6 4h6"/>',
link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>'
};

const icon=name=>'<svg aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+paths[name]+'</svg>';

const external=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';

const sections=['about','publications','research','awards','life'];

const labels=[['About','简介'],['Publications','论文'],['Research','项目'],['Awards','获奖'],['Life','生活']];

const section=(i,name,content)=>'<section id="'+sections[i]+'"><h2>'+name+'</h2>'+content+'</section>';

function theme(){
document.documentElement.dataset.theme=dark?'dark':'light';
$('#theme').innerHTML=icon(dark?'sun':'moon');
$('#theme').ariaLabel=dark?t('Use light mode','切换浅色模式'):t('Use dark mode','切换深色模式');
}

function list(entries){
  return '<ol class="references">'+entries.join('')+'</ol>';
}

function paper(p,i){
  const authors=(zh&&p.cnAuthors||p.authors).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*/g,'<sup>*</sup>');
  const title=p.url?external(p.url,tr(p.title)):tr(p.title);
  const status=p.status?' <span class="status">('+tr(p.status)+')</span>':'';
  const actions=p.doi?
    '<span class="tools">'+external(p.url,'[DOI]')+
    ' <button data-summary="'+i+'" aria-expanded="false" aria-controls="summary'+i+'">['+t('Summary','概要')+']</button>'+
    ' <button data-ref="'+i+'">[BibTeX]</button></span>'+
    '<p class="summary" id="summary'+i+'" hidden>'+tr(p.summary)+'</p>':'';
  const stop=t('. ','。');
  return '<li class="paper">'+authors+' ('+p.year+'). '+title+stop+'<cite>'+tr(p.venue)+'</cite>'+status+stop+actions+'</li>';
}

function award([competition,prize,title,year]){
  const stop=t('. ','。');
  return '<li class="award"><strong>'+tr(prize)+'</strong> ('+year+'). '+tr(title)+stop+
    '<cite>'+tr(competitions[competition])+'</cite>'+stop.trim()+'</li>';
}

function research(p){
  return '<li>'+tr(p.title)+t('. ','。')+'<cite>'+tr(p.program)+'</cite> ('+tr(p.dates)+')'+t('.','。')+
    ' <span class="tools"><button data-summary="project" aria-expanded="false" aria-controls="summaryproject">['+t('Summary','概要')+']</button></span>'+
    '<p id="summaryproject" class="summary" hidden>'+tr(p.info)+'</p></li>';
}

/* Additional research description and photographs */
function researchGallery(){
  if(typeof researchExtra==='undefined')return '';

  return '<p class="research-description">'+
    tr(researchExtra.description)+
    '</p><div class="research-gallery">'+
    researchExtra.images.map((src,i)=>
      '<a href="'+src+'" target="_blank" rel="noopener noreferrer">'+
      '<img src="'+src+'" alt="'+
      t('Maritime UAV research photograph '+(i+1),'海上无人机科研照片 '+(i+1))+
      '" loading="lazy" decoding="async">'+
      '</a>'
    ).join('')+
    '</div>';
}

/* Keep under-review papers at the end */
function publicationList(){
  const acceptedOnly=accepted.filter(
    p=>p.status&&p.status[0]==='Accepted'
  );

  const underReview=accepted.filter(
    p=>!p.status||p.status[0]!=='Accepted'
  );

  return list([
    ...acceptedOnly.map(paper),
    ...papers.map(paper),
    ...underReview.map(paper)
  ]);
}

function render(){
document.documentElement.lang=zh?'zh-CN':'en';

const name=t(person.name,person.cn);

document.title=t(
'Yu Ye (叶宇) | Transportation Research | Guangzhou Maritime University',
'叶宇 (Yu Ye) | 交通运输研究 | 广州航海学院'
);

$('#brand').textContent=name;
$('#lang').textContent=t('中文','EN');
$('#lang').lang=t('zh-CN','en');

$('#nav').innerHTML=sections.map((s,i)=>'<a href="#'+s+'">'+tr(labels[i])+'</a>').join('');

$('#profile').innerHTML=(person.portrait?'<img alt="" src="'+person.portrait+'">':'')+
'<h1>'+name+' <small>'+t(person.cn,person.name)+'</small></h1><div class="role">'+t('Transportation Undergraduate','交通运输专业本科生')+'</div><p>'+t('School of Future Transportation<br>Guangzhou Maritime University','广州航海学院<br>未来交通学院')+'</p><div class="contact"><span>'+icon('location')+t('Guangzhou, China','中国 · 广州')+'</span>'+
(person.email?'<a class="email" href="mailto:'+person.email+'">'+icon('email')+'<span>'+t('Email','电子邮箱')+'<span class="address">'+person.email+'</span></span></a>':'')+
external('https://github.com/'+person.github,icon('github')+'GitHub')+
external('https://orcid.org/'+person.orcid,icon('orcid')+'ORCID')+'</div><div class="sky" aria-hidden="true"></div>';

$('#main').innerHTML=

section(0,t('About Me','关于我'),t(
'<p>I study transportation at Guangzhou Maritime University. My research focuses on <strong>traffic flow control</strong>. I use traffic models and simulations to study how interactions between human drivers and automated vehicles affect road capacity.</p><p>I plan to pursue a master’s degree in traffic flow control and related areas of transportation engineering.</p>',
'<p>我是叶宇，广州航海学院未来交通学院交通运输专业本科生，研究方向为<strong>交通流控制</strong>。我通过建模与仿真，研究人工驾驶车辆与自动驾驶车辆之间的相互作用如何影响道路通行能力。</p><p>我计划在硕士阶段继续研究交通流控制及相关的交通工程问题。</p>'))+

section(1,t('Publications','学术论文'),
publicationList()+
'<small class="footnote">* '+t('Corresponding author','通讯作者')+'</small>')+

section(2,t('Research Project','科研项目'),
list([research(project)])+
researchGallery())+

section(3,t('Honors & Awards','荣誉与奖项'),
list(awards.map(award)))+

section(4,t('Beyond Research','研究之外'),
'<p>'+tr(life)+'</p>');

$('#top').textContent=t('Back to top','返回顶部');
$('#credit').textContent='© 2026 '+name;
$('#close').ariaLabel=t('Close','关闭');

theme();
active();
}

function active(){
let current=0;

sections.forEach((s,i)=>{
if($('#'+s).getBoundingClientRect().top<145)current=i
});

if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3){
 const target=sections.indexOf(window.location?.hash.slice(1));
 current=target>=0 && $('#'+sections[target]).getBoundingClientRect().top>=80 ? target : sections.length-1;
}

document.querySelectorAll('nav a').forEach((a,i)=>{
if(i===current)a.setAttribute('aria-current','location');
else a.removeAttribute('aria-current')
})
}

$('#theme').onclick=()=>{
dark=!dark;
remember('theme',dark?'night':'day');
theme()
};

$('#lang').onclick=()=>{
let current=$('nav [aria-current]')?.hash||'#about';

let visible=Array.from(
document.querySelectorAll('.summary:not([hidden])')
).map(e=>e.id);

zh=!zh;
remember('language',zh?'zh':'en');
render();

visible.forEach(id=>{
if($('#'+id))$('#'+id).hidden=false
});

document.querySelectorAll('[data-summary]').forEach(b=>
b.setAttribute('aria-expanded',!$('#summary'+b.dataset.summary).hidden)
);

$(current)?.scrollIntoView({behavior:'instant'});
};

$('#main').onclick=e=>{
let b=e.target.closest('button');
if(!b)return;

if(b.hasAttribute('data-summary')){
let p=$('#summary'+b.dataset.summary);
p.hidden=!p.hidden;
b.setAttribute('aria-expanded',!p.hidden);
return
}

if(!b.hasAttribute('data-ref'))return;

let p=papers[b.dataset.ref];
if(!p||!p.bib)return;

$('pre').textContent=p.bib;

$('#download').href='data:application/x-bibtex;charset=utf-8,'+encodeURIComponent(p.bib);

$('#download').download=p.bib.match(/\{(.*?),/)[1]+'.bib';

$('#download').textContent=t('Download .bib','下载 .bib');

$('#citation').showModal()
};

$('#close').onclick=()=>$('#citation').close();

$('#citation').onclick=e=>{
if(e.target===$('#citation'))$('#citation').close()
};

window.addEventListener('scroll',active,{passive:true});
window.addEventListener('hashchange',active);

render();
