// =============== VALENTINE'S HAPPY DAY · JS with LAMP & RUNAWAY NO ===============

(function() {
  "use strict";

  // ---------- 💖 DOM ELEMENTS ----------
  const yesButton = document.getElementById('yesBtn');
  const noButton = document.getElementById('noBtn');
  const responseDiv = document.getElementById('responseContainer');
  const panel = document.querySelector('.button-panel');
  const lampButton = document.getElementById('lampButton');
  const lampStatus = document.getElementById('lampStatus');
  const body = document.body;
  const heartShower = document.getElementById('heartShower');

  // ---------- 💖 CUTE NO BUTTON MESSAGES ----------
  const noMessages = [
    "✨ try yes? 💞", "sure? 🥺✨", "click yes! 💘",
    "be mine 💌🌟", "no is not an option 💫",
    "💗 yes? sparkle", "my heart says yes 💕", "say YES! 💖✨"
  ];

  // ---------- 🪄 LAMP TOGGLE ----------
  let lampOn = true;
  function toggleLamp() {
    lampOn = !lampOn;
    if (lampOn) {
      body.classList.remove('lamp-off');
      lampStatus.textContent = 'sparkle ON';
      lampButton.style.background = '#ffeaa5';
      lampButton.style.boxShadow = '0 0 30px #fd9';
    } else {
      body.classList.add('lamp-off');
      lampStatus.textContent = 'cozy night';
      lampButton.style.background = '#5e4b5a';
      lampButton.style.color = '#ffd9e2';
      lampButton.style.boxShadow = '0 0 15px #b38496';
    }
  }

  // ---------- 💖 MOVE NO BUTTON (escape) ----------
  function moveNoButton() {
    if (!noButton || !panel) return;
    panel.style.position = 'relative';
    noButton.style.position = 'absolute';
    noButton.style.transition = 'all 0.22s cubic-bezier(0.34, 1.3, 0.64, 1)';
    
    const noBtnRect = noButton.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();

    const maxX = panelRect.width - noBtnRect.width - 15;
    const maxY = panelRect.height - noBtnRect.height - 15;

    let randomX = Math.floor(Math.random() * Math.max(maxX, 20));
    let randomY = Math.floor(Math.random() * Math.max(maxY, 20));

    randomX = Math.min(Math.max(randomX, 0), maxX);
    randomY = Math.min(Math.max(randomY, 0), maxY);

    noButton.style.left = randomX + 'px';
    noButton.style.top = randomY + 'px';
    
    const randomMsg = noMessages[Math.floor(Math.random() * noMessages.length)];
    noButton.innerText = randomMsg;
    noButton.style.padding = '16px 26px';
  }

  // ---------- 💖 ATTACH NO BUTTON EVASION ----------
  function attachNoButtonEscape() {
    if (!noButton) return;
    noButton.addEventListener('mouseenter', (e) => { e.preventDefault(); moveNoButton(); });
    noButton.addEventListener('touchstart', (e) => { e.preventDefault(); moveNoButton(); });
    noButton.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      responseDiv.classList.remove('hidden-message');
      responseDiv.classList.add('show-message');
      responseDiv.innerHTML = '💗 no? but my heart sparkles for you!  <span style="font-size:2.8rem;">😘✨</span>';
      moveNoButton();
      if (yesButton) {
        yesButton.style.transform = 'scale(1.2)';
        yesButton.style.transition = '0.1s';
        setTimeout(() => { yesButton.style.transform = 'scale(1)'; }, 200);
      }
      responseDiv.style.boxShadow = '0 0 100px #ffb3d9';
    });
  }

  // ---------- 💖 YES BUTTON — full celebration! ----------
  function activateYesButton() {
    if (!yesButton) return;
    yesButton.addEventListener('click', (e) => {
      e.preventDefault();
      responseDiv.classList.remove('hidden-message');
      responseDiv.classList.add('show-message');
      responseDiv.innerHTML = '💖💖💖 YAY! Happy Valentine’s Day! 💖💖💖';

      const burstLeft = document.createElement('span');
      burstLeft.style.fontSize = '3.2rem';
      burstLeft.style.animation = 'tinyPulse 0.7s infinite';
      burstLeft.textContent = ' 💘✨ ';
      const burstRight = burstLeft.cloneNode(true);
      responseDiv.prepend(burstLeft);
      responseDiv.appendChild(burstRight);

      yesButton.style.background = '#ffb3c6';
      yesButton.style.boxShadow = '0 12px 0 #b34b5e, 0 0 110px #ffd9e2';
      yesButton.style.transform = 'scale(1.2)';

      if (noButton) {
        noButton.style.transform = 'scale(0.6)';
        noButton.style.opacity = '0.5';
        noButton.innerText = '💘 yes!';
        noButton.disabled = true;
        noButton.style.pointerEvents = 'none';
        noButton.style.position = 'static';
      }
      if (heartShower) {
        heartShower.innerHTML += ' 💖💥💞✨ ';
      }
      // force lamp ON for max celebration
      if (!lampOn) toggleLamp();
    });
  }

  // ---------- 💖 LAMP INIT ----------
  function initLamp() {
    if (lampButton) lampButton.addEventListener('click', toggleLamp);
  }

  // ---------- 💖 RESET TO INITIAL STATE ----------
  function initialize() {
    if (responseDiv) {
      responseDiv.classList.add('hidden-message');
      responseDiv.classList.remove('show-message');
      responseDiv.innerHTML = '🥰 Yay! You\'re my Valentine! 🥰';
    }
    if (noButton) {
      noButton.style.position = ''; noButton.style.left = ''; noButton.style.top = '';
      noButton.style.transition = ''; noButton.innerText = '💔 no';
      noButton.style.padding = ''; noButton.disabled = false;
      noButton.style.pointerEvents = ''; noButton.style.opacity = ''; noButton.style.transform = '';
    }
    if (yesButton) {
      yesButton.style.background = ''; yesButton.style.boxShadow = ''; yesButton.style.transform = '';
    }
    if (panel) panel.style.position = '';
    body.classList.remove('lamp-off');
    if (lampStatus) lampStatus.textContent = 'sparkle ON';
    lampOn = true;
  }

  // ---------- 💖 WINDOW RESIZE SAFETY ----------
  window.addEventListener('resize', () => {
    if (noButton && noButton.style.position === 'absolute') moveNoButton();
  });

  // ---------- 💖 START ----------
  window.addEventListener('DOMContentLoaded', () => {
    initialize();
    attachNoButtonEscape();
    activateYesButton();
    initLamp();
  });
})();