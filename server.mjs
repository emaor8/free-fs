import http from 'node:http';
import pg from 'pg';
import service from './service.mjs';

// Everything the app needs arrives through the service declaration: the
// Postgres binding here, the reserved port from service.port(). Nothing is
// read from process.env.
const { db } = service.load();

// A small, reconnect-friendly pool, sized for a scale-to-zero environment.
let pool;
function dbPool() {
  if (!pool) {
    pool = new pg.Pool({
      connectionString: db.url,
      max: 1,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 5000,
    });
  }
  return pool;
}

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;

  if (path === '/health/db') {
    try {
      await dbPool().query('SELECT 1');
      send(res, 200, { status: 'ok', database: 'up' });
    } catch (err) {
      send(res, 503, { status: 'degraded', database: 'down' });
    }
    return;
  }

  if (path === '/' || path === '/health') {
    send(res, 200, { status: 'ok', app: 'free-fs' });
    return;
  }

  send(res, 404, { error: 'not found' });
});

server.listen(service.port(), '0.0.0.0', () => {
  console.log(`free-fs listening on 0.0.0.0:${service.port()}`);
});
