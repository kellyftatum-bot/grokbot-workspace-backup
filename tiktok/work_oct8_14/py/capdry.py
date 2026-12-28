import sys, importlib.util, json
sys.path.insert(0,'/workspace/tiktok/work_oct8_14/py')
import engine as E
E.VID='/tmp/capdry'
for name in sys.argv[1:]:
    sp=importlib.util.spec_from_file_location('spec',f'{E.W}/specs/{name}.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    import io, contextlib
    b=E.Build(m.SPEC); b.dir='/tmp/capdry'
    with contextlib.redirect_stdout(io.StringIO()): b.plan()
    b.captions(); print(name, b.nchunks, b.ass)
