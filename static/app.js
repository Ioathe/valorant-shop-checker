// API base URL
const API_BASE = '/api';

// State management
let currentState = {
    isAuthenticated: false,
    sessionId: null,
    shopData: null,
    qrSessionId: null,
    pollingInterval: null
};

// DOM Elements
const authScreen = document.getElementById('auth-screen');
const shopScreen = document.getElementById('shop-screen');
const loadingScreen = document.getElementById('loading-screen');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const authError = document.getElementById('auth-error');
const authStatus = document.getElementById('auth-status');
const qrImg = document.getElementById('qr-img');
const shopItemsContainer = document.getElementById('shop-items-container');
const usernameDisplay = document.getElementById('username');
const creditDisplay = document.getElementById('credit-display');
const timerDisplay = document.getElementById('timer');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    checkExistingSession();
    
    // Listen for auth callback messages from popup
    window.addEventListener('message', handleAuthMessage);
});

function setupEventListeners() {
    logoutBtn.addEventListener('click', handleLogout);
    loginBtn.addEventListener('click', generateNewQR);
}

async function generateNewQR() {
    try {
        clearError();
        authStatus.innerHTML = '';
        
        // Request new QR code from backend
        const response = await fetch(`${API_BASE}/qr/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to generate QR code');
        }

        const data = await response.json();
        
        // Store session ID for polling
        currentState.qrSessionId = data.session_id;
        
        // Display QR code
        qrImg.src = data.qr_code;
        
        // Reset button state
        loginBtn.textContent = 'QR Code Generated!';
        loginBtn.style.opacity = '0.8';
        
        // Start polling for authentication
        startQRPolling(data.session_id);
        
        authStatus.innerHTML = '<p>✓ QR code ready. Scan with your phone...</p>';
        
    } catch (error) {
        showError('Failed to generate QR code: ' + error.message);
        loginBtn.textContent = 'Generate QR Code';
    }
}

function startQRPolling(sessionId) {
    // Clear any existing polling
    if (currentState.pollingInterval) {
        clearInterval(currentState.pollingInterval);
    }
    
    // Poll every 1 second for authentication
    currentState.pollingInterval = setInterval(async () => {
        try {
            const response = await fetch(`${API_BASE}/qr/status/${sessionId}`);
            
            if (!response.ok) {
                return;
            }
            
            const data = await response.json();
            
            if (data.authenticated && data.user_session_id) {
                // Clear polling
                clearInterval(currentState.pollingInterval);
                currentState.pollingInterval = null;
                
                // Authentication successful
                authStatus.innerHTML = '<p style="color: #0ffe7a;">✓ Logged in! Loading shop...</p>';
                
                // Set user session
                currentState.sessionId = data.user_session_id;
                currentState.isAuthenticated = true;
                localStorage.setItem('sessionId', data.user_session_id);
                
                // Load shop
                await loadShop();
            } else if (data.status === 'expired') {
                // QR code expired
                clearInterval(currentState.pollingInterval);
                currentState.pollingInterval = null;
                showError('QR code expired. Generate a new one.');
                loginBtn.textContent = 'Generate QR Code';
            }
        } catch (error) {
            console.error('Polling error:', error);
        }
    }, 1000);
}

function handleAuthMessage(event) {
    // Handle auth callback from popup
    if (event.data.type === 'auth_success') {
        currentState.sessionId = event.data.session_id;
        currentState.isAuthenticated = true;
        localStorage.setItem('sessionId', event.data.session_id);
        
        // Clear polling
        if (currentState.pollingInterval) {
            clearInterval(currentState.pollingInterval);
            currentState.pollingInterval = null;
        }
        
        loadShop();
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
    
    // Clear polling if active
    if (currentState.pollingInterval) {
        clearInterval(currentState.pollingInterval);
        currentState.pollingInterval = null;
    }
    
    currentState.isAuthenticated = false;
    currentState.sessionId = null;
    currentState.shopData = null;
    currentState.qrSessionId = null;
    localStorage.removeItem('sessionId');
    
    showScreen('auth');
    clearError();
    authStatus.innerHTML = '';
    loginBtn.textContent = 'Generate QR Code';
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
    authError.innerHTML = `<span style="color: #ff4654;">❌ ${message}</span>`;
    authError.classList.add('show');
}

function clearError() {
    authError.innerHTML = '';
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
