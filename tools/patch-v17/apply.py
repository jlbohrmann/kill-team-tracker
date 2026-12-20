#!/usr/bin/env python3
"""v17 patch: python3 tools/patch-v17/apply.py <in artifact.html> <out artifact.html>
Base: versions/v16/artifact.html (artifact 1797717744-f35c)."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
import main as M, ex as X

src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
EXS = s.index('/* ================= EXAMPLE GAME')
main, exs = s[:EXS], s[EXS:]
bad = []

def mk(ref):
    def R(old, new, n):
        c = ref[0].count(old)
        if c != n:
            bad.append((n, c, old[:90]))
            return
        ref[0] = ref[0].replace(old, new)
    return R

mref = [main]; M.main_patches(mk(mref)); M.test_hook(mk(mref)); main = mref[0]
xref = [exs]
R = mk(xref)
# the example needs its own copies of doorFix / dSort (it runs in its own strict closure)
R("const fmt=v=>EN?fin(v):fin(v).replace('.',',');\n",
  "const fmt=v=>EN?fin(v):fin(v).replace('.',',');\n" + M.DOORFIX + M.DSORT, 1)
X.ex_patches(R); exs = xref[0]

CSS = """
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
.ctds{margin:6px 0}.ctd{border:1px solid var(--line,#3d4239);border-radius:8px;padding:3px 10px;margin:4px 0;background:rgba(255,255,255,.03)}
.ctd summary{cursor:pointer;font-weight:700;min-height:28px;display:flex;align-items:center;gap:6px}.ctd summary::marker{color:#e9d77a}.ctd p{margin:2px 0 6px;font-size:14px;line-height:1.4}
.chip.ordE{border-color:#e0712c;color:#ffb27c;background:rgba(224,113,44,.14)}.chip.ordC{border-color:#2f86b8;color:#8fd0f5;background:rgba(47,134,184,.16)}
.kw.kwE{color:#ffb27c;text-decoration-color:#e0712c}.kw.kwC{color:#8fd0f5;text-decoration-color:#2f86b8}
.mksr select{min-height:36px}
"""
i = main.index('</style>')
main = main[:i] + CSS + main[i:]
if bad:
    for b in bad: print('MISMATCH want', b[0], 'got', b[1], repr(b[2]))
    sys.exit(1)
open(dst, 'w', encoding='utf-8').write(main + exs)
print('ok', len(main + exs))
