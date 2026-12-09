# 🎮 Valorant Shop Checker - Quick Start

Your website is now live! Here's everything you need to know:

## 🚀 Access Your Site

**URL:** http://localhost:8000

The server is running and ready to use!

## 📝 How to Use

### Step 1: Login
- **Option A (QR Code):** Scan the QR code with your Riot app (future implementation)
- **Option B (Test Token):** For now, enter any test string in the "Use Access Token" field and click "Login"
  - Example: `test-token-12345`

### Step 2: View Your Shop
Once logged in, you'll see:
- ✨ Your shop items (Weapon skins, Buddy skins, Cards, Sprays)
- 💰 Price in Valorant Points (VP)
- 📦 Item type and details
- ⏱️ Countdown timer showing when shop refreshes

### Step 3: Manage Session
- Click "Logout" button to sign out
- Your session persists across page refreshes

## 🎨 Features Included

✅ **Login System**
- Token-based authentication
- Session persistence (localStorage)

✅ **Shop Display**
- Grid layout of shop items
- Item images, names, types, and prices
- Responsive mobile design

✅ **Timer**
- Real-time countdown to shop refresh
- Updates every second

✅ **Styling**
- Authentic Valorant-themed UI
- Dark mode optimized
- Smooth animations and transitions

## 🔧 Backend API

The FastAPI backend provides these endpoints:

```
POST  /api/login              - Authenticate user
GET   /api/shop/{session_id}  - Get shop items
GET   /api/logout/{session_id} - Logout user
GET   /api/health            - Health check
```

## 📂 Project Files

```
/tmp/valorant-shop-checker/
├── main.py          - FastAPI backend
├── requirements.txt - Dependencies
├── README.md        - Full documentation
└── static/
    ├── index.html   - Web page
    ├── style.css    - Styling (1800+ lines)
    └── app.js       - Frontend logic
```

## 🔐 Next Steps (Real Implementation)

To use with your actual Valorant account:

1. **Get Riot Developer Credentials:**
   - Visit https://developer.riotgames.com/
   - Create an application
   - Get your Client ID and Secret

2. **Enable OAuth2:**
   - Implement OAuth flow in `main.py`
   - Add proper Riot API integration
   - Secure token handling

3. **Connect Real API:**
   - Use official Valorant API
   - Fetch actual shop data
   - Add user database

## ⚙️ Configuration

Create `.env` file in `/tmp/valorant-shop-checker/`:

```
RIOT_CLIENT_ID=your_client_id
RIOT_CLIENT_SECRET=your_client_secret
```

## 🐛 Troubleshooting

**Server not responding?**
Check if it's running:
```bash
curl http://localhost:8000
```

**Want to change port?**
Edit the port in the startup command and update URL accordingly.

**Need to restart?**
The server is running as a background process. Kill it with:
```bash
pkill -f "uvicorn main:app"
```

Then restart:
```bash
cd /tmp/valorant-shop-checker
python3 -m uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🎯 Demo Data

Currently shows mock shop data with:
- 3 Weapon skins (Blastx, Duality, K/TAC)
- 1 Buddy skin (Spectrum)
- 1 Player card (Spectrum)

This is placeholder data to demonstrate the UI. Replace with real API calls for production.

## 📱 Mobile Ready

The site is fully responsive and works great on:
- 📱 Phones
- 📱 Tablets
- 💻 Desktops

## 🎓 Learning Resources

- FastAPI Docs: https://fastapi.tiangolo.com/
- Valorant API: https://valorant-api.com/
- Riot Developer: https://developer.riotgames.com/

---

**Enjoy your Valorant Shop Checker!** 🎮

Questions? Check the README.md file in the project directory.
