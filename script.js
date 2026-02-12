// === Restaurant management UI : interactive frontend ===

document.addEventListener('DOMContentLoaded', function() {
    
    // ---------- MOBILE SIDEBAR TOGGLE ----------
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('show');
        });

        // close sidebar when clicking outside (mobile)
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024) {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                    sidebar.classList.remove('show');
                }
            }
        });
    }

    // ---------- TABLE FILTERS (demo interaction) ----------
    const filterButtons = document.querySelectorAll('.table-filter');
    const tableItems = document.querySelectorAll('.table-item');

    if (filterButtons.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // remove active from all filters
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filterValue = this.innerText.trim().toLowerCase();
                
                tableItems.forEach(item => {
                    const status = item.classList;
                    if (filterValue === 'all') {
                        item.style.display = 'flex';
                    } else if (filterValue === 'free' && status.contains('free')) {
                        item.style.display = 'flex';
                    } else if (filterValue === 'occupied' && status.contains('occupied')) {
                        item.style.display = 'flex';
                    } else if (filterValue === 'reserved' && (status.contains('reserved') || status.contains('vip'))) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // ---------- NOTIFICATION BELL (simple counter demo) ----------
    const bellIcon = document.querySelector('.notification-badge');
    if (bellIcon) {
        bellIcon.addEventListener('click', function() {
            const badge = this.querySelector('.badge');
            if (badge) {
                let count = parseInt(badge.innerText, 10);
                if (count > 0) {
                    badge.innerText = count - 1;
                }
                if (badge.innerText === '0') {
                    badge.style.background = '#94a3b8';
                }
                // subtle feedback
                this.style.transform = 'scale(1.1)';
                setTimeout(() => this.style.transform = 'scale(1)', 150);
            }
        });
    }

    // ---------- QUICK ACTIONS : NEW ORDER / RESERVE (demo placeholder) ----------
    const newOrderBtn = document.querySelector('.quick-btn:not(.secondary)');
    const reserveBtn = document.querySelector('.quick-btn.secondary');
    
    if (newOrderBtn) {
        newOrderBtn.addEventListener('click', function() {
            alert('🛎️ New order flow – ready for backend integration.');
        });
    }
    
    if (reserveBtn) {
        reserveBtn.addEventListener('click', function() {
            alert('📅 Reservation module – demo mode.');
        });
    }

    // ---------- VIEW ALL LINKS (prevent default for demo) ----------
    const viewLinks = document.querySelectorAll('.view-link');
    viewLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`🔍 Navigate to: ${this.getAttribute('href')}`);
            // subtle active style
            this.style.opacity = '0.7';
            setTimeout(() => this.style.opacity = '1', 150);
        });
    });

    // ---------- SEARCH BOX (focus + welcome message) ----------
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            console.log('🔎 Search focused (integrate later)');
        });
    }

    // ---------- SIMULATE LIVE TIME ON DASHBOARD (optional) ----------
    function updateTime() {
        // just for a bit of life – you can extend
        const greeting = document.querySelector('.header-left h1');
        if (greeting) {
            const hour = new Date().getHours();
            let shift = '';
            if (hour < 12) shift = 'morning';
            else if (hour < 18) shift = 'afternoon';
            else shift = 'evening';
            
            // only update if not already customised? we'll keep first name
            if (!greeting.innerText.includes('Elena')) {
                greeting.innerHTML = `Welcome back, Elena 👋`;
            }
        }
    }
    // updateTime(); // just if you want dynamic greeting

    // ---------- ACTIVE NAVIGATION HIGHLIGHT (simple) ----------
    const navLinks = document.querySelectorAll('.sidebar-nav li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // e.preventDefault(); // uncomment if you want pure demo
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });

    // ---------- ADD LOADING ANIMATION? just small window load smoothness ----------
    window.addEventListener('load', () => {
        document.body.style.opacity = '1'; // just in case, but fine.
    });

    console.log('✨ FlavorFlow · restaurant management UI ready');
});