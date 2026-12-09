// API base URL
const API_BASE = '/api';

// State management
let currentState = {
    isAuthenticated: false,
    sessionId: null,
    shopData: null
};

// DOM Elements
const authScreen = document.getElementById('auth-screen');
const shopScreen = document.getElementById('shop-screen');
const loadingScreen = document.getElementById('loading-screen');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const accessTokenInput = document.getElementById('access-token');
const authError = document.getElementById('auth-error');
const qrCode = document.getElementById('qr-code');
const shopItemsContainer = document.getElementById('shop-items-container');
const usernameDisplay = document.getElementById('username');
const creditDisplay = document.getElementById('credit-display');
const timerDisplay = document.getElementById('timer');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    generateQRCode();
    checkExistingSession();
});

function setupEventListeners() {
    loginBtn.addEventListener('click', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    accessTokenInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
}

function generateQRCode() {
    // Display the QR code image
    qrCode.innerHTML = `
        <img src="/qr_code.png" alt="Valorant OAuth QR Code" style="width: 200px; height: 200px; image-rendering: pixelated;">
    `;
    
    // Show help text
    document.querySelector('.qr-hint').textContent = 'Scan with your Riot app to log in securely';
}

async function handleLogin() {
    const token = accessTokenInput.value.trim();
    
    if (!token) {
        showError('Please enter an access token');
        return;
    }

    try {
        showScreen('loading');
        
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                access_token: token
            })
        });

        if (!response.ok) {
            throw new Error('Login failed');
        }

        const data = await response.json();
        
        if (data.success) {
            currentState.isAuthenticated = true;
            currentState.sessionId = data.session_id;
            
            // Save session to localStorage
            localStorage.setItem('sessionId', data.session_id);
            
            clearError();
            await loadShop();
        }
    } catch (error) {
        showError(error.message || 'Login failed. Please try again.');
        showScreen('auth');
    }
}

async function loadShop() {
    try {
        showScreen('loading');
        
        const response = await fetch(`${API_BASE}/shop/${currentState.sessionId}`);
        
        if (!response.ok) {
            throw new Error('Failed to load shop');
        }

        const shopData = await response.json();
        currentState.shopData = shopData;
        
        renderShop(shopData);
        startTimer(shopData.shop_expires_at);
        showScreen('shop');
    } catch (error) {
        showError('Failed to load shop: ' + error.message);
        showScreen('auth');
    }
}

function renderShop(shopData) {
    // Update header
    usernameDisplay.textContent = `Player: ${shopData.username}`;
    creditDisplay.textContent = `${shopData.remaining_credits} Credits`;
    
    // Clear and render items
    shopItemsContainer.innerHTML = '';
    
    shopData.shop_items.forEach(item => {
        const itemElement = createShopItemElement(item);
        shopItemsContainer.appendChild(itemElement);
    });
}

function createShopItemElement(item) {
    const div = document.createElement('div');
    div.className = 'shop-item';
    
    const imageUrl = item.icon || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%231a1f2e" width="100" height="100"/%3E%3C/svg%3E';
    
    div.innerHTML = `
        <div class="shop-item-image">
            <img src="${imageUrl}" alt="${item.name}" onerror="this.style.display='none'">
        </div>
        <div class="shop-item-content">
            <div class="shop-item-type">${item.item_type}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-price">
                <span class="price-value">${item.price}</span>
                <span class="price-currency">VP</span>
            </div>
        </div>
    `;
    
    return div;
}

function startTimer(expiresAt) {
    const expiryDate = new Date(expiresAt);
    
    const updateTimer = () => {
        const now = new Date();
        const diff = expiryDate - now;
        
        if (diff <= 0) {
            timerDisplay.textContent = 'Shop expired';
            return;
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        timerDisplay.textContent = `${hours}h ${minutes}m ${seconds}s`;
    };
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

async function handleLogout() {
    try {
        await fetch(`${API_BASE}/logout/${currentState.sessionId}`, {
            method: 'GET'
        });
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    currentState.isAuthenticated = false;
    currentState.sessionId = null;
    currentState.shopData = null;
    localStorage.removeItem('sessionId');
    accessTokenInput.value = '';
    
    showScreen('auth');
}

function showScreen(screenName) {
    authScreen.classList.remove('active');
    shopScreen.classList.remove('active');
    loadingScreen.classList.remove('active');
    
    switch (screenName) {
        case 'auth':
            authScreen.classList.add('active');
            break;
        case 'shop':
            shopScreen.classList.add('active');
            break;
        case 'loading':
            loadingScreen.classList.add('active');
            break;
    }
}

function showError(message) {
    authError.textContent = message;
    authError.classList.add('show');
}

function clearError() {
    authError.textContent = '';
    authError.classList.remove('show');
}

function checkExistingSession() {
    const savedSessionId = localStorage.getItem('sessionId');
    
    if (savedSessionId) {
        currentState.sessionId = savedSessionId;
        currentState.isAuthenticated = true;
        loadShop();
    }
}
