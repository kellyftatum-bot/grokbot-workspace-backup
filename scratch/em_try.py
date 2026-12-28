import sys, os, tempfile, importlib.util, openpyxl
SC = sys.argv[1:]; sys.argv = sys.argv[:1]
for sc in SC:
    os.environ["EM_SCALE"] = sc
    spec = importlib.util.spec_from_file_location("mp", "/workspace/inventory/make_print.py"); mp = importlib.util.module_from_spec(spec); spec.loader.exec_module(mp)
    d = tempfile.mkdtemp(); c = os.path.join(d, "c.xlsx"); mp.make_copy(c)
    wb = openpyxl.load_workbook(c); [wb.remove(wb[n]) for n in ("Bucket Master", "At-A-Glance")]; wb.save(c)
    print(sc, "->", len(mp.pages_by_tab(mp.render(c, None, d))), "EM pages", flush=True)
