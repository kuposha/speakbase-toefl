"""Synthetic Git fixture tests; no user repo or real audio touched."""
import importlib.util, pathlib, subprocess, tempfile, unittest
p=pathlib.Path(__file__).with_name('restore-original-audio.py')
spec=importlib.util.spec_from_file_location('restore',p);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class RestoreTest(unittest.TestCase):
 def test_restore_idempotent_and_preserve_different_file(self):
  with tempfile.TemporaryDirectory() as d:
   root=pathlib.Path(d);repo=root/'source';repo.mkdir();target=root/'candidate';target.mkdir()
   subprocess.run(['git','init','-q',str(repo)],check=True)
   paths={'exam-listening/1-1.mp3':b'original bytes 1','exam-speaking/1-1.wav':b'original bytes 2','0-0.mp3':b'original bytes 3'}
   for name,data in paths.items():
    path=repo/name;path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
   m.git(repo,'add','.');tree=m.git(repo,'write-tree').decode().strip()
   # Uncommitted local changes are not the source of the restoration.
   (repo/'0-0.mp3').write_bytes(b'uncommitted edit')
   new=target/'audio/exam-speaking-29/1-8.wav';new.parent.mkdir(parents=True);new.write_bytes(b'new recording')
   self.assertEqual(m.restore_tree(repo,target,tree,paths)['copied'],3)
   self.assertEqual(m.restore_tree(repo,target,tree,paths)['copied'],0)
   self.assertEqual((target/'audio/0-0.mp3').read_bytes(),paths['0-0.mp3'])
   self.assertEqual((repo/'0-0.mp3').read_bytes(),b'uncommitted edit')
   self.assertEqual(new.read_bytes(),b'new recording')
   (target/'audio/0-0.mp3').write_bytes(b'changed')
   with self.assertRaisesRegex(ValueError,'Refusing to overwrite'):
    m.restore_tree(repo,target,tree,paths)
   self.assertEqual((target/'audio/0-0.mp3').read_bytes(),b'changed')
 def test_incomplete_tree_rejected_before_writes(self):
  with tempfile.TemporaryDirectory() as d:
   root=pathlib.Path(d);repo=root/'source';repo.mkdir();target=root/'candidate';target.mkdir()
   subprocess.run(['git','init','-q',str(repo)],check=True);(repo/'0-0.mp3').write_bytes(b'a');m.git(repo,'add','.');tree=m.git(repo,'write-tree').decode().strip()
   with self.assertRaisesRegex(ValueError,'differs from expected'):
    m.restore_tree(repo,target,tree,{'0-0.mp3','0-1.mp3'})
   self.assertFalse((target/'audio').exists())
   with self.assertRaisesRegex(ValueError,'separate candidate'):
    m.restore_tree(repo,repo,tree,{'0-0.mp3'})
if __name__=='__main__':unittest.main()
