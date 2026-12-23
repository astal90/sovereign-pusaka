import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('builder',ROOT/'tools'/'autopatch'/'build_manifest.py')
builder=importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

class ManifestTest(unittest.TestCase):
    def test_manifest_deterministic_and_excludes_build_private_files(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            for name in ('index.html','online.js','online-config.js','supabase.js','map/x.webp'):
                dest=root/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(name)
            for name in ('android/private.js','legacy/old.png','.github/secret.js','README.md'):
                dest=root/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text('not public')
            a=builder.build(root,202612240001,5)
            self.assertEqual(5,len(a['files']))
            self.assertEqual(a,builder.build(root,202612240001,5))
            self.assertEqual('https://astal90.github.io/sovereign-pusaka/',a['filesBase'])
            self.assertTrue(all(len(f['h'])==64 and f['s']>0 for f in a['files']))
    def test_required_core_files(self):
        with tempfile.TemporaryDirectory() as t:
            (Path(t)/'index.html').write_text('x')
            with self.assertRaises(ValueError):builder.build(Path(t),202612240001,5)
    def test_invalid_version(self):
        with tempfile.TemporaryDirectory() as t:
            with self.assertRaises(ValueError):builder.build(Path(t),1,5)

if __name__=='__main__':unittest.main()
