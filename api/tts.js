// GET /api/tts?t=<German text>&v=you|them  -> audio/mpeg
// GET /api/tts?check=1                      -> {"provider": "..."}
// On Vercel this speaks through AI Gateway with the project's own sign-in, so no key is needed.
// To use your own account instead, set AZURE_SPEECH_KEY + AZURE_SPEECH_REGION, or ELEVENLABS_API_KEY.
const E = process.env;
global.window ??= {};
require('../bank.js');
const clean = s => String(s || '').replace(/\*/g, '').trim();
const BANK = new Set();
for (const s in window.SENTENCES) for (const l of window.SENTENCES[s].trim().split('\n')) { const p = l.split(' | '); BANK.add(clean(p[1])); if (p[5]) BANK.add(clean(p[5])); }
for (const s in window.WORDS) for (const l of window.WORDS[s].trim().split('\n')) BANK.add(clean(l.split('|')[1]));

const ELEVEN = { you: 'JBFqnCBsd6RMkjVDRZzb', them: 'hpp4J3VqNfWAUOO0d1Us' };
const VOICES = { gateway: ELEVEN, elevenlabs: ELEVEN, azure: { you: 'de-DE-FlorianMultilingualNeural', them: 'de-DE-SeraphinaMultilingualNeural' } };
const xml = s => s.replace(/[<>&"']/g, c => `&#${c.charCodeAt(0)};`);
const token = req => E.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || E.VERCEL_OIDC_TOKEN;
const provider = req => (E.AZURE_SPEECH_KEY && E.AZURE_SPEECH_REGION ? 'azure' : E.ELEVENLABS_API_KEY ? 'elevenlabs' : token(req) ? 'gateway' : null);

async function synth(p, text, voice, req) {
  let r;
  if (p === 'gateway') r = await fetch('https://ai-gateway.vercel.sh/v4/ai/speech-model', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token(req)}`, 'ai-gateway-protocol-version': '0.0.1', 'ai-speech-model-specification-version': '4', 'ai-model-id': E.VOICE_MODEL || 'elevenlabs/eleven-flash-v2.5', 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice, outputFormat: 'mp3', language: 'de' })
  });
  else if (p === 'azure') r = await fetch(`https://${E.AZURE_SPEECH_REGION.trim()}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: { 'Ocp-Apim-Subscription-Key': E.AZURE_SPEECH_KEY.trim(), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'User-Agent': 'naechster-halt' },
    body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="de-DE"><voice name="${xml(voice)}">${xml(text)}</voice></speak>`
  });
  else r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': E.ELEVENLABS_API_KEY.trim(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: 'eleven_flash_v2_5', language_code: 'de' })
  });
  if (!r.ok) { const b = (await r.text()).slice(0, 400); console.error(p, r.status, b); throw Object.assign(Error(/customer_verification_required|credit/i.test(b) ? 'Vercel needs a card or credit for AI Gateway' : `${p} answered ${r.status}`), { detail: r.status }); }
  return Buffer.from(p === 'gateway' ? Buffer.from((await r.json()).audio, 'base64') : await r.arrayBuffer());
}

let extra = []; // times of recent lines that are not in the built-in bank
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const p = provider(req), q = req.query || {};
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only' });
  if (q.check) return res.status(200).json({ provider: p });
  if (!p) return res.status(501).json({ error: 'No voice is set up' });
  const text = String(q.t || '').trim(), who = q.v === 'them' ? 'them' : 'you';
  if (!text || text.length > 160) return res.status(400).json({ error: 'Text must be 1 to 160 characters' });
  if (!BANK.has(text)) { // own cards: only from this site, and only so many an hour
    if (req.headers['sec-fetch-site'] !== 'same-origin') return res.status(403).json({ error: 'Only lines from the bank' });
    const now = Date.now(); extra = extra.filter(t => now - t < 36e5);
    if (extra.length >= 80) return res.status(429).json({ error: 'Too many new lines this hour' });
    extra.push(now);
  }
  try {
    const audio = await synth(p, text, E[who === 'you' ? 'VOICE_YOU' : 'VOICE_THEM'] || VOICES[p][who], req);
    if (audio.length < 200) throw Error('Empty audio');
    res.setHeader('Content-Type', 'audio/mpeg');
    // Each line is made once, then served from Vercel's cache and the browser.
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    return res.status(200).send(audio);
  } catch (e) { console.error(e.message); return res.status(502).json({ error: e.detail ? e.message : 'Voice service unreachable' }); }
};
