import importlib.util
import tempfile
import unittest
import zipfile
from pathlib import Path

SRC=Path(__file__).resolve().parents[1]/'tools'/'autopatch'/'import_android_apk.py'
spec=importlib.util.spec_from_file_location('apk_import',SRC)
mod=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

class AndroidApkImportTest(unittest.TestCase):
    def test_dry_run_and_protected_files(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            apk=root/'new.apk'
            (root/'index.html').write_bytes(b'old')
            with zipfile.ZipFile(apk,'w') as f:
                f.writestr('assets/www/index.html',b'new')
                f.writestr('assets/www/online-config.js',b'secrets')
                f.writestr('assets/www/../bad.js',b'bad')
            report=mod.inspect(apk,root,apply=False)
            self.assertEqual(1,len(report['changed']))
            self.assertEqual(b'old',(root/'index.html').read_bytes())
            self.assertEqual(2,len(report['protected_or_skipped']))
            mod.inspect(apk,root,apply=True)
            self.assertEqual(b'new',(root/'index.html').read_bytes())
            self.assertFalse((root/'online-config.js').exists())
    def test_duplicate_paths_rejected(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            apk=root/'dup.apk'
            with zipfile.ZipFile(apk,'w') as f:
                f.writestr('assets/www/index.html',b'first')
                f.writestr('assets/www/index.html',b'second')
            with self.assertRaises(ValueError):mod.inspect(apk,root)
if __name__=='__main__':unittest.main()
