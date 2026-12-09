# Valorant Shop Checker

A web application to check your Valorant shop with Riot authentication via QR code scanning.

## Features

✨ **User Features:**
- 🔐 Login via Riot app QR code scan
- 👀 View current shop items (weapon skins, buddies, cards, sprays)
- 💰 See item prices in VP
- ⏱️ Shop refresh countdown timer
- 📱 Responsive mobile-friendly design

## Project Structure

```
valorant-shop-checker/
├── main.py              # FastAPI backend
├── requirements.txt     # Python dependencies
└── static/
    ├── index.html       # Main HTML page
    ├── style.css        # Styling (Valorant theme)
    └── app.js           # Frontend logic
```

## Setup & Installation

### Prerequisites
- Python 3.8+
- pip

### Installation Steps

1. **Navigate to project directory:**
```bash
cd valorant-shop-checker
```

2. **Create virtual environment (optional but recommended):**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Run the server:**
```bash
python -m uvicorn main:app --reload
```

The app will be available at `http://localhost:8000`

## Usage

### For Testing

1. **Without Riot OAuth Integration (Demo Mode):**
   - Use any test token in the "Use Access Token" field
   - Click "Login"
   - View demo shop items

2. **With Real Riot Authentication:**
   - Implement Riot OAuth2 integration in `main.py` (see TODO comments)
   - Replace mock shop data with actual Valorant API calls
   - Add database for session management

## Configuration

### Environment Variables (Optional)

Create a `.env` file for sensitive data:

```env
RIOT_CLIENT_ID=your_riot_client_id
RIOT_CLIENT_SECRET=your_riot_client_secret
```

## API Endpoints

### Authentication

**POST `/api/login`**
- Request: `{ "access_token": "token" }`
- Response: `{ "success": true, "session_id": "..." }`

**GET `/api/logout/{session_id}`**
- Logout user and clear session

### Shop

**GET `/api/shop/{session_id}`**
- Returns shop data with items, prices, and rotation info
- Response includes weapon skins, buddies, cards, sprays

## Development Notes

### Next Steps to Production

1. **Riot OAuth Integration:**
   - Register with Riot Developer Portal
   - Implement OAuth2 flow in backend
   - Add proper token verification

2. **Database:**
   - Add PostgreSQL/MongoDB for session storage
   - Store user preferences and shop history

3. **Real API Integration:**
   - Use Valorant API (https://valorant-api.com)
   - Cache shop data for performance
   - Add error handling for API failures

4. **Security:**
   - Implement CSRF protection
   - Add rate limiting
   - Secure session tokens with JWT
   - Use HTTPS in production

5. **Features to Add:**
   - Notifications when specific skins are in shop
   - Price history tracking
   - Wishlist functionality
   - Multi-account support

## Troubleshooting

**Port already in use?**
```bash
python -m uvicorn main:app --reload --port 8001
```

**Module not found?**
```bash
pip install -r requirements.txt
```

**CORS issues?**
Add to main.py:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## License

MIT License - Feel free to use and modify!

## Support

For issues or questions about Valorant integration, check:
- Riot Developer Portal: https://developer.riotgames.com/
- Valorant API: https://valorant-api.com/
