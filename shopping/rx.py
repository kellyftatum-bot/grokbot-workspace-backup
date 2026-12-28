import http.server,urllib.parse
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        q=urllib.parse.urlparse(s.path).query
        d=urllib.parse.parse_qs(q).get('d',[''])[0]
        open('/workspace/shopping/raw.txt','a').write(d+'\n')
        s.send_response(200);s.send_header('Access-Control-Allow-Origin','*');s.end_headers();s.wfile.write(b'ok')
    def log_message(*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8765),H).serve_forever()
