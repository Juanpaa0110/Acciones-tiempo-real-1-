import http from 'node:http';
import { readFile } from 'node:fs/promises';

const KEY = process.env.FINNHUB_API_KEY;
const PORT = process.env.PORT || 3000;

if (!KEY || KEY.startsWith('pega_')) {
  console.error('Falta FINNHUB_API_KEY. Copia .env.example a .env y pega tu clave.');
  process.exit(1);
}

const json = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/quote') {
    const symbol = (url.searchParams.get('symbol') || 'AAPL').toUpperCase();
    if (!/^[A-Z.\-]{1,10}$/.test(symbol)) return json(res, 400, { error: 'Símbolo inválido' });
    try {
      const r = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${KEY}`);
      if (!r.ok) return json(res, r.status, { error: `El proveedor respondió ${r.status}` });
      return json(res, 200, { symbol, ...(await r.json()) });
    } catch {
      return json(res, 502, { error: 'No se pudo contactar al proveedor' });
    }
  }

  try {
    const html = await readFile(new URL('./index.html', import.meta.url));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } catch {
    res.writeHead(404).end('No encontrado');
  }
}).listen(PORT, () => console.log(`Listo: http://localhost:${PORT}`));
