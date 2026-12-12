#!/usr/bin/env python3
"""Local-only helper: serves the project folder and saves the lineup JPG
that tools/lineup.html posts back. Not part of the website."""
import http.server, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'Secret Santa lineup.jpg')


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def do_POST(self):
        if self.path != '/save-lineup':
            self.send_error(404)
            return
        n = int(self.headers.get('Content-Length', 0))
        data = self.rfile.read(n)
        if not data.startswith(b'\xff\xd8'):
            self.send_error(400, 'not a jpeg')
            return
        with open(OUT, 'wb') as f:
            f.write(data)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f'saved {len(data)} bytes'.encode())


port = int(sys.argv[1]) if len(sys.argv) > 1 else 5180
http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
