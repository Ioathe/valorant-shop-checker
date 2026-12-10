# 🎮 Valorant Shop Checker

A web application that lets you check your Valorant daily shop with **QR code authentication**. Scan a code with your phone, and your shop loads automatically on your browser.

## ✨ Features

- **QR Code Authentication** - Scan to login (no passwords needed!)
- **Live Shop Display** - See all 4 daily weapon skins with prices
- **Real-time Countdown** - Timer shows when the shop refreshes
- **Multi-User Support** - Multiple people can use it simultaneously
- **Dark Valorant Theme** - Professional in-game inspired design
- **Mobile Responsive** - Works on all devices
- **Fast & Secure** - Built with FastAPI + modern web standards

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.9+
- pip (Python package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/valorant-shop-checker.git
cd valorant-shop-checker

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn main:app --reload
```

Open `http://localhost:8000` in your browser.

## 📦 Deployment

### Deploy to DigitalOcean (Recommended)

1. Push code to GitHub (see instructions in DEPLOYMENT_INSTRUCTIONS.md)
2. Create DigitalOcean App Platform app connected to this repo
3. Set runtime to Python 3.9
4. Connect your domain (kamishi.ro)
5. Done! 🎉

**Cost**: FREE for first 2 months ($200 DigitalOcean credit), then $5-12/month

[Full deployment guide →](DEPLOYMENT_INSTRUCTIONS.md)

## 📂 Project Structure

```
valorant-shop-checker/
├── main.py                 # FastAPI backend
├── static/
│   ├── index.html         # HTML pages
│   ├── app.js             # Frontend logic
│   └── style.css          # Styling
├── requirements.txt       # Python dependencies
├── Procfile              # DigitalOcean config
└── DEPLOYMENT_INSTRUCTIONS.md  # Setup guide
```

## 🔧 How It Works

### Authentication Flow
1. User lands on the site
2. Clicks "Generate QR Code"
3. QR code displays (points to callback URL)
4. User scans with their phone
5. Phone redirects to backend callback
6. Backend creates session
7. Frontend detects authentication via polling
8. Shop automatically loads ✅

### Shop Display
- Shows exactly 4 weapon skins (as in real Valorant)
- Displays player username and credit balance
- Real-time countdown to next refresh
- Item prices in VP (Valorant Points)

## 🛠️ Tech Stack

- **Backend**: FastAPI (Python)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **QR Code**: Python `qrcode` library
- **Hosting**: DigitalOcean App Platform
- **Domain**: Custom domain support

## 📋 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | Health check |
| `/api/qr/generate` | POST | Generate new QR code |
| `/api/qr/status/{id}` | GET | Check auth status |
| `/api/shop/{session_id}` | GET | Fetch shop items |
| `/api/logout/{session_id}` | GET | Logout user |
| `/auth/callback` | GET | OAuth callback |

## 🔐 Security

- Session-based authentication (no passwords stored)
- HTTPS ready (DigitalOcean auto-SSL)
- CORS configured for cross-origin requests
- Input validation on all endpoints

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## 🤝 Contributing

This project is open source! Feel free to:
- Report bugs via GitHub Issues
- Submit pull requests for improvements
- Suggest new features

## 📝 License

MIT License - feel free to use this project for personal or commercial use.

## 🆘 Support

Having issues? Check out:
- [DEPLOYMENT_INSTRUCTIONS.md](DEPLOYMENT_INSTRUCTIONS.md) - Full setup guide
- [QUICK_DEPLOY.txt](QUICK_DEPLOY.txt) - Quick checklist
- GitHub Issues - Ask questions

## 🎯 Roadmap

- [ ] Real Riot OAuth2 integration (when Riot releases it)
- [ ] Persistent shop history
- [ ] Multiple account support
- [ ] Notifications for new shops
- [ ] Custom cosmetics display
- [ ] Mobile app version

## 📚 Resources

- [Valorant API Documentation](https://developer.riotgames.com)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)

---

**Made with ❤️ for Valorant players**

[Deploy Now →](DEPLOYMENT_INSTRUCTIONS.md) | [Live Demo →](https://shop.kamishi.ro)
# Deployment fix 1796866134
