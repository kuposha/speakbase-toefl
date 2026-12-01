import importlib.util
import math
from pathlib import Path
import shutil
import struct
import tempfile
import unittest
import wave
p=Path(__file__).with_name('audit-audio33.py');spec=importlib.util.spec_from_file_location('audit',p);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
@unittest.skipUnless(shutil.which('ffmpeg'),'ffmpeg required')
class AudioTest(unittest.TestCase):
    def test_decode_and_flags(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);audio=root/'audio';audio.mkdir();file=audio/'tone.wav'
            for amplitude,expected in [(4000,'decoded'),(0,'needs-review'),(32767,'needs-review')]:
                with wave.open(str(file),'wb') as w:
                    w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000)
                    samples=[int(amplitude*math.sin(2*math.pi*400*i/16000)) if amplitude!=32767 else amplitude for i in range(16000)]
                    w.writeframes(struct.pack('<16000h',*samples))
                r=m.inspect_file(root,'audio/tone.wav',shutil.which('ffmpeg'));self.assertEqual(r['status'],expected);self.assertEqual(r['seconds'],1)
            file.write_bytes(b'RIFF-invalid');self.assertEqual(m.inspect_file(root,'audio/tone.wav',shutil.which('ffmpeg'))['status'],'invalid')
            self.assertEqual(m.inspect_file(root,'audio/missing.wav',shutil.which('ffmpeg'))['status'],'missing')
            with self.assertRaises(ValueError):m.inspect_file(root,'audio/../other.wav',shutil.which('ffmpeg'))
            link=audio/'link.wav'
            try:link.symlink_to(file)
            except OSError:return
            self.assertEqual(m.inspect_file(root,'audio/link.wav',shutil.which('ffmpeg'))['status'],'unsafe')
    def test_inventory(self):
        self.assertEqual(len(m.inventory(m.ROOT)),1064)
if __name__=='__main__':unittest.main()
