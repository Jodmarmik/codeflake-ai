const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

const OR_API_KEY = process.env.OPENROUTER_API_KEY || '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';
const OR_URL     = 'https://openrouter.ai/api/v1/chat/completions';
const SITE_URL   = process.env.SITE_URL   || 'https://codeflake.koyeb.app';
const SITE_NAME  = process.env.SITE_NAME  || 'Codeflake AI';

// Allowed free models
const ALLOWED_MODELS = new Set([
  'arcee-ai/trinity-large-preview:free',
  'deepseek/deepseek-chat-v3-0324:free',
  'meta-llama/llama-3.1-8b-instruct:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemma-3-27b-it:free',
  'mistralai/mistral-7b-instruct:free',
  'qwen/qwen3-14b:free',
]);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check for Koyeb
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'Codeflake AI' }));

// Chat endpoint — streams SSE back to client
app.post('/api/chat', async (req, res) => {
  const { messages, model } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const selectedModel = ALLOWED_MODELS.has(model)
    ? model
    : 'arcee-ai/trinity-large-preview:free';

  // Set SSE headers
  res.setHeader('Content-Type',      'text/event-stream');
  res.setHeader('Cache-Control',     'no-cache');
  res.setHeader('Connection',        'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  try {
    const orRes = await fetch(OR_URL, {
      method:  'POST',
      headers: {
        'Authorization': `Bearer ${OR_API_KEY}`,
        'Content-Type':  'application/json',
        'HTTP-Referer':  SITE_URL,
        'X-Title':       SITE_NAME,
      },
      body: JSON.stringify({ model: selectedModel, messages, stream: true }),
    });

    if (!orRes.ok) {
      const errBody = await orRes.json().catch(() => ({}));
      const msg = errBody?.error?.message || `OpenRouter error ${orRes.status}`;
      res.write(`data: ${JSON.stringify({ error: msg })}\n\n`);
      res.write('data: [DONE]\n\n');
      return res.end();
    }

    // Pipe SSE stream from OpenRouter → client
    orRes.body.on('data', chunk => {
      res.write(chunk);
    });

    orRes.body.on('end', () => {
      res.write('data: [DONE]\n\n');
      res.end();
    });

    orRes.body.on('error', err => {
      console.error('Stream error:', err);
      res.end();
    });

    // If client disconnects, destroy upstream
    req.on('close', () => orRes.body.destroy());

  } catch (err) {
    console.error('Fetch error:', err);
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }
});

// Catch-all → serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Codeflake AI running on port ${PORT}`);
});
