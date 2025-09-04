const DATA = [{"id": 1, "title": "Interstellar", "year": 2014, "type": "movie", "genre": ["Фантастика", "Драма"], "mood": ["Вдохновляющий", "Мрачный"], "actors": ["Matthew McConaughey", "Anne Hathaway"], "rating": 8.6, "platform": ["Prime Video", "Apple TV+"], "poster": "https://image.tmdb.org/t/p/w342/nBNZadXqJSdt05SHLqgT0HuC5Gm.jpg"}, {"id": 2, "title": "The Dark Knight", "year": 2008, "type": "movie", "genre": ["Боевик", "Триллер"], "mood": ["Напряженный"], "actors": ["Christian Bale", "Heath Ledger"], "rating": 9.0, "platform": ["HBO Max", "Prime Video"], "poster": "https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg"}, {"id": 3, "title": "Inception", "year": 2010, "type": "movie", "genre": ["Фантастика", "Триллер"], "mood": ["Напряженный"], "actors": ["Leonardo DiCaprio"], "rating": 8.8, "platform": ["Netflix", "Prime Video"], "poster": "https://image.tmdb.org/t/p/w342/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"}, {"id": 4, "title": "The Lord of the Rings: The Fellowship of the Ring", "year": 2001, "type": "movie", "genre": ["Фэнтези", "Приключения"], "mood": ["Вдохновляющий"], "actors": ["Elijah Wood"], "rating": 8.8, "platform": ["Netflix", "Megogo"], "poster": "https://image.tmdb.org/t/p/w342/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg"}, {"id": 5, "title": "Stranger Things", "year": 2016, "type": "series", "genre": ["Фантастика", "Триллер"], "mood": ["Напряженный", "Ностальгичный"], "actors": ["Millie Bobby Brown"], "rating": 8.7, "platform": ["Netflix"], "poster": "https://image.tmdb.org/t/p/w342/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg"}, {"id": 6, "title": "Friends", "year": 1994, "type": "series", "genre": ["Комедия"], "mood": ["Легкий"], "actors": ["Jennifer Aniston"], "rating": 8.9, "platform": ["HBO Max"], "poster": "https://image.tmdb.org/t/p/w342/f496cm9enuEsZkSPzCwnTESEK5s.jpg"}, {"id": 7, "title": "John Wick", "year": 2014, "type": "movie", "genre": ["Боевик", "Триллер"], "mood": ["Напряженный"], "actors": ["Keanu Reeves"], "rating": 7.4, "platform": ["Prime Video"], "poster": "https://image.tmdb.org/t/p/w342/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"}, {"id": 8, "title": "La La Land", "year": 2016, "type": "movie", "genre": ["Мелодрама", "Комедия"], "mood": ["Романтичный", "Вдохновляющий"], "actors": ["Emma Stone", "Ryan Gosling"], "rating": 8.0, "platform": ["Netflix", "Apple TV+"], "poster": "https://image.tmdb.org/t/p/w342/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"}, {"id": 9, "title": "Dune: Part One", "year": 2021, "type": "movie", "genre": ["Фантастика", "Приключения"], "mood": ["Мрачный"], "actors": ["Timothée Chalamet"], "rating": 8.1, "platform": ["HBO Max", "Apple TV+"], "poster": "https://image.tmdb.org/t/p/w342/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"}, {"id": 10, "title": "The Boys", "year": 2019, "type": "series", "genre": ["Боевик", "Комедия"], "mood": ["Мрачный"], "actors": ["Karl Urban"], "rating": 8.7, "platform": ["Prime Video"], "poster": "https://image.tmdb.org/t/p/w342/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg"}];

const $ = (s,scope=document)=>scope.querySelector(s);
const $$ = (s,scope=document)=>Array.from(scope.querySelectorAll(s));

const state = {
  query: '', type:'', genre:'', mood:'', platform:'', sort:'',
  wishlist: JSON.parse(localStorage.getItem('wishlist')||'[]'),
  watched: JSON.parse(localStorage.getItem('watched')||'[]')
};

function saveLists(){ localStorage.setItem('wishlist', JSON.stringify(state.wishlist)); localStorage.setItem('watched', JSON.stringify(state.watched)); }

function matches(item){
  const q = state.query.trim().toLowerCase();
  if(q) {
    const hay = [item.title, ...(item.actors||[]), ...(item.mood||[])].join(' ').toLowerCase();
    if(!hay.includes(q)) return false;
  }
  if(state.type && item.type!==state.type) return false;
  if(state.genre && !(item.genre||[]).includes(state.genre)) return false;
  if(state.mood && !(item.mood||[]).includes(state.mood)) return false;
  if(state.platform && !(item.platform||[]).includes(state.platform)) return false;
  return true;
}

function sortItems(arr){
  if(state.sort==='rating') return arr.sort((a,b)=>b.rating-a.rating);
  if(state.sort==='year') return arr.sort((a,b)=>b.year-a.year);
  return arr;
}

function renderList(containerId, list){
  const root = document.getElementById(containerId);
  root.innerHTML='';
  list.forEach(item=>root.appendChild(card(item)));
}

function card(item){
  const tpl = document.getElementById('card-tpl');
  const node = tpl.content.cloneNode(true);
  const img = node.querySelector('.poster');
  img.src = item.poster;
  img.alt = item.title;
  node.querySelector('.title').textContent = item.title;
  node.querySelector('.sub').textContent = `${item.year} • ${item.type==='movie'?'Фильм':'Сериал'} • ★ ${item.rating}`;
  node.querySelector('.tags').textContent = [...(item.genre||[]), ...(item.mood||[])].join(' • ');
  node.querySelector('.add').onclick = ()=>{ if(!state.wishlist.find(x=>x.id===item.id)){ state.wishlist.push(item); saveLists(); hydrate(); } };
  node.querySelector('.mark').onclick = ()=>{ if(!state.watched.find(x=>x.id===item.id)){ state.watched.push(item); saveLists(); hydrate(); } };
  return node;
}

function hydrate(){
  const filtered = sortItems(DATA.filter(matches));
  renderList('results', filtered);
  renderList('wishlist', state.wishlist);
  renderList('watched', state.watched);
}

function bindUI(){
  $('#query').addEventListener('input', e=>{ state.query=e.target.value; hydrate(); });
  $('#type').onchange = e=>{ state.type=e.target.value; hydrate(); }
  $('#genre').onchange = e=>{ state.genre=e.target.value; hydrate(); }
  $('#mood').onchange = e=>{ state.mood=e.target.value; hydrate(); }
  $('#platform').onchange = e=>{ state.platform=e.target.value; hydrate(); }
  $('#sort').onchange = e=>{ state.sort=e.target.value; hydrate(); }

  // tabs
  $$('.tab').forEach(btn=>btn.onclick=()=>{
    $$('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.getElementById('wishlist').classList.toggle('hidden', tab!=='wishlist');
    document.getElementById('watched').classList.toggle('hidden', tab!=='watched');
  });

  // PWA install prompt
  let deferred;
  window.addEventListener('beforeinstallprompt', (e)=>{
    e.preventDefault(); deferred = e;
    const b = document.getElementById('installBtn');
    b.hidden=false; b.onclick=async()=>{ deferred.prompt(); deferred=null; b.hidden=true; }
  });
}

bindUI(); hydrate();
