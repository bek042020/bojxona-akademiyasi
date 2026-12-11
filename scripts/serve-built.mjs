import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createReadStream, existsSync } from 'node:fs';
import { stat, realpath } from 'node:fs/promises';
import { spawn } from 'node:child_process';

// Tayyor build uchun tashqi paketsiz, faqat shu kompyuterda ishlaydigan server.
const hostname = '127.0.0.1';
const port = 4173;
const origin = `http://${hostname}:${port}`;
const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url));
const indexPath = path.join(distDirectory, 'index.html');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

if (!existsSync(indexPath)) {
  console.error('dist/index.html topilmadi. Arxivni to‘liq chiqaring yoki npm ci va npm run build buyruqlarini bajaring.');
  process.exit(1);
}

const distRealPath = await realpath(distDirectory);
function isInsideDist(candidate) {
  const relative = path.relative(distRealPath, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

function textResponse(response, statusCode, message, headOnly = false) {
  const body = Buffer.from(message, 'utf8');
  response.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(headOnly ? undefined : body);
}

const server = http.createServer(async (request, response) => {
  const headOnly = request.method === 'HEAD';
  if (request.method !== 'GET' && !headOnly) {
    response.setHeader('Allow', 'GET, HEAD');
    textResponse(response, 405, 'Faqat GET va HEAD so‘rovlari qo‘llanadi.');
    return;
  }

  try {
    // Query parametrlar fayl yo‘liga kiritilmaydi. Kodlangan yo‘l qat’iy tekshiriladi.
    const rawPath = (request.url || '/').split('?')[0];
    let decodedPath;
    try { decodedPath = decodeURIComponent(rawPath); }
    catch { textResponse(response, 400, 'Manzil noto‘g‘ri kodlangan.', headOnly); return; }
    if (!decodedPath.startsWith('/') || decodedPath.includes('\0') || decodedPath.includes('\\')) {
      textResponse(response, 400, 'Noto‘g‘ri manzil.', headOnly);
      return;
    }
    let filePath = path.resolve(distRealPath, `.${decodedPath}`);
    if (!isInsideDist(filePath)) {
      textResponse(response, 403, 'Bu yo‘lga kirish mumkin emas.', headOnly);
      return;
    }

    let fileStat;
    try { fileStat = await stat(filePath); }
    catch (error) {
      if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    }
    if (fileStat?.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      try { fileStat = await stat(filePath); }
      catch (error) {
        if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
        fileStat = undefined;
      }
    }
    // SPA yo‘llariga fallback; yo‘qolgan JS/CSS/rasm uchun HTML qaytarilmaydi.
    if (!fileStat?.isFile()) {
      if (path.extname(decodedPath)) {
        textResponse(response, 404, 'Fayl topilmadi.', headOnly);
        return;
      }
      filePath = indexPath;
      fileStat = await stat(filePath);
    }

    const actualPath = await realpath(filePath);
    if (!isInsideDist(actualPath)) {
      textResponse(response, 403, 'Bu faylga kirish mumkin emas.', headOnly);
      return;
    }
    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(actualPath).toLowerCase()] || 'application/octet-stream',
      'Content-Length': fileStat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (headOnly) response.end();
    else {
      const stream = createReadStream(actualPath);
      stream.on('error', () => response.destroy());
      stream.pipe(response);
    }
  } catch (error) {
    console.error('Faylni o‘qishda xato:', error.message);
    if (!response.headersSent) textResponse(response, 500, 'Faylni o‘qib bo‘lmadi.', headOnly);
    else response.destroy();
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`4173-port band. Oldingi server oynasida Ctrl+C bosing yoki ${origin} manzilini tekshiring.`);
  } else {
    console.error('Server ishga tushmadi:', error.message);
  }
  process.exitCode = 1;
});

server.listen(port, hostname, () => {
  console.log(`Bojxona Akademiyasi tayyor: ${origin}`);
  console.log('Terminalni ochiq qoldiring. To‘xtatish: Ctrl+C.');
  if (process.argv.includes('--open')) {
    const command = process.platform === 'win32' ? 'cmd.exe' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    const args = process.platform === 'win32' ? ['/d', '/c', 'start', '', origin] : [origin];
    const browser = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: true });
    browser.on('error', () => console.log(`Brauzer avtomatik ochilmadi. Qo‘lda oching: ${origin}`));
    browser.unref();
  }
});

function shutdown() {
  server.close(() => process.exit(0));
  server.closeAllConnections();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
