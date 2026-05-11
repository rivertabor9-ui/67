# 🐕 DOGE UNBLOCKER 2026

> Much unblocker, so proxy, wow!

A web proxy service that **ONLY works in GitHub Codespaces**. Perfect for students and developers who need to bypass network restrictions in an educational environment.

## ✨ Features

- 🐕 **Doge-themed UI** with much wow
- 🌐 **Web proxy** to bypass network blocks
- 🔐 **Works exclusively in Codespaces** (requires devcontainer)
- ⚡ **Auto-forwarding** of port 8080
- 💬 **Say hi to YouTube** on startup
- 📱 **Simple, clean interface**

## 🚀 Quick Start

### In GitHub Codespaces:

1. Click the **Code** button → **Codespaces** → **Create codespace on main**
2. Wait for the environment to build (30-60 seconds)
3. You'll see the proxy running on port 8080
4. Click **"Open in Browser"** when the notification appears
5. Enter any URL and click **GO TO SITE 🐕**

### Local Development (requires Node.js):

```bash
npm install
npm start
```

Then visit `http://localhost:8080`

## 🎮 Usage

### Via Web UI:
1. Enter a URL (e.g., `youtube.com` or `https://youtube.com`)
2. Click "GO TO SITE 🐕"
3. Browse through the proxy!

### Via Direct URL:
```
http://localhost:8080/proxy/https://youtube.com
http://localhost:8080/proxy/https://reddit.com
```

### Via API:
```bash
curl -X POST http://localhost:8080/api/proxy \
  -H "Content-Type: application/json" \
  -d '{"url": "https://youtube.com"}'
```

## 🔧 Configuration

The devcontainer is configured in `.devcontainer/devcontainer.json`:
- **Image**: Node.js 20
- **Port**: 8080 (auto-forwarded)
- **Auto-start**: `npm start` runs automatically

## ⚠️ Important Notes

- ✅ **ONLY works in GitHub Codespaces** (requires devcontainer)
- ⚠️ Use responsibly and ethically
- 📚 For educational and testing purposes only
- 🚫 Do not use to bypass security controls without permission
- 🔐 Don't access illegal content or violate TOS

## 📋 Requirements

- GitHub Codespaces access (free tier works!)
- Modern web browser
- Internet connection

## 🐕 Why Only Codespaces?

This unblocker requires:
1. A `.devcontainer` configuration
2. Automatic port forwarding
3. Node.js environment
4. Isolation from local network

All of these are native to GitHub Codespaces!

## 📝 License

MIT - Use freely for educational purposes

## 💬 Say Hi to YouTube!

When you start the server, you'll see:
```
🐕🐕🐕 DOGE UNBLOCKER 2026 🐕🐕🐕
Say hi to YouTube!
Much unblocker, so proxy, wow!
Server running on http://localhost:8080
```

---

**Much proxy, so unblocker, wow! 🐕**
