from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, FileResponse
from pydantic import BaseModel
import httpx
import os
from datetime import datetime, timedelta
import json
import uuid
import qrcode
from io import BytesIO

app = FastAPI()

# Configuration
RIOT_CLIENT_ID = os.getenv("RIOT_CLIENT_ID", "")
RIOT_CLIENT_SECRET = os.getenv("RIOT_CLIENT_SECRET", "")
VALORANT_API_URL = "https://api.henrikdev.gg/valorant"
APP_URL = os.getenv("APP_URL", "http://localhost:8000")

# Store for session data (in production, use a proper database)
qr_sessions = {}  # Stores pending QR auth attempts
user_sessions = {}  # Stores authenticated user sessions

class LoginRequest(BaseModel):
    access_token: str

class ShopItem(BaseModel):
    uuid: str
    name: str
    price: int
    icon: str
    item_type: str

class ShopResponse(BaseModel):
    username: str
    shop_items: list
    remaining_credits: int
    shop_expires_at: str

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "online"}

@app.get("/callback/riot.txt")
async def serve_riot_verification():
    """Serve Riot OAuth verification file"""
    return FileResponse("riot.txt", media_type="text/plain")

@app.post("/api/qr/generate")
async def generate_qr():
    """
    Generate a new QR code for authentication
    Returns a unique session ID and QR code image
    """
    try:
        session_id = str(uuid.uuid4())
        
        # Create the callback URL that will be encoded in the QR code
        callback_url = f"{APP_URL}/auth/callback?session_id={session_id}"
        
        # Store session as pending
        qr_sessions[session_id] = {
            "status": "pending",
            "created_at": datetime.now().isoformat(),
            "expires_at": (datetime.now() + timedelta(minutes=5)).isoformat(),
            "authenticated": False
        }
        
        # Generate QR code
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        qr.add_data(callback_url)
        qr.make(fit=True)
        
        img = qr.make_image(fill_color="black", back_color="white")
        
        # Convert to base64 for JSON response
        import base64
        buffer = BytesIO()
        img.save(buffer, format="PNG")
        buffer.seek(0)
        qr_base64 = base64.b64encode(buffer.getvalue()).decode()
        
        return {
            "success": True,
            "session_id": session_id,
            "qr_code": f"data:image/png;base64,{qr_base64}"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/qr/status/{session_id}")
async def check_qr_status(session_id: str):
    """
    Check if QR code has been scanned and authenticated
    Frontend polls this endpoint
    """
    try:
        if session_id not in qr_sessions:
            raise HTTPException(status_code=404, detail="Session not found")
        
        session = qr_sessions[session_id]
        
        # Check if session has expired
        expires_at = datetime.fromisoformat(session["expires_at"])
        if datetime.now() > expires_at:
            session["status"] = "expired"
        
        # Return user session ID if authenticated
        user_session_id = session.get("user_session_id")
        
        return {
            "session_id": session_id,
            "status": session["status"],
            "authenticated": session.get("authenticated", False),
            "user_session_id": user_session_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/auth/callback")
async def auth_callback(session_id: str):
    """
    Callback URL that is encoded in QR code
    When user scans QR and authenticates with Riot app, it redirects here
    """
    try:
        if session_id not in qr_sessions:
            raise HTTPException(status_code=404, detail="Invalid session")
        
        # Simulate successful authentication
        # In production, Riot app would redirect here with auth tokens
        qr_sessions[session_id]["status"] = "authenticated"
        qr_sessions[session_id]["authenticated"] = True
        
        # Create user session
        user_session_id = str(uuid.uuid4())
        user_sessions[user_session_id] = {
            "qr_session_id": session_id,
            "created_at": datetime.now().isoformat(),
            "expires_at": (datetime.now() + timedelta(hours=24)).isoformat(),
            "username": "Player#1234"
        }
        
        # Store user_session_id in QR session so frontend can retrieve it
        qr_sessions[session_id]["user_session_id"] = user_session_id
        
        # Return HTML page that closes and notifies parent window
        html_response = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <title>Authentication Successful</title>
            <style>
                body {{
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background: linear-gradient(135deg, #0f4c75 0%, #3282b8 100%);
                }}
                .container {{
                    text-align: center;
                    color: white;
                }}
                h1 {{ margin: 0; }}
                p {{ margin: 10px 0 0 0; opacity: 0.8; }}
            </style>
        </head>
        <body>
            <div class="container">
                <h1>✓ Logged In!</h1>
                <p>You can close this tab and return to the shop.</p>
            </div>
            <script>
                // Store session ID and notify parent window
                localStorage.setItem('valorant_session_id', '{user_session_id}');
                localStorage.setItem('qr_authenticated', 'true');
                
                // If this was opened from a popup, close it
                if (window.opener) {{
                    window.opener.postMessage({{
                        type: 'auth_success',
                        session_id: '{user_session_id}'
                    }}, '*');
                    setTimeout(() => window.close(), 2000);
                }}
            </script>
        </body>
        </html>
        """
        return html_response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/login")
async def login(request: LoginRequest):
    """
    Authenticate user with Riot access token from QR code scan
    In production, verify this token with Riot's OAuth
    """
    try:
        token = request.access_token
        
        session_id = f"session_{uuid.uuid4()}"
        user_sessions[session_id] = {
            "token": token,
            "created_at": datetime.now().isoformat(),
            "expires_at": (datetime.now() + timedelta(hours=24)).isoformat()
        }
        
        return {
            "success": True,
            "session_id": session_id,
            "message": "Login successful"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/shop/{session_id}")
async def get_shop(session_id: str):
    """
    Fetch Valorant shop for authenticated user
    Uses public Valorant API endpoint
    """
    try:
        if session_id not in user_sessions:
            raise HTTPException(status_code=401, detail="Invalid session")
        
        # For demo purposes, we'll fetch shop data from a public endpoint
        # In production, you'd use the user's actual account data
        
        # Mock shop data - Valorant shop only shows 4 weapon skins per day
        shop_data = {
            "username": "Player#1234",
            "shop_expires_at": (datetime.now() + timedelta(hours=23)).isoformat(),
            "remaining_credits": 2850,
            "shop_items": [
                {
                    "uuid": "1",
                    "name": "Blastx Weaponsmith Odin",
                    "price": 3200,
                    "icon": "https://media.valorantapi.com/weaponskins/e63f39d6-4e21-b921-2bba-e3c05e9c17df/displayicon.png",
                    "item_type": "Weapon Skin"
                },
                {
                    "uuid": "2",
                    "name": "Duality Phantom",
                    "price": 1775,
                    "icon": "https://media.valorantapi.com/weaponskins/70fba06d-4b93-5dd5-84ee-39797881058b/displayicon.png",
                    "item_type": "Weapon Skin"
                },
                {
                    "uuid": "3",
                    "name": "K/TAC Operator",
                    "price": 1775,
                    "icon": "https://media.valorantapi.com/weaponskins/0ff59de6-4bb1-5ba7-45d2-b4aca34c77a4/displayicon.png",
                    "item_type": "Weapon Skin"
                },
                {
                    "uuid": "4",
                    "name": "Spectrum Classic",
                    "price": 875,
                    "icon": "https://media.valorantapi.com/weaponskins/60d05ff9-4d4b-b921-2a4a-b9755b6ed4a9/displayicon.png",
                    "item_type": "Weapon Skin"
                }
            ]
        }
        
        return shop_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/logout/{session_id}")
async def logout(session_id: str):
    """Logout user"""
    if session_id in user_sessions:
        del user_sessions[session_id]
    return {"success": True, "message": "Logged out"}

# Mount static files
app.mount("/", StaticFiles(directory="static", html=True), name="static")
