// Telegram init 
const tg = window.Telegram.WebApp; 
tg.expand(); 
 
// Навигация 
function showPage(id) { 
 document.querySelectorAll('.page').forEach(p => 
 p.classList.remove('active') 
  );
 document.getElementById(id).classList.add('active'); 
}
 
function goToGame() { 
 showPage('page-game'); 
}
 
function goToVideo() { 
 showPage('page-video'); 
}
 
function goToLove() {
  showPage('page-love');
}
 
// ❤️ Летающие сердечки
const hearts = document.getElementById('hearts');
 
setInterval(() => {
  const heart = document.createElement('span');
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (4 + Math.random() * 4) + 's';
  hearts.appendChild(heart);
 
  setTimeout(() => heart.remove(), 7000);
}, 280);
 
// 🎮 Мини-игра
const emojis = ['❤️','😍','💋','🌸','💖','🥰'];
let cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
const game = document.getElementById('game');
 
let first = null;
let lock = false;
let matched = 0;
 
cards.forEach(emoji => {
  const card = document.createElement('div');
  card.className = 'card';
  card.textContent = '❓';
 
  card.onclick = () => {
    if (lock || card.classList.contains('open')) return;
 
    card.textContent = emoji;
    card.classList.add('open');
 
    if (!first) {
      first = card;
    } else {
      lock = true;
      if (first.textContent === emoji) {
        matched++;
        first = null;
        lock = false;
 
        if (matched === 6) {
          setTimeout(goToVideo, 900);
        }
      } else {
        setTimeout(() => {
          card.textContent = '❓';
          first.textContent = '❓';
          card.classList.remove('open');
          first.classList.remove('open');
          first = null;
          lock = false;
        }, 700);
      }
    }
  };
 
  game.appendChild(card);
});
