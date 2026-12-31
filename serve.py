"""Serves Nedra Mini Edu at http://localhost:8090 and passes /llm to the model on this computer.

The model runs in llama.cpp's llama-server (default http://127.0.0.1:8081).
Without it, maths, English practice and the written answers still work.
"""
import functools, os, urllib.error, urllib.request, webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
MODEL = os.environ.get("NEDRA_MODEL_URL", "http://127.0.0.1:8081")
PORT = int(os.environ.get("PORT", "8090"))
ALLOWED = {"/health", "/v1/chat/completions"}
LOCAL = urllib.request.build_opener(urllib.request.ProxyHandler({}))


class Handler(SimpleHTTPRequestHandler):
    def _model(self, body=None):
        path = self.path[len("/llm"):]
        if path not in ALLOWED:
            return self.send_error(404)
        req = urllib.request.Request(MODEL + path, data=body, headers={"Content-Type": "application/json"})
        try:
            with LOCAL.open(req, timeout=180) as r:
                code, data = r.status, r.read()
        except urllib.error.HTTPError as e:
            code, data = e.code, b"{}"
        except OSError:
            code, data = 503, b"{}"
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path.startswith("/llm/"):
            return self._model()
        super().do_GET()

    def do_POST(self):
        size = int(self.headers.get("Content-Length") or 0)
        if not self.path.startswith("/llm/") or size > 20000:
            return self.send_error(404)
        self._model(self.rfile.read(size))


Handler.extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

if __name__ == "__main__":
    print(f"Nedra Mini Edu: http://localhost:{PORT}  (press Ctrl+C to stop)")
    server = ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Handler, directory=ROOT))
    if not os.environ.get("NO_BROWSER"):
        webbrowser.open(f"http://localhost:{PORT}")
    server.serve_forever()
