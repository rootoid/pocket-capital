// ===== Pocket Capital - Game Logic =====

// Utility Functions
const formatMoney = (amount) => {
    if (amount >= 1e12) return '$' + (amount / 1e12).toFixed(2) + 'T';
    if (amount >= 1e9) return '$' + (amount / 1e9).toFixed(2) + 'B';
    if (amount >= 1e6) return '$' + (amount / 1e6).toFixed(2) + 'M';
    if (amount >= 1e3) return '$' + (amount / 1e3).toFixed(2) + 'K';
    return '$' + amount.toFixed(2);
};

// Game State
const gameState = {
    cash: 100,
    totalEarned: 0,
    incomePerSecond: 0,
    businesses: {},
    realEstate: {},
    cars: {},
    stocks: {},
    upgrades: {},
    achievements: {},
    clicker: {
        tapValue: 1,
        bubbleValueBonus: 1,
        multiplier: 1,
        bubblesPopped: 0,
        totalBubblesPopped: 0,
        bubblesForNextMultiplier: 10
    },
    lastSaveTime: Date.now(),
    startTime: Date.now()
};

// Business Data
const businessData = [
    { id: 'lemonade', name: 'Lemonade Stand', icon: '🍋', baseCost: 50, baseIncome: 1, unlockCost: 0 },
    { id: 'newspaper', name: 'Newspaper Route', icon: '📰', baseCost: 200, baseIncome: 5, unlockCost: 100 },
    { id: 'carwash', name: 'Car Wash', icon: '🧽', baseCost: 1000, baseIncome: 25, unlockCost: 500 },
    { id: 'pizzeria', name: 'Pizza Shop', icon: '🍕', baseCost: 5000, baseIncome: 100, unlockCost: 2500 },
    { id: 'gym', name: 'Fitness Gym', icon: '💪', baseCost: 25000, baseIncome: 400, unlockCost: 12500 },
    { id: 'hotel', name: 'Boutique Hotel', icon: '🏨', baseCost: 100000, baseIncome: 1500, unlockCost: 50000 },
    { id: 'tech', name: 'Tech Startup', icon: '💻', baseCost: 500000, baseIncome: 6000, unlockCost: 250000 },
    { id: 'bank', name: 'Investment Bank', icon: '🏦', baseCost: 2500000, baseIncome: 25000, unlockCost: 1000000 }
];

// Real Estate Data
const realEstateData = [
    { id: 'apartment', name: 'Studio Apartment', icon: '🏠', baseCost: 10000, baseIncome: 50, unlockCost: 0 },
    { id: 'duplex', name: 'Duplex House', icon: '🏡', baseCost: 50000, baseIncome: 200, unlockCost: 25000 },
    { id: 'condo', name: 'Luxury Condo', icon: '🏢', baseCost: 200000, baseIncome: 800, unlockCost: 100000 },
    { id: 'mansion', name: 'Mansion Estate', icon: '🏰', baseCost: 1000000, baseIncome: 4000, unlockCost: 500000 },
    { id: 'penthouse', name: 'Penthouse Suite', icon: '🌆', baseCost: 5000000, baseIncome: 20000, unlockCost: 2500000 },
    { id: 'resort', name: 'Beach Resort', icon: '🏖️', baseCost: 25000000, baseIncome: 100000, unlockCost: 10000000 },
    { id: 'skyscraper', name: 'Skyscraper Tower', icon: '🏙️', baseCost: 100000000, baseIncome: 500000, unlockCost: 50000000 },
    { id: 'island', name: 'Private Island', icon: '🏝️', baseCost: 500000000, baseIncome: 2500000, unlockCost: 250000000 }
];

// Cars Data
const carsData = [
    { id: 'sedan', name: 'Luxury Sedan', icon: '🚗', baseCost: 5000, baseIncome: 20, unlockCost: 0 },
    { id: 'suv', name: 'Premium SUV', icon: '🚙', baseCost: 25000, baseIncome: 80, unlockCost: 10000 },
    { id: 'sports', name: 'Sports Car', icon: '🏎️', baseCost: 100000, baseIncome: 350, unlockCost: 50000 },
    { id: 'supercar', name: 'Supercar', icon: '🚘', baseCost: 500000, baseIncome: 1500, unlockCost: 250000 },
    { id: 'hypercar', name: 'Hypercar', icon: '⚡', baseCost: 2000000, baseIncome: 6000, unlockCost: 1000000 },
    { id: 'vintage', name: 'Vintage Classic', icon: '🚕', baseCost: 5000000, baseIncome: 15000, unlockCost: 2500000 },
    { id: 'limo', name: 'Stretch Limousine', icon: '🚐', baseCost: 10000000, baseIncome: 35000, unlockCost: 5000000 },
    { id: 'yacht', name: 'Mega Yacht', icon: '🛥️', baseCost: 50000000, baseIncome: 180000, unlockCost: 25000000 }
];

// Stock Data
const stockData = [
    { id: 'TCHN', name: 'TechNova Inc', basePrice: 150, volatility: 0.15 },
    { id: 'GRNE', name: 'GreenEnergy Co', basePrice: 85, volatility: 0.12 },
    { id: 'LUXR', name: 'LuxuryRetail', basePrice: 220, volatility: 0.18 },
    { id: 'HLTH', name: 'HealthPlus', basePrice: 175, volatility: 0.10 },
    { id: 'CRYP', name: 'CryptoVault', basePrice: 50, volatility: 0.35 }
];

// Upgrades Data
const upgradesData = [
    { id: 'tap1', name: 'Better Fingers', icon: '👆', description: 'Tap value +$1', cost: 100, effect: { type: 'tapBoost', value: 1 } },
    { id: 'tap2', name: 'Golden Touch', icon: '✨', description: 'Tap value +$5', cost: 1000, effect: { type: 'tapBoost', value: 5 } },
    { id: 'tap3', name: 'Midas Touch', icon: '👑', description: 'Tap value +$25', cost: 10000, effect: { type: 'tapBoost', value: 25 } },
    { id: 'tap4', name: 'Diamond Hands', icon: '💎', description: 'Tap value +$100', cost: 100000, effect: { type: 'tapBoost', value: 100 } },
    { id: 'bubble1', name: 'Bubble Value+', icon: '🫧', description: 'Bubble bonus +50%', cost: 500, effect: { type: 'bubbleBoost', value: 0.5 } },
    { id: 'bubble2', name: 'Super Bubbles', icon: '⭐', description: 'Bubble bonus +100%', cost: 5000, effect: { type: 'bubbleBoost', value: 1 } },
    { id: 'bubble3', name: 'Mega Bubbles', icon: '💫', description: 'Bubble bonus +200%', cost: 50000, effect: { type: 'bubbleBoost', value: 2 } },
    { id: 'bubble4', name: 'Ultra Bubbles', icon: '🌟', description: 'Bubble bonus +500%', cost: 500000, effect: { type: 'bubbleBoost', value: 5 } },
    { id: 'manager1', name: 'Auto Manager', icon: '👔', description: 'All income +10%', cost: 10000, effect: { type: 'globalBoost', multiplier: 1.1 } },
    { id: 'marketing', name: 'Marketing Campaign', icon: '📢', description: 'All income +25%', cost: 100000, effect: { type: 'globalBoost', multiplier: 1.25 } },
    { id: 'automation', name: 'Full Automation', icon: '�', description: 'All income +50%', cost: 1000000, effect: { type: 'globalBoost', multiplier: 1.5 } },
    { id: 'empire', name: 'Empire Builder', icon: '🏛️', description: 'All income x2', cost: 10000000, effect: { type: 'globalBoost', multiplier: 2 } }
];

// Achievements Data
const achievementsData = [
    { id: 'first_dollar', name: 'First Dollar', icon: '💵', description: 'Earn your first $100', requirement: { type: 'totalEarned', value: 100 } },
    { id: 'tapper', name: 'Tapper', icon: '👆', description: 'Pop 100 bubbles', requirement: { type: 'bubblesPopped', value: 100 } },
    { id: 'entrepreneur', name: 'Entrepreneur', icon: '💼', description: 'Own 5 businesses', requirement: { type: 'businessCount', value: 5 } },
    { id: 'landlord', name: 'Landlord', icon: '🏠', description: 'Own 3 properties', requirement: { type: 'realEstateCount', value: 3 } },
    { id: 'collector', name: 'Car Collector', icon: '🚗', description: 'Own 3 cars', requirement: { type: 'carCount', value: 3 } },
    { id: 'millionaire', name: 'Millionaire', icon: '💰', description: 'Earn $1,000,000', requirement: { type: 'totalEarned', value: 1000000 } },
    { id: 'billionaire', name: 'Billionaire', icon: '🤑', description: 'Earn $1,000,000,000', requirement: { type: 'totalEarned', value: 1000000000 } },
    { id: 'bubble_master', name: 'Bubble Master', icon: '🫧', description: 'Pop 1000 bubbles', requirement: { type: 'bubblesPopped', value: 1000 } }
];

// Initialize game state
function initGameState() {
    businessData.forEach(b => { gameState.businesses[b.id] = { level: 0, owned: false }; });
    realEstateData.forEach(r => { gameState.realEstate[r.id] = { level: 0, owned: false }; });
    carsData.forEach(c => { gameState.cars[c.id] = { level: 0, owned: false }; });
    stockData.forEach(s => { gameState.stocks[s.id] = { shares: 0, avgBuyPrice: 0, currentPrice: s.basePrice, priceHistory: [s.basePrice] }; });
    upgradesData.forEach(u => { gameState.upgrades[u.id] = { purchased: false }; });
    achievementsData.forEach(a => { gameState.achievements[a.id] = { unlocked: false }; });
}

// Calculate income per second
function calculateIncome() {
    let income = 0;
    let globalMultiplier = 1;

    upgradesData.forEach(u => {
        if (gameState.upgrades[u.id]?.purchased && u.effect.type === 'globalBoost') {
            globalMultiplier *= u.effect.multiplier;
        }
    });

    const calcIncome = (data, state) => {
        data.forEach(item => {
            const s = state[item.id];
            if (s && s.owned && s.level > 0) income += item.baseIncome * s.level;
        });
    };

    calcIncome(businessData, gameState.businesses);
    calcIncome(realEstateData, gameState.realEstate);
    calcIncome(carsData, gameState.cars);

    return income * globalMultiplier;
}

function getItemCost(baseCost, level) {
    return Math.floor(baseCost * Math.pow(1.15, level));
}

// UI Functions
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const icons = { success: '✅', error: '❌', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = 'toastIn 0.3s ease reverse'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Generic render function for businesses, real estate, cars
function renderItemList(containerId, data, stateObj, buyFn) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    data.forEach(item => {
        const state = stateObj[item.id];
        const cost = getItemCost(item.baseCost, state.level);
        const canAfford = gameState.cash >= cost;
        const isUnlocked = item.unlockCost === 0 || gameState.cash >= item.unlockCost || state.owned;

        let incomeDisplay = state.owned && state.level > 0 ? item.baseIncome * state.level : 0;

        const card = document.createElement('div');
        card.className = `business-card ${state.owned ? 'owned' : ''} ${!isUnlocked ? 'locked' : ''}`;
        card.id = `card-${item.id}`;
        card.innerHTML = `
            <div class="business-header">
                <div class="business-icon">${item.icon}</div>
                <div class="business-info">
                    <div class="business-name">${item.name}</div>
                    <div class="business-level">${state.owned ? `Level ${state.level}` : (isUnlocked ? 'Not owned' : `Unlock at ${formatMoney(item.unlockCost)}`)}</div>
                </div>
            </div>
            <div class="business-stats">
                <div class="business-stat">
                    <span class="business-stat-label">Income/sec</span>
                    <span class="business-stat-value">${formatMoney(incomeDisplay)}</span>
                </div>
                <div class="business-stat">
                    <span class="business-stat-label">${state.owned ? 'Upgrade' : 'Buy'} Cost</span>
                    <span class="business-stat-value">${formatMoney(cost)}</span>
                </div>
            </div>
            <div class="business-actions">
                <button class="btn ${canAfford && isUnlocked ? 'btn-primary' : 'btn-secondary'} btn-block" 
                        onclick="${buyFn}('${item.id}')" ${!canAfford || !isUnlocked ? 'disabled' : ''}>
                    ${state.owned ? '⬆️ Upgrade' : '🛒 Buy'}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderBusinesses() { renderItemList('businesses-list', businessData, gameState.businesses, 'buyBusiness'); }
function renderRealEstate() { renderItemList('realestate-list', realEstateData, gameState.realEstate, 'buyRealEstate'); }
function renderCars() { renderItemList('cars-list', carsData, gameState.cars, 'buyCar'); }

function renderStocks() {
    const container = document.getElementById('stocks-list');
    container.innerHTML = '';

    stockData.forEach(s => {
        const state = gameState.stocks[s.id];
        const change = ((state.currentPrice - s.basePrice) / s.basePrice * 100);
        const isPositive = change >= 0;
        const holdingsValue = state.shares * state.currentPrice;

        const card = document.createElement('div');
        card.className = 'stock-card';
        card.innerHTML = `
            <div class="stock-header">
                <div class="stock-info">
                    <div class="stock-symbol">${s.id}</div>
                    <div class="stock-name">${s.name}</div>
                </div>
                <div class="stock-price">
                    <div class="stock-current-price">${formatMoney(state.currentPrice)}</div>
                    <div class="stock-change ${isPositive ? 'positive' : 'negative'}">${isPositive ? '+' : ''}${change.toFixed(2)}%</div>
                </div>
            </div>
            <div class="stock-chart"><canvas id="chart-${s.id}"></canvas></div>
            <div class="stock-holdings">
                <span class="holdings-label">Holdings: ${state.shares} shares</span>
                <span class="holdings-value">${formatMoney(holdingsValue)}</span>
            </div>
            <div class="stock-actions">
                <button class="btn btn-success" onclick="openTradeModal('${s.id}', 'buy')">Buy</button>
                <button class="btn btn-danger" onclick="openTradeModal('${s.id}', 'sell')" ${state.shares <= 0 ? 'disabled' : ''}>Sell</button>
            </div>
        `;
        container.appendChild(card);
        setTimeout(() => drawStockChart(s.id, state.priceHistory), 0);
    });
}

function drawStockChart(stockId, priceHistory) {
    const canvas = document.getElementById(`chart-${stockId}`);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const width = canvas.offsetWidth, height = canvas.offsetHeight, padding = 5;
    if (priceHistory.length < 2) return;

    const min = Math.min(...priceHistory) * 0.95, max = Math.max(...priceHistory) * 1.05, range = max - min;
    ctx.beginPath();
    ctx.strokeStyle = priceHistory[priceHistory.length - 1] >= priceHistory[0] ? '#10b981' : '#ef4444';
    ctx.lineWidth = 2;

    priceHistory.forEach((price, i) => {
        const x = padding + (i / (priceHistory.length - 1)) * (width - padding * 2);
        const y = height - padding - ((price - min) / range) * (height - padding * 2);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    const color = priceHistory[priceHistory.length - 1] >= priceHistory[0] ? '16, 185, 129' : '239, 68, 68';
    gradient.addColorStop(0, `rgba(${color}, 0.3)`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = gradient;
    ctx.fill();
}

function renderUpgrades() {
    const container = document.getElementById('upgrades-list');
    container.innerHTML = '';

    upgradesData.forEach(u => {
        const state = gameState.upgrades[u.id];
        const canAfford = gameState.cash >= u.cost;

        const card = document.createElement('div');
        card.className = `upgrade-card ${state.purchased ? 'purchased' : ''}`;
        card.innerHTML = `
            <div class="upgrade-icon">${u.icon}</div>
            <div class="upgrade-info">
                <div class="upgrade-name">${u.name}</div>
                <div class="upgrade-description">${u.description}</div>
            </div>
            <button class="btn ${state.purchased ? 'btn-secondary' : (canAfford ? 'btn-gold' : 'btn-secondary')}" 
                    onclick="buyUpgrade('${u.id}')" ${state.purchased || !canAfford ? 'disabled' : ''}>
                ${state.purchased ? '✓' : formatMoney(u.cost)}
            </button>
        `;
        container.appendChild(card);
    });
}

function renderAchievements() {
    const container = document.getElementById('achievements-list');
    container.innerHTML = '';

    achievementsData.forEach(a => {
        const state = gameState.achievements[a.id];
        const progress = getAchievementProgress(a);

        const card = document.createElement('div');
        card.className = `achievement-card ${state.unlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <span class="achievement-icon">${a.icon}</span>
            <div class="achievement-name">${a.name}</div>
            <div class="achievement-description">${a.description}</div>
            ${!state.unlocked ? `<div class="achievement-progress"><div class="achievement-progress-fill" style="width: ${Math.min(progress * 100, 100)}%"></div></div>` : ''}
        `;
        container.appendChild(card);
    });
}

function getAchievementProgress(achievement) {
    const req = achievement.requirement;
    switch (req.type) {
        case 'totalEarned': return gameState.totalEarned / req.value;
        case 'businessCount': return Object.values(gameState.businesses).filter(b => b.owned).length / req.value;
        case 'realEstateCount': return Object.values(gameState.realEstate).filter(r => r.owned).length / req.value;
        case 'carCount': return Object.values(gameState.cars).filter(c => c.owned).length / req.value;
        case 'bubblesPopped': return gameState.clicker.totalBubblesPopped / req.value;
        default: return 0;
    }
}

// Update UI - called frequently to keep buttons up to date
function updateUI() {
    gameState.incomePerSecond = calculateIncome();
    document.getElementById('cash-amount').textContent = formatMoney(gameState.cash);
    document.getElementById('income-rate').textContent = formatMoney(gameState.incomePerSecond) + '/s';
    document.getElementById('net-worth').textContent = formatMoney(calculateNetWorth());
    document.getElementById('business-count').textContent =
        Object.values(gameState.businesses).filter(b => b.owned).length +
        Object.values(gameState.realEstate).filter(r => r.owned).length +
        Object.values(gameState.cars).filter(c => c.owned).length;

    // Update clicker stats
    const tapVal = getTapValue();
    document.getElementById('tap-value').textContent = formatMoney(tapVal);
    document.getElementById('tap-multiplier').textContent = 'x' + gameState.clicker.multiplier;
    document.getElementById('bubbles-popped').textContent = gameState.clicker.totalBubblesPopped;
    document.getElementById('next-multiplier').textContent = 'x' + (gameState.clicker.multiplier + 1);
    document.getElementById('bubbles-for-next').textContent = gameState.clicker.bubblesPopped;
    document.getElementById('bubbles-needed').textContent = gameState.clicker.bubblesForNextMultiplier;
    document.getElementById('multiplier-progress-fill').style.width =
        (gameState.clicker.bubblesPopped / gameState.clicker.bubblesForNextMultiplier * 100) + '%';

    // Update active tab buttons dynamically
    updateActiveTabButtons();
}

function updateActiveTabButtons() {
    const activeTab = document.querySelector('.tab-content.active');
    if (!activeTab) return;

    const tabId = activeTab.id;
    if (tabId === 'businesses-tab') updateButtonStates(businessData, gameState.businesses, 'buyBusiness');
    else if (tabId === 'realestate-tab') updateButtonStates(realEstateData, gameState.realEstate, 'buyRealEstate');
    else if (tabId === 'cars-tab') updateButtonStates(carsData, gameState.cars, 'buyCar');
    else if (tabId === 'upgrades-tab') updateUpgradeButtons();
}

function updateButtonStates(data, stateObj, buyFn) {
    data.forEach(item => {
        const state = stateObj[item.id];
        const cost = getItemCost(item.baseCost, state.level);
        const canAfford = gameState.cash >= cost;
        const isUnlocked = item.unlockCost === 0 || gameState.cash >= item.unlockCost || state.owned;

        const card = document.getElementById(`card-${item.id}`);
        if (!card) return;

        const btn = card.querySelector('.btn');
        if (btn) {
            btn.disabled = !canAfford || !isUnlocked;
            btn.className = `btn ${canAfford && isUnlocked ? 'btn-primary' : 'btn-secondary'} btn-block`;
        }

        // Update cost display
        const costEl = card.querySelector('.business-stat:last-child .business-stat-value');
        if (costEl) costEl.textContent = formatMoney(cost);
    });
}

function updateUpgradeButtons() {
    upgradesData.forEach(u => {
        const state = gameState.upgrades[u.id];
        const canAfford = gameState.cash >= u.cost;
        const btns = document.querySelectorAll(`.upgrade-card button`);
        // Simple approach - refresh render
    });
}

function calculateNetWorth() {
    let netWorth = gameState.cash;
    stockData.forEach(s => { netWorth += gameState.stocks[s.id].shares * gameState.stocks[s.id].currentPrice; });
    return netWorth;
}

// Buy Functions
function buyItem(data, stateObj, itemId, itemType) {
    const item = data.find(i => i.id === itemId);
    const state = stateObj[itemId];
    const cost = getItemCost(item.baseCost, state.level);

    if (gameState.cash >= cost) {
        gameState.cash -= cost;
        state.level++;
        if (!state.owned) state.owned = true;
        showToast(`${item.name} upgraded to level ${state.level}!`);

        if (itemType === 'business') renderBusinesses();
        else if (itemType === 'realestate') renderRealEstate();
        else if (itemType === 'car') renderCars();

        updateUI();
        checkAchievements();
        saveGame();
    }
}

function buyBusiness(id) { buyItem(businessData, gameState.businesses, id, 'business'); }
function buyRealEstate(id) { buyItem(realEstateData, gameState.realEstate, id, 'realestate'); }
function buyCar(id) { buyItem(carsData, gameState.cars, id, 'car'); }

function buyUpgrade(upgradeId) {
    const upgrade = upgradesData.find(u => u.id === upgradeId);
    const state = gameState.upgrades[upgradeId];

    if (gameState.cash >= upgrade.cost && !state.purchased) {
        gameState.cash -= upgrade.cost;
        state.purchased = true;

        // Apply boosts immediately
        if (upgrade.effect.type === 'tapBoost') {
            gameState.clicker.tapValue += upgrade.effect.value;
        }
        if (upgrade.effect.type === 'bubbleBoost') {
            gameState.clicker.bubbleValueBonus += upgrade.effect.value;
        }

        showToast(`${upgrade.name} purchased!`);
        renderUpgrades();
        updateUI();
        checkAchievements();
        saveGame();
    }
}

// Clicker Functions
function getTapValue() {
    return gameState.clicker.tapValue * gameState.clicker.multiplier;
}

function getBubbleValue(bubbleType) {
    const base = getTapValue() * gameState.clicker.bubbleValueBonus;
    if (bubbleType === 'mega') return base * 20;
    if (bubbleType === 'gold') return base * 5;
    return base * 2;
}

function handleAreaTap(e) {
    // Check if we clicked on a bubble - don't give tap money if clicking bubble
    if (e.target.classList.contains('bubble')) return;

    const earnings = getTapValue();
    gameState.cash += earnings;
    gameState.totalEarned += earnings;

    // Show floating text at click position
    const clickerArea = document.getElementById('clicker-area');
    const rect = clickerArea.getBoundingClientRect();
    const effect = document.createElement('div');
    effect.className = 'tap-effect';
    effect.textContent = '+' + formatMoney(earnings);
    effect.style.left = (e.clientX - rect.left) + 'px';
    effect.style.top = (e.clientY - rect.top) + 'px';
    clickerArea.appendChild(effect);
    setTimeout(() => effect.remove(), 800);

    updateUI();
}

function spawnBubble() {
    const container = document.getElementById('bubble-container');
    const clickerTab = document.getElementById('clicker-tab');
    if (!container || !clickerTab.classList.contains('active')) return;

    // Limit max bubbles on screen
    if (container.children.length >= 8) return;

    const bubble = document.createElement('div');
    const rand = Math.random();
    let bubbleType = 'normal';
    let size = 45 + Math.random() * 20;

    // Determine bubble type
    if (rand < 0.03) {
        bubbleType = 'mega';
        size = 65 + Math.random() * 15;
    } else if (rand < 0.15) {
        bubbleType = 'gold';
        size = 55 + Math.random() * 15;
    }

    const value = getBubbleValue(bubbleType);

    bubble.className = `bubble ${bubbleType}`;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    // Random position anywhere on the pad
    bubble.style.left = (Math.random() * 70 + 15) + '%';
    bubble.style.top = (Math.random() * 70 + 15) + '%';
    bubble.dataset.value = value;
    bubble.dataset.type = bubbleType;

    bubble.textContent = bubbleType === 'mega' ? '💎' : (bubbleType === 'gold' ? '⭐' : formatMoney(value));

    bubble.addEventListener('click', (e) => popBubble(e, bubble));
    bubble.addEventListener('touchstart', (e) => { e.preventDefault(); popBubble(e, bubble); }, { passive: false });

    container.appendChild(bubble);

    // Bubbles disappear after a few seconds
    setTimeout(() => { if (bubble.parentNode) bubble.remove(); }, 3000 + Math.random() * 2000);
}

function popBubble(e, bubble) {
    e.stopPropagation();
    if (bubble.classList.contains('bubble-pop')) return;

    const value = parseFloat(bubble.dataset.value);
    gameState.cash += value;
    gameState.totalEarned += value;
    gameState.clicker.bubblesPopped++;
    gameState.clicker.totalBubblesPopped++;

    // Show value earned
    const clickerArea = document.getElementById('clicker-area');
    const rect = clickerArea.getBoundingClientRect();
    const bubbleRect = bubble.getBoundingClientRect();
    const effect = document.createElement('div');
    effect.className = 'tap-effect bubble-reward';
    effect.textContent = '+' + formatMoney(value);
    effect.style.left = (bubbleRect.left - rect.left + bubbleRect.width / 2) + 'px';
    effect.style.top = (bubbleRect.top - rect.top) + 'px';
    effect.style.color = bubble.dataset.type === 'mega' ? '#ec4899' : (bubble.dataset.type === 'gold' ? '#fbbf24' : '#4ade80');
    clickerArea.appendChild(effect);
    setTimeout(() => effect.remove(), 800);

    // Check multiplier upgrade
    if (gameState.clicker.bubblesPopped >= gameState.clicker.bubblesForNextMultiplier) {
        gameState.clicker.multiplier++;
        gameState.clicker.bubblesPopped = 0;
        gameState.clicker.bubblesForNextMultiplier = Math.floor(gameState.clicker.bubblesForNextMultiplier * 1.5);
        showToast(`🎉 Multiplier upgraded to x${gameState.clicker.multiplier}!`, 'warning');
    }

    bubble.classList.add('bubble-pop');
    setTimeout(() => bubble.remove(), 300);
    updateUI();
    checkAchievements();
}

// Trade Modal
let currentTrade = { stockId: null, type: null, quantity: 1 };

function openTradeModal(stockId, type) {
    currentTrade = { stockId, type, quantity: 1 };
    const stock = stockData.find(s => s.id === stockId);
    const state = gameState.stocks[stockId];

    document.getElementById('modal-title').textContent = `${type === 'buy' ? 'Buy' : 'Sell'} ${stock.name}`;
    const maxQty = type === 'buy' ? Math.floor(gameState.cash / state.currentPrice) : state.shares;

    document.getElementById('modal-body').innerHTML = `
        <p>Current Price: <strong>${formatMoney(state.currentPrice)}</strong></p>
        <div class="trade-amount-input">
            <button class="trade-amount-btn" onclick="adjustTradeQty(-10)">-10</button>
            <button class="trade-amount-btn" onclick="adjustTradeQty(-1)">-1</button>
            <div class="trade-amount-value" id="trade-qty">${currentTrade.quantity}</div>
            <button class="trade-amount-btn" onclick="adjustTradeQty(1)">+1</button>
            <button class="trade-amount-btn" onclick="adjustTradeQty(10)">+10</button>
        </div>
        <button class="btn btn-secondary btn-block btn-sm" onclick="setMaxQty(${maxQty})">Max (${maxQty})</button>
        <div class="trade-summary" style="margin-top: 16px;">
            <div class="trade-summary-row"><span>Shares</span><span id="trade-shares">${currentTrade.quantity}</span></div>
            <div class="trade-summary-row"><span>Price per share</span><span>${formatMoney(state.currentPrice)}</span></div>
            <div class="trade-summary-row"><span>Total</span><span id="trade-total">${formatMoney(state.currentPrice)}</span></div>
        </div>
    `;

    document.getElementById('modal-confirm').textContent = type === 'buy' ? 'Buy' : 'Sell';
    document.getElementById('modal-confirm').className = `btn ${type === 'buy' ? 'btn-success' : 'btn-danger'}`;
    document.getElementById('modal-confirm').onclick = executeTrade;
    document.getElementById('purchase-modal').classList.remove('hidden');
}

function adjustTradeQty(delta) {
    const state = gameState.stocks[currentTrade.stockId];
    const maxQty = currentTrade.type === 'buy' ? Math.floor(gameState.cash / state.currentPrice) : state.shares;
    currentTrade.quantity = Math.max(1, Math.min(maxQty, currentTrade.quantity + delta));
    updateTradeModal();
}

function setMaxQty(max) { currentTrade.quantity = Math.max(1, max); updateTradeModal(); }

function updateTradeModal() {
    const state = gameState.stocks[currentTrade.stockId];
    document.getElementById('trade-qty').textContent = currentTrade.quantity;
    document.getElementById('trade-shares').textContent = currentTrade.quantity;
    document.getElementById('trade-total').textContent = formatMoney(state.currentPrice * currentTrade.quantity);
}

function executeTrade() {
    const state = gameState.stocks[currentTrade.stockId];
    const total = state.currentPrice * currentTrade.quantity;

    if (currentTrade.type === 'buy' && gameState.cash >= total) {
        gameState.cash -= total;
        const newTotal = state.shares + currentTrade.quantity;
        state.avgBuyPrice = (state.avgBuyPrice * state.shares + total) / newTotal;
        state.shares = newTotal;
        showToast(`Bought ${currentTrade.quantity} shares!`);
    } else if (currentTrade.type === 'sell' && state.shares >= currentTrade.quantity) {
        gameState.cash += total;
        state.shares -= currentTrade.quantity;
        showToast(`Sold ${currentTrade.quantity} shares for ${formatMoney(total)}!`);
    }

    closeModal();
    renderStocks();
    updateUI();
    saveGame();
}

function closeModal() { document.getElementById('purchase-modal').classList.add('hidden'); }

// Stock Price Updates
function updateStockPrices() {
    stockData.forEach(s => {
        const state = gameState.stocks[s.id];
        const change = (Math.random() - 0.5) * 2 * s.volatility;
        const minPrice = s.basePrice * 0.5, maxPrice = s.basePrice * 2;
        state.currentPrice = Math.max(minPrice, Math.min(maxPrice, state.currentPrice * (1 + change)));
        state.priceHistory.push(state.currentPrice);
        if (state.priceHistory.length > 30) state.priceHistory.shift();
    });
}

// Achievements
function checkAchievements() {
    achievementsData.forEach(a => {
        if (!gameState.achievements[a.id].unlocked) {
            const req = a.requirement;
            let achieved = false;

            switch (req.type) {
                case 'totalEarned': achieved = gameState.totalEarned >= req.value; break;
                case 'businessCount': achieved = Object.values(gameState.businesses).filter(b => b.owned).length >= req.value; break;
                case 'realEstateCount': achieved = Object.values(gameState.realEstate).filter(r => r.owned).length >= req.value; break;
                case 'carCount': achieved = Object.values(gameState.cars).filter(c => c.owned).length >= req.value; break;
                case 'bubblesPopped': achieved = gameState.clicker.totalBubblesPopped >= req.value; break;
            }

            if (achieved) {
                gameState.achievements[a.id].unlocked = true;
                showToast(`🏆 Achievement: ${a.name}!`, 'warning');
                renderAchievements();
            }
        }
    });
}

// Save/Load
function saveGame() { localStorage.setItem('pocketCapital_save', JSON.stringify(gameState)); }

function loadGame() {
    const saved = localStorage.getItem('pocketCapital_save');
    if (saved) {
        const loaded = JSON.parse(saved);
        Object.keys(loaded).forEach(key => {
            if (typeof gameState[key] === 'object' && !Array.isArray(gameState[key])) {
                Object.assign(gameState[key], loaded[key]);
            } else {
                gameState[key] = loaded[key];
            }
        });

        const offlineTime = (Date.now() - gameState.lastSaveTime) / 1000;
        if (offlineTime > 60) {
            const offlineEarnings = calculateIncome() * offlineTime * 0.5;
            if (offlineEarnings > 0) {
                gameState.cash += offlineEarnings;
                gameState.totalEarned += offlineEarnings;
                setTimeout(() => showToast(`Welcome back! Earned ${formatMoney(offlineEarnings)} offline!`), 2500);
            }
        }
    }
}

// Tab Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tab = btn.dataset.tab;
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            document.getElementById(`${tab}-tab`).classList.add('active');

            // Render tab content
            if (tab === 'businesses') renderBusinesses();
            else if (tab === 'realestate') renderRealEstate();
            else if (tab === 'cars') renderCars();
            else if (tab === 'stocks') renderStocks();
            else if (tab === 'upgrades') renderUpgrades();
            else if (tab === 'achievements') renderAchievements();
        });
    });

    // Modal close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.querySelector('.modal-backdrop').addEventListener('click', closeModal);

    // Clicker - tap anywhere on the pad
    const clickerArea = document.getElementById('clicker-area');
    clickerArea.addEventListener('click', handleAreaTap);
    clickerArea.addEventListener('touchstart', (e) => {
        if (!e.target.classList.contains('bubble')) {
            handleAreaTap(e.touches[0]);
        }
    }, { passive: true });
}

// Game Loop
function gameLoop() {
    const income = calculateIncome() / 10;
    if (income > 0) {
        gameState.cash += income;
        gameState.totalEarned += income;
    }
    updateUI();
}

// Initialization
function init() {
    initGameState();
    loadGame();
    setupNavigation();
    updateUI();

    // Game loop - 100ms tick
    setInterval(gameLoop, 100);

    // Stock updates
    setInterval(() => {
        updateStockPrices();
        if (document.getElementById('stocks-tab').classList.contains('active')) renderStocks();
    }, 3000);

    // Bubble spawning
    const bubbleRate = gameState.upgrades.bubble1?.purchased ? 1000 : 1500;
    setInterval(spawnBubble, bubbleRate);

    // Auto-save
    setInterval(() => { gameState.lastSaveTime = Date.now(); saveGame(); }, 30000);

    // Check achievements
    setInterval(checkAchievements, 5000);

    // Hide loading
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('game-container').classList.remove('hidden');
    }, 2200);
}

document.addEventListener('DOMContentLoaded', init);
