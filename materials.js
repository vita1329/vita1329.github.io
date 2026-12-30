// Список материалов для главной страницы.
// Чтобы добавить новый интерактив: положите файл рядом и допишите ещё одну строку вида
// {t:'Название', d:'Краткое описание', f:'имя-файла.html', tag:'Тема'},
// Порядок разделов на сайте: биология → химия → физика.
const MATERIALS=[
  {t:'Жизненные циклы: мох, папоротник, улотрикс', d:'Три интерактива на одной странице и таблица сравнения чередования поколений', f:'cycles.html', tag:'Ботаника · 3 в 1'},
  {t:'Жизненный цикл мха', d:'Гаметофит и спорофит, спорангий, споры — пошаговая анимация с викториной', f:'moss.html', tag:'Ботаника'},
  {t:'Жизненный цикл папоротника', d:'Спорангии, заросток, оплодотворение — с зумом в мейоз и митоз', f:'fern.html', tag:'Ботаника'},
  {t:'Жизненный цикл улотрикса', d:'Зооспоры, изогамия, зигоциста — водоросль как простая модель чередования поколений', f:'ulo.html', tag:'Ботаника'},
  {t:'Наборы ДНК: гаплоид, диплоид и полиплоиды', d:'Хромосомные наборы — 2D-анимация с наглядными примерами', f:'dna_sets.html', tag:'Биология'},
  {t:'Митоз и мейоз', d:'Как расходятся хромосомы: 2n=6, три пары — пошаговая анимация', f:'mitosis_meiosis.html', tag:'Биология'},
  {t:'Тропизмы: к свету или от света?', d:'Направляй свет и смотри, как растение реагирует — обучающая мини-игра', f:'tropisms.html', tag:'Биология · мини-игра'},
  {t:'Симбиоз: муравей и тля', d:'Игра на 3 уровня: перенеси тлю на траву, собирай сладкую падь и защищай её от врагов', f:'symbiosis_ants_aphids.html', tag:'Биология · игра'},
  {t:'Строение атома — интерактив', d:'Протоны, нейтроны и электроны: собирайте атомы, смотрите заряд и массу, опыт взаимодействия', f:'atom_structure.html', tag:'Химия'},
  {t:'Атом и молекула', d:'Из чего состоит вещество: атомы, молекулы и химические связи наглядно', f:'atom_and_molecule.html', tag:'Химия'},
  {t:'Как устроен атом', d:'Протоны, нейтроны и электроны — 2D-анимация с пояснениями', f:'atom_protons_neutrons_electrons.html', tag:'Химия'},
  {t:'Химическая связь', d:'Ковалентная, ионная, металлическая и донорно-акцепторная связи + разбор глюкозы', f:'chemical_bond.html', tag:'Химия'},
  {t:'Моль в химии', d:'Что такое моль и число Авогадро — обучающая анимация с примерами', f:'mole_in_chemistry.html', tag:'Химия'},
  {t:'Молярные соотношения в уравнении реакции', d:'Сколько моль прореагировало и сколько получилось: наглядный счёт по уравнению', f:'molar_ratios.html', tag:'Химия'},
  {t:'Ионы и признаки реакций', d:'Что такое ионы и как распознать реакции: осадок, газ, вода — наглядная анимация', f:'ionic_reactions.html', tag:'Химия · анимация'},
  {t:'Органические реакции', d:'Алканы, алкены, алкадиены — интерактивный обзор реакций органической химии', f:'organic_reactions.html', tag:'Химия'},
  {t:'Электромагнитные волны — интерактив', d:'Как устроены электромагнитные волны: длина волны, частота и спектр наглядно', f:'electromagnetic_waves.html', tag:'Физика'},
];

// Золотые разделители разделов «Биология / Химия / Физика»: вставляются перед первым
// материалом каждого предмета. Стили и заголовки добавляются скриптом, index.html не меняется.
(function(){
  function addHeads(){
    const box=document.getElementById('cards');
    if(!box)return;
    const st=document.createElement('style');
    st.textContent='.secHead{grid-column:1/-1;display:flex;align-items:center;gap:14px;color:var(--accent);font-size:20px;font-weight:bold;margin-top:10px;}'
      +'.secHead::before,.secHead::after{content:"";height:2px;flex:1;border-radius:1px;}'
      +'.secHead::before{background:linear-gradient(90deg,rgba(255,209,102,0),var(--accent));}'
      +'.secHead::after{background:linear-gradient(90deg,var(--accent),rgba(255,209,102,0));}';
    document.head.appendChild(st);
    const names={'Ботаника':'Биология','Биология':'Биология','Химия':'Химия','Физика':'Физика'};
    let cur='';
    box.querySelectorAll('.card').forEach(function(card){
      const tagEl=card.querySelector('.tag');
      if(!tagEl)return;
      const sec=names[(tagEl.textContent||'').split(' · ')[0]];
      if(!sec||sec===cur)return;
      cur=sec;
      const h=document.createElement('div');
      h.className='secHead';
      h.textContent=sec;
      box.insertBefore(h,card);
    });
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',addHeads);}
  else{setTimeout(addHeads,0);}
})();
