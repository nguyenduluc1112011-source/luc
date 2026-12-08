const express = require('express');

const app = express();
const port = Number(process.env.PORT) || 8080;
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.static(__dirname));

app.post('/api/tts', async (req, res) => {
  const { apiKey, voiceId, text } = req.body || {};
  if (typeof apiKey !== 'string' || !apiKey.trim() || typeof voiceId !== 'string' || !voiceId.trim()) {
    return res.status(400).json({ error: 'Cần nhập API key và Voice ID.' });
  }
  if (typeof text !== 'string' || !text.trim() || text.length > 5000) {
    return res.status(400).json({ error: 'Văn bản phải có từ 1 đến 5000 ký tự.' });
  }
  if (!/^[\w-]+$/.test(voiceId)) {
    return res.status(400).json({ error: 'Voice ID không đúng định dạng.' });
  }

  try {
    const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey.trim(),
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text: text.trim(),
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.2, use_speaker_boost: true }
      })
    });
    if (!upstream.ok) {
      // Do not return or log provider response bodies: they may contain sensitive details.
      const status = upstream.status === 401 || upstream.status === 403 ? 400 : 502;
      return res.status(status).json({ error: status === 400 ? 'API key hoặc quyền truy cập ElevenLabs không hợp lệ.' : 'ElevenLabs chưa tạo được audio. Kiểm tra Voice ID, hạn mức và thử lại.' });
    }
    res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    const audio = Buffer.from(await upstream.arrayBuffer());
    return res.send(audio);
  } catch {
    return res.status(502).json({ error: 'Không thể kết nối dịch vụ giọng AI. Hãy kiểm tra mạng và thử lại.' });
  }
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Live Sale Assistant: http://localhost:${port}`);
});
