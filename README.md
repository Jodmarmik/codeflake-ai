# ⚡ Codeflake AI

A ChatGPT-style AI chatbot powered by [OpenRouter](https://openrouter.ai), built for deployment on [Koyeb](https://koyeb.com).

📢 Follow us: [t.me/codeflake](https://t.me/codeflake)

---

## 🚀 Deploy to Koyeb (Step by Step)

### 1. Push this repo to GitHub

```bash
git init
git add .
git commit -m "Initial commit — Codeflake AI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/codeflake-ai.git
git push -u origin main
```

### 2. Create a Koyeb account
Go to [koyeb.com](https://koyeb.com) and sign up (free tier available).

### 3. Create a new App on Koyeb

1. Click **"Create App"**
2. Choose **GitHub** as source
3. Select your `codeflake-ai` repository
4. Set **Branch** → `main`
5. Set **Build command** → `npm install`
6. Set **Run command** → `node server.js`
7. Set **Port** → `3000`

### 4. Add Environment Variables on Koyeb

In the **Environment Variables** section, add:

| Key | Value |
|-----|-------|
| `OPENROUTER_API_KEY` | `sk-or-v1-your-key-here` |
| `SITE_URL` | `https://your-app-name.koyeb.app` |
| `SITE_NAME` | `Codeflake AI` |

> ⚠️ **Never commit your API key to GitHub.** Always use environment variables.

### 5. Deploy!
Click **Deploy**. Your app will be live at `https://your-app.koyeb.app` in ~2 minutes.

---

## 💻 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env
# Edit .env and add your OPENROUTER_API_KEY

# 3. Start the server
npm start

# App runs at http://localhost:3000
```

---

## 🗂 Project Structure

```
codeflake-ai/
├── server.js          # Express backend — proxies OpenRouter API
├── package.json       # Node.js dependencies
├── Procfile           # Koyeb/Heroku start command
├── .env.example       # Environment variable template
├── .gitignore         # Ignores node_modules, .env
└── public/
    └── index.html     # Frontend chat UI
```

---

## 🤖 Supported Models (all free)

| Model | Description |
|-------|-------------|
| `arcee-ai/trinity-large-preview:free` | Trinity Large — default |
| `deepseek/deepseek-chat-v3-0324:free` | DeepSeek V3 |
| `meta-llama/llama-3.1-8b-instruct:free` | Llama 3.1 8B |
| `meta-llama/llama-3.3-70b-instruct:free` | Llama 3.3 70B |
| `google/gemma-3-27b-it:free` | Gemma 3 27B |
| `mistralai/mistral-7b-instruct:free` | Mistral 7B |
| `qwen/qwen3-14b:free` | Qwen3 14B |

---

## 🔒 Security

- The OpenRouter API key is stored **only on the server** via environment variables
- The frontend calls `/api/chat` on your own server — the key is never exposed in the browser
- Model selection is validated server-side against an allowlist

---

Made with ❤️ by [Codeflake](https://t.me/codeflake)
