document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     HERO SWIPER
  ========================================================= */
  new Swiper('.hero-swiper', {
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    speed: 800,
    slidesPerView: 1,
    spaceBetween: 12,
    pagination: { el: '.hero-swiper .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.hero-swiper .swiper-button-next',
      prevEl: '.hero-swiper .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 16,
      },
      992: {
        slidesPerView: 2.5,
        spaceBetween: 20,
      },
       993: {
        slidesPerView: 2,
        spaceBetween: 20,
      },

      1024: {
        slidesPerView: 1.7,
        spaceBetween: 20,
      },

       1100: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
       1350: {
        slidesPerView: 2.5,
        spaceBetween: 20,
      },


       1500: {
        slidesPerView: 2.5,
        spaceBetween: 20,
      },

    }
  });


  /* =========================================================
     HOT GAMES SWIPER
  ========================================================= */
  new Swiper('.hot-swiper', {
    slidesPerView: 2.7,
    spaceBetween: 10,
    freeMode: true,
    grabCursor: true,
    loop: true,
    autoplay: { delay: 2500, disableOnInteraction: false },
    navigation: {
      nextEl: '.btn-hot-next',
      prevEl: '.btn-hot-prev',
    },
    breakpoints: {
      480: { slidesPerView: 3.5, spaceBetween: 10 },
      768: { slidesPerView: 4.8, spaceBetween: 12 },
      992: { slidesPerView: 6.2, spaceBetween: 14 },
      1200: { slidesPerView: 7.2, spaceBetween: 16 },
      1440: { slidesPerView: 8.2, spaceBetween: 16 },
      1600: { slidesPerView: 9.2, spaceBetween: 16 },
    },
  });

  /* =========================================================
     SLOTS SWIPER
  ========================================================= */
  new Swiper('.slots-swiper', {
    slidesPerView: 2.7,
    spaceBetween: 10,
    freeMode: true,
    grabCursor: true,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    navigation: {
      nextEl: '.btn-slots-next',
      prevEl: '.btn-slots-prev',
    },
    breakpoints: {
      480: { slidesPerView: 3.5, spaceBetween: 10 },
      768: { slidesPerView: 4.8, spaceBetween: 12 },
      992: { slidesPerView: 6.2, spaceBetween: 14 },
      1200: { slidesPerView: 7.2, spaceBetween: 16 },
      1440: { slidesPerView: 8.2, spaceBetween: 16 },
      1600: { slidesPerView: 9.2, spaceBetween: 16 },
    },
  });

  /* =========================================================
     LIVE STREAMING SWIPER
  ========================================================= */
  new Swiper('.live-swiper', {
    slidesPerView: 1.2,
    spaceBetween: 14,
    freeMode: true,
    grabCursor: true,
    loop: true,
    autoplay: { delay: 3500, disableOnInteraction: false },
    navigation: {
      nextEl: '.btn-live-next',
      prevEl: '.btn-live-prev',
    },
    breakpoints: {
      480: { slidesPerView: 2.2 },
      768: { slidesPerView: 2.8 },
      992: { slidesPerView: 3.5 },
    },
  });

  /* =========================================================
     PARTNER SWIPER (Continuous Marquee Ticker)
  ========================================================= */
  new Swiper('.partner-swiper', {
    slidesPerView: 2.5,
    spaceBetween: 14,
    loop: true,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
    speed: 4000,
    allowTouchMove: false,
    breakpoints: {
      480: { slidesPerView: 3.5 },
      768: { slidesPerView: 4.8 },
      992: { slidesPerView: 6.5 },
    },
  });

  /* =========================================================
     SIDEBAR TOGGLE FOR MOBILE
  ========================================================= */
  const hamburger = document.getElementById('hamburger-toggle');
  const sidebar = document.getElementById('sw-sidebar');
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  /* =========================================================
     NAV TABS (Active State Toggle)
  ========================================================= */
  document.querySelectorAll('.sw-navtab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sw-navtab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.sw-cat-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.sw-cat-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  document.querySelectorAll('.sw-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sw-quick-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.sw-sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.sw-sidebar-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  /* =========================================================
     PLATFORM ACTIVITY (DUAL TABS & LIVE SIMULATOR)
  ========================================================= */
  const players = [
    { name: 'CryptoKing', init: 'CK', color: '#00C96D' },
    { name: 'Luck3Star', init: 'LS', color: '#6c3fd1' },
    { name: 'AcePilot', init: 'AP', color: '#e74c3c' },
    { name: 'SpinQueen', init: 'SQ', color: '#f5c518' },
    { name: 'DiamondX', init: 'DX', color: '#3498db' },
    { name: 'RocketBet', init: 'RB', color: '#e67e22' },
    { name: 'ShadowWin', init: 'SW', color: '#9b59b6' },
    { name: 'NeonRush', init: 'NR', color: '#1abc9c' },
  ];
  const games = ['Crash', 'Mines', 'Roulette', 'Plinko', 'Slot: Olympus', 'Slot: Bonanza', 'Blackjack', 'Baccarat'];

  let activeTab = 'bets'; // 'bets' or 'winners'
  const latestBetsList = [];
  const topWinnersList = [];

  function generateRandomBet(isWinnerOnly = false) {
    const p = players[Math.floor(Math.random() * players.length)];
    const game = games[Math.floor(Math.random() * games.length)];
    const bet = (Math.random() * 0.9 + 0.01).toFixed(4);
    let multi;
    if (isWinnerOnly) {
      multi = (Math.random() * 95 + 5).toFixed(2);
    } else {
      const r = Math.random();
      if (r < 0.4) {
        multi = (Math.random() * 0.8).toFixed(2); // Loss
      } else {
        multi = (Math.random() * 4.5 + 1.1).toFixed(2); // Win
      }
    }
    const profit = (parseFloat(bet) * parseFloat(multi) - parseFloat(bet)).toFixed(4);
    return { player: p, game, bet, multi, profit };
  }

  // Pre-populate lists
  for (let i = 0; i < 8; i++) {
    latestBetsList.push(generateRandomBet(false));
    topWinnersList.push(generateRandomBet(true));
  }

  const tabBets = document.getElementById('act-tab-bets');
  const tabWinners = document.getElementById('act-tab-winners');
  const tbody = document.getElementById('activity-tbody');

  function renderActivityTable() {
    if (!tbody) return;
    const list = activeTab === 'bets' ? latestBetsList : topWinnersList;
    tbody.innerHTML = list.map(item => {
      const profitVal = parseFloat(item.profit);
      const isPos = profitVal >= 0;
      const profitStr = isPos ? `+₿ ${profitVal.toFixed(4)}` : `-₿ ${Math.abs(profitVal).toFixed(4)}`;
      const profitClass = isPos ? 'sw-win' : 'sw-loss';
      return `
        <tr>
          <td>
            <div class="sw-player-cell">
              <div class="sw-avatar" style="background: ${item.player.color}; color: #000; font-weight: 700;">${item.player.init}</div>
              <span>${item.player.name}</span>
            </div>
          </td>
          <td>${item.game}</td>
          <td>₿ ${item.bet}</td>
          <td>${item.multi}x</td>
          <td class="${profitClass}">${profitStr}</td>
        </tr>
      `;
    }).join('');
  }

  if (tabBets && tabWinners) {
    tabBets.addEventListener('click', () => {
      tabBets.classList.add('active');
      tabWinners.classList.remove('active');
      activeTab = 'bets';
      renderActivityTable();
    });
    tabWinners.addEventListener('click', () => {
      tabWinners.classList.add('active');
      tabBets.classList.remove('active');
      activeTab = 'winners';
      renderActivityTable();
    });
  }

  renderActivityTable();

  // Periodic simulation
  setInterval(() => {
    // 1. Add new bet
    const newBet = generateRandomBet(false);
    latestBetsList.unshift(newBet);
    if (latestBetsList.length > 8) latestBetsList.pop();

    // 2. Occasionally add a top winner (large profit)
    if (Math.random() < 0.4) {
      const newWinner = generateRandomBet(true);
      topWinnersList.unshift(newWinner);
      if (topWinnersList.length > 8) topWinnersList.pop();
    }

    // 3. Render
    renderActivityTable();
  }, 2500);

});
