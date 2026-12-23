#!/usr/bin/env python3
"""Build a deterministic, reviewable Sovereign: Pusaka web patch manifest.

Usage:
  python3 tools/autopatch/build_manifest.py . --version 202612240001 --output autopatch/latest.json
The public site must serve the *same reviewed game files* at the configured base URL.
Generating this file does NOT deploy or activate an update.
"""
import argparse
import hashlib
import json
from pathlib import Path

EXTENSIONS = {'.html','.js','.css','.json','.png','.jpg','.jpeg','.webp','.woff2','.mp3','.wav','.glb','.bin','.wasm'}
SKIP_FOLDERS = {'.git','.github','android','desktop','legacy','tools','tests','docs','alat','node_modules','autopatch','app','.gradle'}
SKIP_FILES = {'version.json','README.md','README_FROM_APK.md','package.json','package-lock.json'}
HOST = 'https://astal90.github.io/sovereign-pusaka/'
MAX_FILES = 10000

def scan(root):
    out = []
    for path in sorted(root.rglob('*')):
        if not path.is_file(): continue
        rel = path.relative_to(root)
        if any(p.startswith('.') or p in SKIP_FOLDERS for p in rel.parts[:-1]): continue
        if rel.name in SKIP_FILES or rel.name.startswith('.'): continue
        if rel.suffix.lower() not in EXTENSIONS: continue
        name = rel.as_posix()
        if any(segment in ('.','..') for segment in rel.parts): raise ValueError('Unsafe path')
        size = path.stat().st_size
        h = hashlib.sha256()
        with path.open('rb') as f:
            for block in iter(lambda: f.read(1024*1024), b''): h.update(block)
        out.append({'p':name,'h':h.hexdigest(),'s':size})
        if len(out) > MAX_FILES: raise ValueError('Too many patch files')
    return out

def build(root, version, min_app):
    if version < 202612230000 or version >= 210001010000:
        raise ValueError('Version must be 12-digit YYYYMMDDHHMM number')
    files = scan(root)
    required = {'index.html','online.js','online-config.js','supabase.js'}
    if not required.issubset({p['p'] for p in files}):
        raise ValueError('Missing core game files')
    return {'schema':1,'v':version,'minAppVersionCode':min_app,'filesBase':HOST,
            'files':files}

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('root',type=Path)
    parser.add_argument('--version',type=int,required=True)
    parser.add_argument('--min-app',type=int,default=5)
    parser.add_argument('--output',type=Path,default=Path('autopatch/latest.json'))
    args=parser.parse_args()
    result=build(args.root.resolve(),args.version,args.min_app)
    out=args.output
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(result,separators=(',',':'),ensure_ascii=True)+'\n',encoding='utf-8')
    print(f'Autopatch manifest: {len(result["files"])} files, version {result["v"]}')
    print('IMPORTANT: publishing requires a complete, reviewed web asset deployment at',HOST)

if __name__=='__main__': main()
