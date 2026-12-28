import re,html
def inl(s):
    s=html.escape(s,quote=False)
    s=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',lambda m:'<a href="%s">%s</a>'%(m.group(2).replace('"','%22'),m.group(1)),s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<em>\1</em>',s)
    return s
out=[];inlist=False
for l in open('body.md').read().splitlines():
    if l.startswith('- '):
        if not inlist: out.append('<ul>');inlist=True
        out.append('<li>'+inl(l[2:])+'</li>');continue
    if inlist: out.append('</ul>');inlist=False
    if not l.strip(): continue
    if l.startswith('## '): out.append('<h2>'+inl(l[3:])+'</h2>')
    else: out.append('<p>'+inl(l)+'</p>')
if inlist: out.append('</ul>')
open('body2.html','w').write('<meta charset="utf-8">'+'\n'.join(out))
