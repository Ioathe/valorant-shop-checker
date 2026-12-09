# 🚀 DigitalOcean Quick Deploy

## TL;DR - Deploy in 10 Minutes

### 1. GitHub Setup (5 min)
```bash
cd /tmp/valorant-shop-checker
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/valorant-shop-checker.git
git push -u origin main
```

### 2. DigitalOcean Setup (5 min)
1. Create account: https://www.digitalocean.com
2. Click "Apps" → "Create App"
3. Select GitHub repo `valorant-shop-checker`
4. Set Run Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Click "Create Resources"
6. Wait for green checkmark ✅

### 3. Connect Domain
1. After deployment, go to "Settings"
2. Add Domain (e.g., `valorant-shop.com`)
3. Update DNS at your registrar with records DigitalOcean provides
4. Wait 10-30 minutes for HTTPS
5. Visit your live site! 🎉

---

## Project Files Ready for Deployment

✅ `Procfile` - Tells DigitalOcean how to run your app
✅ `runtime.txt` - Specifies Python 3.9
✅ `requirements.txt` - All dependencies listed
✅ `main.py` - FastAPI backend
✅ `static/` - Frontend (HTML/CSS/JS)

## Pricing

| Component | Cost |
|-----------|------|
| DigitalOcean App | $5-12/month |
| Custom Domain | $10-15/year |
| SSL Certificate | FREE (included) |

---

## After Deployment

**Push updates live:**
```bash
git add .
git commit -m "Updated features"
git push origin main
# ✨ Automatically deploys in 2-5 min!
```

---

## Still Need to Do

Before going fully live:

- [ ] Get custom domain (Namecheap, GoDaddy, etc.)
- [ ] Create Riot Developer account for real OAuth
- [ ] Add environment variables to DigitalOcean
- [ ] Test login flow on live domain

---

## Support Files

- **Full guide**: See `DEPLOYMENT.md`
- **Local testing**: See `README.md`
- **Quick start**: See `QUICK_START.md`

Good luck! 🎮
