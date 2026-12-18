"""Records every line of bank.js that has no file in audio/ yet, then rewrites audio/list.js.
Needs: pip install sherpa-onnx numpy, and ffmpeg. Downloads the voice model (about 130 MB) once."""
import re, subprocess, tarfile, urllib.request
from pathlib import Path
import numpy as np, sherpa_onnx as s

ROOT = Path(__file__).resolve().parent.parent
OUT, CACHE = ROOT / 'audio', Path.home() / '.cache' / 'naechster-halt'
NAME = 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
URL = f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{NAME}.tar.bz2'
VOICE = {'you': 5, 'them': 1}  # 0 to 4 are women, 5 to 9 are men

def name(text, who):  # must match hash() in app.js
    a, b = 5381, 52711
    for c in map(ord, text): a, b = ((a * 33) ^ c) & 0xffffffff, ((b * 31) ^ c) & 0xffffffff
    def r(x):
        out = ''
        while x: out, x = '0123456789abcdefghijklmnopqrstuvwxyz'[x % 36] + out, x // 36
        return out or '0'
    return f'{who}-{r(a)}{r(b)}'

def lines():
    src, seen = (ROOT / 'bank.js').read_text('utf8'), {}
    sentences, words = src.split('window.SENTENCES')[1].split('window.WORDS')
    for part, sep in ((sentences, ' | '), (words, '|')):
        for block in re.findall(r'`(.*?)`', part, re.S):
            for l in block.strip().split('\n'):
                p = l.split(sep); seen[p[1].replace('*', '').strip(), 'you'] = 1
                if sep == ' | ' and len(p) > 5: seen[p[5].strip(), 'them'] = 1
    return list(seen)

def model():
    d = CACHE / NAME
    if not d.exists():
        CACHE.mkdir(parents=True, exist_ok=True); tar = CACHE / 'model.tar.bz2'
        urllib.request.urlretrieve(URL, tar)
        with tarfile.open(tar) as t: t.extractall(CACHE, filter='data')
        tar.unlink()
    f = lambda x: str(d / x); c = s.OfflineTtsModelConfig(); c.num_threads = 4
    c.supertonic = s.OfflineTtsSupertonicModelConfig(f('duration_predictor.int8.onnx'), f('text_encoder.int8.onnx'), f('vector_estimator.int8.onnx'), f('vocoder.int8.onnx'), f('tts.json'), f('unicode_indexer.bin'), f('voice.bin'))
    return s.OfflineTts(s.OfflineTtsConfig(model=c))

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    todo = [(t, w) for t, w in lines() if not (OUT / f'{name(t, w)}.mp3').exists()]
    tts = model() if todo else None
    for text, who in todo:
        g = s.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = VOICE[who], .92, 16, {'lang': 'de'}
        r = tts.generate(text, g); a = np.array(r.samples, np.float32)
        loud = np.where(np.abs(a) > .01)[0]; a = a[max(0, loud[0] - r.sample_rate // 25):loud[-1] + r.sample_rate // 8]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(r.sample_rate), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-18:TP=-1.5', '-ar', '44100', '-b:a', '64k', str(OUT / f'{name(text, who)}.mp3')], input=a.tobytes(), check=True)
        print(who, text)
    have = sorted(p.stem for p in OUT.glob('*.mp3'))
    (OUT / 'list.js').write_text('window.AUDIO=' + repr(have).replace("'", '"') + ';\n')
    print(len(have), 'recordings,', len(todo), 'new')
