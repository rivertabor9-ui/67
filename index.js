const express = require('express');
const Unblocker = require('unblocker');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8080;

// Enable CORS
app.use(cors());

// Middleware
app.use(express.static('public'));
app.use(express.json());

// 🐕 Say hi to YouTube!
console.log('\n🐕🐕🐕 DOGE UNBLOCKER 2026 🐕🐕🐕');
console.log('Say hi to YouTube!');
console.log('Much unblocker, so proxy, wow!');
console.log(`Server running on http://localhost:${PORT}\n`);

// Unblocker proxy middleware
const unblocker = Unblocker({ prefix: '/proxy/' });
app.use(unblocker);

// Home route
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>🐕 Doge Unblocker 2026</title>
      <style>
        body {
          font-family: Comic Sans MS, cursive;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0;
          color: #fff;
        }
        .container {
          text-align: center;
          background: rgba(0,0,0,0.3);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
          backdrop-filter: blur(4px);
          max-width: 500px;
        }
        h1 {
          font-size: 3em;
          margin: 0 0 10px 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }
        .doge-text {
          font-size: 1.5em;
          color: #FFD700;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
          font-weight: bold;
        }
        input {
          width: 100%;
          padding: 12px;
          margin: 20px 0;
          border: none;
          border-radius: 8px;
          font-size: 1em;
          box-sizing: border-box;
        }
        button {
          background: #FFD700;
          color: #000;
          border: none;
          padding: 12px 30px;
          font-size: 1.1em;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
          transition: transform 0.2s;
        }
        button:hover {
          transform: scale(1.05);
          background: #FFC700;
        }
        .info {
          margin-top: 20px;
          font-size: 0.9em;
          opacity: 0.9;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🐕 DOGE UNBLOCKER</h1>
        <div class="doge-text">
          <p>much proxy</p>
          <p>so unblocker</p>
          <p>wow</p>
        </div>
        <input type="text" id="url" placeholder="Enter URL (e.g., https://youtube.com)" />
        <button onclick="proxyUrl()">GO TO SITE 🐕</button>
        <div class="info">
          <p>✅ Only works in GitHub Codespaces!</p>
          <p>💬 Say hi to YouTube!</p>
        </div>
      </div>
      <script>
        function proxyUrl() {
          const url = document.getElementById('url').value;
          if (url) {
            window.location.href = '/proxy/' + (url.startsWith('http') ? url : 'https://' + url);
          } else {
            alert('much error, wow');
          }
        }
        document.getElementById('url').addEventListener('keypress', (e) => {
          if (e.key === 'Enter') proxyUrl();
        });
      </script>
    </body>
    </html>
  `);
});

// API endpoint
app.post('/api/proxy', (req, res) => {
  const { url } = req.body;
  if (url) {
    res.json({ proxyUrl: '/proxy/' + url });
  } else {
    res.status(400).json({ error: 'URL required' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Doge Unblocker listening on port ${PORT}`);
  console.log(`🌐 Open http://localhost:${PORT}`);
});
