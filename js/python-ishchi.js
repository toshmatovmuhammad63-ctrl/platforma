/* Python alohida oqimda ishlaydi (Pyodide). Sahifa qotmaydi, uzoq ishlagan dasturni to‘xtatish mumkin. */
var MANZIL = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
var ASBOB = [
'import sys, builtins, random, traceback, js',
'class _Kirish(BaseException): pass',
'class _Kop(BaseException): pass',
'class _Chiq:',
'    encoding = "utf-8"',
'    def __init__(s): s.q = []; s.n = 0; s.j = 0',
'    def write(s, t):',
'        t = str(t); s.q.append(t); s.n += len(t); s.j += len(t)',
'        if s.n > 100000: raise _Kop()',
'        if s.j > 2000: s.flush()',
'        return len(t)',
'    def flush(s):',
'        if s.q: js.chiqar("".join(s.q)); s.q = []; s.j = 0',
'    def isatty(s): return False',
'def _ishla(kod, kir, urug, jim):',
'    kir = list(kir); out = _Chiq(); eski = (sys.stdout, sys.stderr, builtins.input)',
'    def _input(savol=""):',
'        if not jim: out.write(savol)',
'        if not kir:',
'            out.flush(); js.kirishKerak(); raise _Kirish()',
'        q = kir.pop(0)',
'        if not jim: out.write(q + "\\n")',
'        return q',
'    sys.stdout = sys.stderr = out; builtins.input = _input; random.seed(urug)',
'    r = ["tamom", "", "", 0]',
'    try:',
'        exec(compile(kod, "dastur.py", "exec"), {"__name__": "__main__", "__builtins__": builtins})',
'    except _Kirish: r[0] = "kirish"',
'    except _Kop: r[0] = "kop"',
'    except SystemExit: pass',
'    except BaseException as x:',
'        q = x.lineno or 0 if isinstance(x, SyntaxError) else 0',
'        for f in traceback.extract_tb(x.__traceback__):',
'            if f.filename == "dastur.py": q = f.lineno',
'        r = ["xato", type(x).__name__, str(x.msg if isinstance(x, SyntaxError) else x), q]',
'    finally:',
'        try: out.flush()',
'        except BaseException: pass',
'        sys.stdout, sys.stderr, builtins.input = eski',
'    return r'
].join('\n');
var id = 0, soraldi = -1, py = null;
self.chiqar = function (t) { postMessage({ tur: 'chiq', id: id, matn: t }); };
self.kirishKerak = function () { if (soraldi === id) return; soraldi = id; postMessage({ tur: 'kerak', id: id }); };
try {
  importScripts(MANZIL + 'pyodide.js');
  loadPyodide({ indexURL: MANZIL }).then(function (p) { py = p; p.runPython(ASBOB); postMessage({ tur: 'tayyor' }); }).catch(function (e) { postMessage({ tur: 'yuklanmadi', matn: String(e) }); });
} catch (e) { postMessage({ tur: 'yuklanmadi', matn: String(e) }); }
self.onmessage = function (e) {
  var d = e.data, r, f = py.globals.get('_ishla'), k = py.toPy(d.kir); id = d.id;
  try { r = f(d.kod, k, d.urug, d.jim); var j = r.toJs(); r.destroy(); postMessage({ tur: 'natija', id: d.id, holat: j[0], xato: j[1], matn: j[2], qator: j[3] }); }
  catch (x) { postMessage({ tur: 'natija', id: d.id, holat: 'xato', xato: 'Xotira', matn: String(x).slice(0, 200), qator: 0 }); }
  finally { f.destroy(); k.destroy(); }
};
