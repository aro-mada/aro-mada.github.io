#!/usr/bin/env python3
"""ARO - fanitsiana version automatique.  Fampiasana: python3 bump_version.py
Fitsipika: a.b.c.d  -> d mitombo (0..9) ... jereo ambany
  Ny c no miova voalohany (1.1.2.0 -> 1.1.3.0 ... 1.1.9.0), rehefa 9 dia mivadika
  ho 1.1.0.1 (c=0, d+1) ... 1.1.9.9 -> 1.2.0.0 ... 1.9.9.9 -> 2.0.0.0"""
import re,sys,pathlib
def nxt(v):
    a,b,c,d=map(int,v.split('.'))
    if c<9: return f"{a}.{b}.{c+1}.{d}"
    c=0
    if d<9: return f"{a}.{b}.{c}.{d+1}"
    d=0
    if b<9: return f"{a}.{b+1}.{c}.{d}"
    return f"{a+1}.0.0.0"
if __name__=="__main__":
    r=pathlib.Path(__file__).parent
    old=(r/"version.txt").read_text().strip(); new=sys.argv[1] if len(sys.argv)>1 else nxt(old)
    sub=[("index.html",r'ARO_VERSION="[\d.]+"',f'ARO_VERSION="{new}"'),
         ("sw.js",r'V="aro-[\d.]+"',f'V="aro-{new}"'),
         ("manifest.webmanifest",r'"version": "[\d.]+"',f'"version": "{new}"')]
    for f,pat,rep in sub:
        p=r/f; t=p.read_text(encoding="utf-8"); t2=re.sub(pat,rep,t); p.write_text(t2,encoding="utf-8")
    (r/"version.txt").write_text(new+"\n"); print(old,"->",new)
