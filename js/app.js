// Global UI & State Controller for SMART FISHERMAN Web Application
document.addEventListener("DOMContentLoaded", () => {
  // Initialize App Modules
  SM_App.initTheme();
  SM_App.setupGlobalEvents();
  SM_App.updateCartBadge();
});

const SM_App = {
  // Theme Management
  initTheme() {
    const savedTheme = localStorage.getItem("smart_fisherman_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    this.updateThemeTogglerUI(savedTheme);
  },

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("smart_fisherman_theme", newTheme);
    this.updateThemeTogglerUI(newTheme);

    // Refresh charts if they exist on the page
    if (window.catchChartInstance) {
      window.catchChartInstance.destroy();
      const ctx = document.getElementById('catchChart').getContext('2d');
      window.catchChartInstance = SM_Charts.createCatchChart(ctx, newTheme === 'dark');
    }
    if (window.weatherChartInstance) {
      window.weatherChartInstance.destroy();
      const ctx = document.getElementById('weatherForecastChart').getContext('2d');
      const wData = MockDatabase.weather.hourly;
      const labels = wData.map(h => h.time);
      const temp = wData.map(h => h.temp);
      const waves = wData.map(h => h.waves);
      window.weatherChartInstance = SM_Charts.createWeatherForecastChart(ctx, labels, temp, waves, newTheme === 'dark');
    }
    if (window.financeChartInstance) {
      window.financeChartInstance.destroy();
      const ctx = document.getElementById('expenseChart').getContext('2d');
      // Recalculate categories
      const finance = SM_LocalStorage.get("finance", MockDatabase.finance);
      const expCats = {};
      finance.transactions.filter(t => t.type === 'expense').forEach(t => {
        expCats[t.category] = (expCats[t.category] || 0) + t.amount;
      });
      window.financeChartInstance = SM_Charts.createFinanceDoughnut(ctx, Object.keys(expCats), Object.values(expCats), newTheme === 'dark');
    }
    if (window.investmentChartInstance) {
      window.investmentChartInstance.destroy();
      const ctx = document.getElementById('portfolioChart').getContext('2d');
      window.investmentChartInstance = SM_Charts.createInvestmentGrowthChart(ctx, newTheme === 'dark');
    }
  },

  updateThemeTogglerUI(theme) {
    const icon = document.getElementById("theme-toggle-icon");
    if (!icon) return;
    if (theme === "dark") {
      icon.className = "bi bi-sun-fill text-yellow-400";
    } else {
      icon.className = "bi bi-moon-stars-fill text-indigo-600";
    }
  },

  // Interactive SOS Alert System
  triggerEmergencySOS() {
    // Play alert sound via Web Audio API for immersive feel
    this.playEmergencySiren();

    // Create & Show full screen glass SOS overlay
    const sosOverlay = document.createElement("div");
    sosOverlay.id = "sos-modal-overlay";
    sosOverlay.className = "fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-md animate-fade-in";
    sosOverlay.innerHTML = `
      <div class="glass-card max-w-md w-full mx-4 p-8 text-center border-red-500 border bg-red-950/20 text-white">
        <div class="relative inline-block mb-6">
          <div class="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-60 animate-ping"></div>
          <div class="relative w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-4xl shadow-lg border border-red-400">
            <i class="bi bi-exclamation-triangle-fill text-white animate-pulse"></i>
          </div>
        </div>
        <h2 class="text-3xl font-extrabold text-red-500 mb-2 font-header">EMERGENCY SOS ACTIVE</h2>
        <p class="text-red-200 mb-6 text-sm">Broadcasting GPS coordinates and vessel data to Maritime Rescue (Basarnas) and nearby vessels...</p>
        
        <div class="bg-black/40 rounded-xl p-4 mb-6 text-left border border-red-500/20 font-mono text-xs">
          <div class="flex justify-between py-1 border-b border-red-500/10">
            <span class="text-red-300">Vessel ID:</span>
            <span>Samudra-X1 (Bahlil)</span>
          </div>
          <div class="flex justify-between py-1 border-b border-red-500/10">
            <span class="text-red-300">Coordinates:</span>
            <span class="text-red-400">5.6024 LU, 95.2015 BT</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-red-300">Alert Status:</span>
            <span class="text-red-400 blink">TRANSMITTING...</span>
          </div>
        </div>

        <button onclick="SM_App.cancelEmergencySOS()" class="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition duration-200 shadow-md">
          CANCEL SOS ALARM
        </button>
      </div>
    `;
    document.body.appendChild(sosOverlay);
  },

  cancelEmergencySOS() {
    const overlay = document.getElementById("sos-modal-overlay");
    if (overlay) {
      overlay.remove();
    }
    if (this.audioCtx) {
      this.audioCtx.close();
      this.audioCtx = null;
    }
  },

  playEmergencySiren() {
    try {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, this.audioCtx.currentTime); // Pitch
      osc.frequency.linearRampToValueAtTime(440, this.audioCtx.currentTime + 0.5);
      osc.frequency.linearRampToValueAtTime(880, this.audioCtx.currentTime + 1.0);
      osc.loop = true;

      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();

      // Alternate pitch every 0.5 seconds
      let low = false;
      this.sirenInterval = setInterval(() => {
        if (!this.audioCtx) {
          clearInterval(this.sirenInterval);
          return;
        }
        osc.frequency.setValueAtTime(low ? 880 : 440, this.audioCtx.currentTime);
        low = !low;
      }, 500);

    } catch (e) {
      console.warn("AudioContext not supported or blocked by user gesture");
    }
  },

  // Cart Helper
  updateCartBadge() {
    const cart = SM_LocalStorage.get("cart", []);
    const badge = document.getElementById("cart-badge");
    if (badge) {
      if (cart.length > 0) {
        badge.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    }
  },

  addToCart(id, name, price, image, category = 'catches') {
    const cart = SM_LocalStorage.get("cart", []);
    const existing = cart.find(item => item.id === id && item.category === category);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id, name, price, image, category, quantity: 1 });
    }

    SM_LocalStorage.set("cart", cart);
    this.updateCartBadge();
    this.showToast(`Added ${name} to provisions cart.`);
  },

  showToast(message, type = 'success') {
    const toast = document.createElement("div");
    toast.className = `fixed bottom-5 right-5 z-50 glass-card px-5 py-3 flex items-center gap-3 border border-blue-500/20 text-sm font-semibold animate-slide-up bg-white/90 text-slate-800 dark:bg-slate-900/90 dark:text-white`;
    toast.innerHTML = `
      <i class="bi bi-info-circle-fill text-blue-500"></i>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  setupGlobalEvents() {
    // Theme toggle listener
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => this.toggleTheme());
    }

    // SOS toggle listener
    const sosBtn = document.getElementById("sos-btn");
    if (sosBtn) {
      sosBtn.addEventListener("click", () => this.triggerEmergencySOS());
    }

    // Sidebar Active navigation detection
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".sidebar-nav-link");
    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === currentFile) {
        link.classList.add("sidebar-active-link");
      } else {
        link.classList.remove("sidebar-active-link");
      }
    });
  }
};
