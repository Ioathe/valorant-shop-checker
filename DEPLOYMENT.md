# 🚀 Deploy to DigitalOcean - Complete Guide

Your Valorant Shop Checker app is ready to go live! Follow this guide to deploy to DigitalOcean.

## 📋 Requirements

- DigitalOcean account (create free: https://www.digitalocean.com)
- Your existing domain
- Git installed on your computer
- GitHub account (free)

## 🎯 Step-by-Step Deployment

### Step 1: Create a GitHub Repository

Your code needs to be on GitHub for DigitalOcean to access it.

**Option A: Using Command Line**

```bash
# Navigate to project directory
cd /tmp/valorant-shop-checker

# Initialize git repo
git init
git add .
git commit -m "Initial commit: Valorant Shop Checker"

# Create new repo on github.com (do this in browser first)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/valorant-shop-checker.git
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Web Interface**

1. Go to https://github.com/new
2. Create repository named `valorant-shop-checker`
3. Clone it: `git clone https://github.com/YOUR_USERNAME/valorant-shop-checker.git`
4. Copy all files from `/tmp/valorant-shop-checker/` into the cloned folder
5. Run:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Connect DigitalOcean App Platform

1. **Login to DigitalOcean**: https://cloud.digitalocean.com/

2. **Create New App**:
   - Click "Apps" in the left sidebar
   - Click "Create App"
   - Choose "GitHub" as source
   - Connect your GitHub account if needed
   - Select `valorant-shop-checker` repository
   - Branch: `main`
   - Click "Next"

3. **Configure App Settings**:
   - Name: `valorant-shop-checker`
   - Region: Select one close to you
   - Click "Next"

4. **Configure Components**:
   - Type: "Web Service"
   - Name: `web`
   - Source: GitHub repository
   - Build Command: Leave blank (default)
   - Run Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - HTTP Port: `8000`
   - Click "Next"

5. **Environment Variables** (optional but recommended):
   - Add any environment variables needed:
   ```
   RIOT_CLIENT_ID=your_value_here
   RIOT_CLIENT_SECRET=your_value_here
   ```

6. **Deploy**:
   - Review settings
   - Click "Create Resources"
   - Wait for deployment (5-10 minutes)

### Step 3: Connect Your Domain

Once deployment is complete:

1. **Go to App Settings**:
   - Click on your app
   - Go to "Settings" tab

2. **Add Custom Domain**:
   - Scroll to "Domains"
   - Click "Add Domain"
   - Enter your domain (e.g., `valorant-shop.com`)
   - Click "Add Domain"

3. **Update Domain DNS**:
   - DigitalOcean will show you DNS records to add
   - Login to your domain registrar (GoDaddy, Namecheap, etc.)
   - Add these records:
     - **CNAME**: Point `valorant-shop.com` to DigitalOcean's load balancer
     - Or use **A records** provided by DigitalOcean

4. **Wait for SSL Certificate**:
   - DigitalOcean automatically creates free SSL/TLS certificate
   - Wait 10-30 minutes for HTTPS to activate
   - Your site will have green 🔒 lock icon

### Step 4: Verify Deployment

Your app is now live! Test it:

```bash
# Replace with your actual domain
curl https://your-domain.com

# Or open in browser:
# https://your-domain.com
```

## 💰 Pricing

- **DigitalOcean App Platform**: $5-12/month (or pay-as-you-go)
  - Includes free SSL/TLS
  - Automatic deployments from GitHub
  - Database options available
  
- **Custom Domain**: $10-15/year at registrars like:
  - Namecheap
  - GoDaddy
  - Google Domains

## 🔄 Auto-Deployment

Awesome feature: Every time you push to GitHub, DigitalOcean automatically deploys!

```bash
cd /tmp/valorant-shop-checker
git add .
git commit -m "Updated shop items"
git push origin main
# ✨ Your site updates automatically in 2-5 minutes!
```

## 🔐 Security Checklist

Before going live:

- [ ] Add HTTPS (DigitalOcean handles this automatically)
- [ ] Set environment variables for secrets (never commit them)
- [ ] Add rate limiting to API endpoints
- [ ] Enable CORS only for your domain
- [ ] Regular backups enabled

Add to `main.py` for security:

```python
from fastapi.middleware.cors import CORSMiddleware

# After creating app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 📊 Monitoring

DigitalOcean shows:
- CPU & Memory usage
- Deployment history
- Logs for debugging
- Uptime monitoring

Access in App Platform dashboard under "Insights"

## 🆘 Troubleshooting

**App won't deploy?**
- Check "Logs" tab in DigitalOcean
- Look for error messages
- Verify `Procfile` exists and is correct
- Check `requirements.txt` has all dependencies

**Domain not connecting?**
- DNS can take 24-48 hours to propagate
- Verify DNS records in your registrar
- Use `nslookup` or `dig` to check:
  ```bash
  nslookup your-domain.com
  ```

**SSL certificate not generating?**
- Wait 30+ minutes after adding domain
- Verify domain DNS is pointing to DigitalOcean
- Check domain in app settings is spelled correctly

**High response time?**
- Might need to upgrade DigitalOcean plan
- Add caching for shop data
- Use CDN for static files

## 🛠️ Advanced: Database Setup

If you want to store user data:

1. **In DigitalOcean App Platform**:
   - Create PostgreSQL database
   - Get connection string
   - Add to environment variables

2. **Install PostgreSQL driver**:
   ```bash
   pip install psycopg2-binary sqlalchemy
   ```

3. **Update `main.py`** to use database instead of `user_sessions` dict

## 📚 Resources

- DigitalOcean Apps Docs: https://docs.digitalocean.com/products/app-platform/
- Domain Setup: https://docs.digitalocean.com/products/app-platform/how-to/manage-domains/
- FastAPI Deployment: https://fastapi.tiangolo.com/deployment/
- Python on DigitalOcean: https://docs.digitalocean.com/developer-center/

## ✨ Next Steps

After deployment:

1. **Monitor Performance**
   - Check DigitalOcean dashboard daily first week
   - Look for errors or unusual patterns

2. **Enhance Features**
   - Add real Riot API integration
   - Create user database
   - Add notifications

3. **Scale as Needed**
   - Upgrade DigitalOcean plan if traffic grows
   - Add caching (Redis)
   - Setup CDN for static files

---

**Your Valorant Shop Checker is ready to go live!** 🚀

Questions? Check DigitalOcean docs or visit the community forum.
