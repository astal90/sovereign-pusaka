#!/usr/bin/env python3
"""Review or stage game web asset changes from a user-supplied Android APK.

Default mode is report-only and writes nothing.
Optional --apply edits the current checkout after approval; use a new review branch.
Never takes changes to Android native binary, Gradle files, Supabase credentials, or Windows shell from APK.
"""
import argparse
import hashlib
import json
import zipfile
from pathlib import Path

PREFIX='assets/www/'
PROTECT={'online-config.js','version.json','README.md','README_FROM_APK.md'}
ALLOWED={'.js','.css','.html','.json','.png','.jpg','.jpeg','.webp','.woff2','.wav','.mp3','.glb','.bin','.wasm'}
MAX_ENTRY=100*1024*1024
MAX_TOTAL=1024*1024*1024

def sha(b):return hashlib.sha256(b).hexdigest()

def inspect(apk,root,apply=False):
    changed=[];same=[];skipped=[];total=0;seen=set()
    with zipfile.ZipFile(apk) as z:
        candidates=sorted((i for i in z.infolist() if i.filename.startswith(PREFIX) and not i.is_dir()),key=lambda i:i.filename)
        for info in candidates:
            name=info.filename[len(PREFIX):]
            p=Path(name)
            if (not name or name.startswith('/') or '\\' in name or p.as_posix()!=name or
                any(s in ('','..','.') or s.startswith('.') for s in p.parts) or
                info.file_size>MAX_ENTRY or p.suffix.lower() not in ALLOWED):
                skipped.append({'file':name,'reason':'unsafe/unsupported'});continue
            if name in seen:raise ValueError('Duplicate APK path: '+name)
            seen.add(name)
            if name in PROTECT:
                skipped.append({'file':name,'reason':'protected configuration'});continue
            total+=info.file_size
            if total>MAX_TOTAL:raise ValueError('APK expanded assets too large')
            content=z.read(info)
            target=root/p
            if target.is_file() and sha(target.read_bytes())==sha(content):
                same.append(name);continue
            changed.append({'file':name,'bytes':len(content),'sha256':sha(content),'status':'modified' if target.exists() else 'added'})
            if apply:
                target.parent.mkdir(parents=True,exist_ok=True)
                target.write_bytes(content)
    return {'apk':str(apk),'same':len(same),'changed':changed,'protected_or_skipped':skipped,
            'applied':apply,'notice':'Never auto-merge; review code, asset ownership and multiplayer compatibility.'}

def main():
    p=argparse.ArgumentParser()
    p.add_argument('apk',type=Path)
    p.add_argument('game_root',type=Path)
    p.add_argument('--apply',action='store_true')
    p.add_argument('--output',type=Path)
    args=p.parse_args()
    result=inspect(args.apk,args.game_root,args.apply)
    text=json.dumps(result,indent=2)
    if args.output:args.output.write_text(text,encoding='utf-8')
    print(text[:20000])
if __name__=='__main__':main()
