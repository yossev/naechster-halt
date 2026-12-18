# Nächster Halt

Type German from memory, hear it spoken, get it again before you forget it.

## Deploy

Push to `main`. Vercel publishes it as a static site, with no keys and no server.

## Where things are

- `bank.js`: every sentence and word, one per line. The format is explained at the top.
- `app.js`: typing, spaced repetition, panels.
- `audio/`: one recording per line. `tools/voice.py` makes the missing ones.

## Voice

Recorded with [Supertonic 3](https://github.com/supertone-inc/supertonic) through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). Free and offline.
After changing `bank.js`: `pip install sherpa-onnx numpy`, install ffmpeg, then `python tools/voice.py`.

Progress is saved in the browser. Use Options > Copy backup to move it to another device.
