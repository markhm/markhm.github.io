#!/usr/bin/env python3
"""Shows all our sites together on your own computer, before you publish them: python3 preview.py

It expects the other repositories next to this one. Links to the real website lead to your own files instead, so you also see
changes in the shared folder.
"""
import http.server
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
WEBSITE = "https://markhm.github.io/"
PORT = 8000


class Preview(http.server.SimpleHTTPRequestHandler):

    def translate_path(self, path):
        site = path.split("/")[1]
        other = HERE.parent / site
        self.directory = str(HERE.parent if site and not (HERE / site).exists() and (other / "index.html").exists() else HERE)
        return super().translate_path(path)

    def do_GET(self):
        file = pathlib.Path(self.translate_path(self.path.split("?")[0]))
        if file.is_dir() and self.path.endswith("/"):
            file = file / "index.html"
        if file.suffix != ".html" or not file.is_file():
            return super().do_GET()
        page = file.read_text(encoding="utf-8").replace(f'"{WEBSITE}', '"/').encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        self.wfile.write(page)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    print(f"Open http://localhost:{PORT}/ and stop with Ctrl+C")
    http.server.ThreadingHTTPServer(("localhost", PORT), Preview).serve_forever()
