"""Generate versioned Speaking29 interviews using an already installed, offline Piper voice.
No network calls, no replacement of historical WAVs, no silent fallback to an unrelated recording.
Run from the project root: python scripts/generate-speaking29-audio.py --model PATH_TO_ENGLISH_ONNX
"""
import argparse
import hashlib
import json
from pathlib import Path
import tempfile
import wave

ROOT = Path(__file__).resolve().parents[1]

def sha(data):
    return hashlib.sha256(data).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model', required=True, type=Path, help='Local English Piper .onnx model; adjacent .onnx.json required')
    args = parser.parse_args()
    model = args.model.resolve()
    config = Path(str(model) + '.json')
    if not model.is_file() or not config.is_file():
        parser.error('Local ONNX model and its .onnx.json config are required. No models are downloaded automatically.')
    voice_config = json.loads(config.read_text(encoding='utf-8'))
    lang = voice_config.get('language', {}).get('code', '')
    if not str(lang).lower().startswith('en'):
        parser.error('An English voice model with explicit English language metadata is required.')
    manifest = json.loads((ROOT / 'speaking29-audio-manifest.json').read_text(encoding='utf-8'))
    if manifest.get('bankVersion') != '20261128-speaking29' or len(manifest.get('items', [])) != 96:
        raise ValueError('Unexpected Speaking manifest version or count')
    seen = set()
    for row in manifest['items']:
        form, pos = row['form'], row['position']
        expected = f'audio/exam-speaking-29/{form}-{pos+1}.wav'
        if not (type(form) is int and 1 <= form <= 24 and type(pos) is int and 7 <= pos <= 10 and row['audio'] == expected and expected not in seen and sha(row['source'].encode('utf-8')) == row['sourceSha256']):
            raise ValueError(f'Invalid manifest row: {form}/{pos}')
        seen.add(expected)
    try:
        from piper import PiperVoice
    except ImportError as exc:
        raise SystemExit('Piper is not installed in this Python environment. Install it separately, or run with the existing local Piper environment.') from exc
    voice = PiperVoice.load(model, config_path=config)
    output = ROOT / 'audio' / 'exam-speaking-29'
    output.mkdir(parents=True, exist_ok=True)
    # Generate every file in a temporary directory, publish only after all 96 succeed.
    log = {'bankVersion':manifest['bankVersion'], 'engine':'Piper local TTS', 'model':model.name,
           'modelSha256':sha(model.read_bytes()), 'configSha256':sha(config.read_bytes()),
           'humanListeningReview':'pending', 'items':[]}
    with tempfile.TemporaryDirectory(prefix='speaking29-', dir=output) as temp:
        stage = Path(temp)
        for row in manifest['items']:
            wav = stage / Path(row['audio']).name
            with wave.open(str(wav), 'wb') as file:
                voice.synthesize_wav(row['source'], file)
            with wave.open(str(wav), 'rb') as file:
                rate = file.getframerate()
                duration = file.getnframes() / rate if rate else 0
                if not 0.6 <= duration <= 45 or file.getnchannels() != 1 or file.getsampwidth() != 2 or rate < 16000:
                    raise ValueError(f'Unexpected audio format or duration: {wav.name}')
            log['items'].append({'audio':row['audio'], 'sourceSha256':row['sourceSha256'],
                                 'audioSha256':sha(wav.read_bytes()), 'seconds':round(duration,3)})
            print(f"{len(log['items'])}/96 {wav.name}: {duration:.1f} s", flush=True)
        # Invalidate old log before replacing files so partial interruption cannot pass preflight.
        (output / 'generation-log.json').unlink(missing_ok=True)
        for wav in stage.glob('*.wav'):
            wav.replace(output / wav.name)
        (stage / 'generation-log.json').write_text(json.dumps(log,indent=2)+'\n',encoding='utf-8')
        (stage / 'generation-log.json').replace(output / 'generation-log.json')
    print('96 files generated. Listen to every file before release; generation is not human acceptance.')

if __name__ == '__main__':
    main()
