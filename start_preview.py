"""Executa aquest script i obre l'adreça indicada per previsualitzar el web."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial

ROOT = Path(__file__).resolve().parent
server = ThreadingHTTPServer(('127.0.0.1', 18873), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
print('El balanç energètic de la Terra')
print('Obre http://127.0.0.1:18873 al navegador.')
print('Prem Ctrl+C per aturar la previsualització.')
try:
    server.serve_forever()
except KeyboardInterrupt:
    server.server_close()
