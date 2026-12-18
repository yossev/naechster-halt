# Nächster Halt

Type German from memory, hear it spoken, get it again before you forget it.

## Deploy

1. In this folder run `npx vercel` and accept the defaults.
2. Run `npx vercel --prod`.

The voice is ElevenLabs through Vercel AI Gateway and uses your AI Gateway credit. To use your own account, see `.env.example`.

Run it locally with `npx vercel dev`.

## Where things are

- `bank.js`: every sentence and word, one per line. The format is explained at the top.
- `app.js`: typing, spaced repetition, panels.
- `api/tts.js`: the voice. The key never reaches the browser.

Progress is saved in the browser. Use Options > Copy backup to move it to another device.
