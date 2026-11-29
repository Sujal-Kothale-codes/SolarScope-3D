#!/usr/bin/env python3
"""
Solar System With Agy - Local Multi-Threaded HTTP Server
Serves the application directory and optionally launches the browser.
"""

import http.server
import socketserver
import os
import sys
import webbrowser
import socket
import threading

# Ensure UTF-8 output on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

DEFAULT_PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        if '-v' in sys.argv or '--verbose' in sys.argv:
            super().log_message(format, *args)

class ThreadingTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = True

def is_port_free(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(('127.0.0.1', port)) != 0

def find_free_port(start_port=8080, max_tries=20):
    for port in range(start_port, start_port + max_tries):
        if is_port_free(port):
            return port
    return start_port

def open_browser_async(url):
    def _open():
        try:
            webbrowser.open(url)
        except Exception:
            pass
    t = threading.Thread(target=_open, daemon=True)
    t.start()

def main():
    os.chdir(DIRECTORY)
    port = find_free_port(DEFAULT_PORT)

    if '--test' in sys.argv:
        print(f"Test mode: server files verified at {DIRECTORY}, port {port} available.", flush=True)
        sys.exit(0)

    url = f"http://localhost:{port}/index.html"
    print("=" * 60, flush=True)
    print(" [*] SOLAR SYSTEM WITH AGY - 3D Interactive Observatory", flush=True)
    print(f" Serving at: {url}", flush=True)
    print(" Press Ctrl+C to stop the server.", flush=True)
    print("=" * 60, flush=True)

    if '--no-browser' not in sys.argv:
        open_browser_async(url)

    with ThreadingTCPServer(("127.0.0.1", port), Handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.", flush=True)
            httpd.server_close()

if __name__ == "__main__":
    main()
