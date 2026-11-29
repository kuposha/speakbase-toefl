"""Exercise the local WAV pipeline with synthetic PCM; never call a voice model."""
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import shutil
import struct
import sys
import tempfile
import types
import unittest
from unittest.mock import patch

ROOT=Path(__file__).resolve().parents[1]
SPEC=importlib.util.spec_from_file_location('speaking_audio_generator',ROOT/'scripts'/'generate-speaking29-audio.py')
GEN=importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(GEN)

class AudioPipeline29(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root=Path(temp.name)
        shutil.copy(ROOT/'speaking29-audio-manifest.json',self.root/'speaking29-audio-manifest.json')
        self.model=self.root/'test-only.onnx';self.model.write_bytes(b'fake fixture model')
        Path(str(self.model)+'.json').write_text(json.dumps({'language':{'code':'en_US'}}))
        self.old=self.root/'audio'/'exam-speaking'/'1-8.wav';self.old.parent.mkdir(parents=True);self.old.write_bytes(b'historical file fixture')
        self.called=[]
        self.fail_synthesis=False
        outer=self
        class FakeVoice:
            @staticmethod
            def load(model,config_path):
                assert Path(model)==outer.model
                assert Path(config_path)==Path(str(outer.model)+'.json')
                return FakeVoice()
            def synthesize_wav(self,source,file):
                outer.called.append(source)
                file.setnchannels(1);file.setsampwidth(2);file.setframerate(16000)
                if outer.fail_synthesis and len(outer.called)==3:
                    raise RuntimeError('synthetic failure')
                file.writeframes(struct.pack('<h',123)*16000)
        self.fake=types.SimpleNamespace(PiperVoice=FakeVoice)

    def generate(self):
        with patch.object(GEN,'ROOT',self.root),patch.dict(sys.modules,{'piper':self.fake}),patch.object(sys,'argv',['generate','--model',str(self.model)]),contextlib.redirect_stdout(io.StringIO()):
            GEN.main()

    def test_generate_exact_versioned_files_and_provenance(self):
        self.generate()
        manifest=json.loads((self.root/'speaking29-audio-manifest.json').read_text())
        self.assertEqual(self.called,[row['source'] for row in manifest['items']])
        output=self.root/'audio'/'exam-speaking-29'
        self.assertEqual(len(list(output.glob('*.wav'))),96)
        log=json.loads((output/'generation-log.json').read_text())
        self.assertEqual(log['humanListeningReview'],'pending')
        self.assertEqual(len(log['items']),96)
        for row in log['items']:
            self.assertEqual(GEN.sha((self.root/row['audio']).read_bytes()),row['audioSha256'])
            self.assertEqual(row['seconds'],1)
        self.assertEqual(self.old.read_bytes(),b'historical file fixture')

    def test_partial_generation_does_not_replace_previous_files(self):
        self.generate()
        output=self.root/'audio'/'exam-speaking-29';before={p.name:p.read_bytes() for p in output.iterdir()}
        self.called=[];self.fail_synthesis=True
        with self.assertRaises(RuntimeError):self.generate()
        self.assertEqual(before,{p.name:p.read_bytes() for p in output.iterdir()})

if __name__=='__main__':unittest.main()
