# 🚀 Deploy Valorant Shop Checker to kamishi.ro

This guide will help you deploy your Valorant Shop Checker to your domain **kamishi.ro** using DigitalOcean.

## **Step 1: Create GitHub Account & Push Code** (5 mins)

### 1.1 Create GitHub Account
- Go to https://github.com/signup
- Create a free account
- Verify your email

### 1.2 Create New Repository
- After signing in, click `+` → "New repository"
- Name: `valorant-shop-checker`
- Description: "Valorant daily shop viewer with QR code login"
- Choose "Public" (DigitalOcean needs to access it)
- Click "Create repository"

### 1.3 Push Your Code
```bash
cd /tmp/valorant-shop-checker

# Add remote (use YOUR GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/valorant-shop-checker.git
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub credentials. Use a **Personal Access Token** (PAT):
- Go to GitHub Settings → Developer Settings → Personal Access Tokens
- Click "Generate new token"
- Select `repo` scope
- Copy the token and paste it when git asks for password

---

## **Step 2: Create DigitalOcean Account & App** (10 mins)

### 2.1 Sign Up for DigitalOcean
- Go to https://www.digitalocean.com
- Click "Sign Up"
- Use your email, choose password
- **You'll get $200 in free credits for 60 days!** 🎉

### 2.2 Verify Account
- Check your email and verify
- Add payment method (won't charge during free trial)

### 2.3 Create App
1. Go to https://cloud.digitalocean.com/apps
2. Click "Create App"
3. Connect your GitHub account
   - Click "GitHub" under "Source"
   - Authorize DigitalOcean to access your repos
4. Select your repo:
   - Repository: `valorant-shop-checker`
   - Branch: `main`
   - Click "Next"

### 2.4 Configure App
1. **Resource**: Keep default (Basic, $5/month during trial)
2. **Environment Variables**: Leave empty for now
3. Click "Next"
4. **Review**: Click "Create Resources"
5. **Wait 2-3 minutes** for deployment to complete ⏳

---

## **Step 3: Connect Your Domain** (5 mins)

### 3.1 Get App URL
- After deployment, DigitalOcean shows your app URL (like `valorant-shop-checker-xxxxx.ondigitalocean.app`)
- Copy this URL

### 3.2 Connect kamishi.ro
You need to update DNS records. The process depends on where you registered kamishi.ro:

**If kamishi.ro is on DigitalOcean:**
1. Go to Networking → Domains → kamishi.ro
2. Create DNS records:
   - Type: `CNAME`
   - Name: `shop` (or `valorant`)
   - Data: `valorant-shop-checker-xxxxx.ondigitalocean.app`
3. Wait 15-30 mins for DNS to propagate
4. Access your site: `https://shop.kamishi.ro` 🎉

**If kamishi.ro is registered elsewhere:**
1. Go to your domain registrar's DNS settings
2. Add CNAME record:
   - Subdomain: `shop`
   - Points to: `valorant-shop-checker-xxxxx.ondigitalocean.app`
3. Save and wait 15-30 mins for propagation
4. Access your site: `https://shop.kamishi.ro` 🎉

**Or use the free DigitalOcean app domain:**
- Just use: `valorant-shop-checker-xxxxx.ondigitalocean.app`
- Works immediately after deployment ✅

---

## **Step 4: Set Up Auto-Deploy** (Optional)

Your app will automatically redeploy when you push to GitHub:

```bash
# Make changes locally
# Commit and push
git add -A
git commit -m "Update shop items"
git push origin main

# Wait 1-2 mins, your live site updates automatically! 🚀
```

---

## **Testing Your Deployment**

1. Open your site (e.g., `https://shop.kamishi.ro`)
2. Click "Generate QR Code"
3. QR code should display
4. Scan with phone (or test locally)
5. Shop should load with 4 weapon skins ✅

---

## **Troubleshooting**

### App won't start
- Check logs: DigitalOcean App → Logs tab
- Common issues:
  - `Procfile` syntax error
  - Missing dependencies in `requirements.txt`
  - Port binding issue

### Domain not working
- Wait 30 mins for DNS propagation
- Flush DNS cache:
  ```bash
  # macOS
  sudo dscacheutil -flushcache
  
  # Linux
  sudo systemctl restart systemd-resolved
  ```

### QR code not scanning
- Ensure your domain/app URL is correctly configured
- QR code now points to your live domain, not localhost!

---

## **Cost Breakdown**

- **DigitalOcean App Platform**: $5-12/month (or free during $200 trial)
- **Domain**: Already have kamishi.ro ✅
- **Total**: FREE for first 2 months! 🎉

---

## **Next Steps**

1. ✅ Create GitHub account
2. ✅ Push code to GitHub
3. ✅ Create DigitalOcean account
4. ✅ Create App and connect GitHub
5. ✅ Point kamishi.ro to your app
6. ✅ Test the live deployment
7. 🎉 Share with friends!

Need help? Reply with any issues and I can help debug!

---

**Last Updated**: 2024-12-09
**Status**: Ready for Production ✅
