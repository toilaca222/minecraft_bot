const mineflayer = require('mineflayer');
const http = require('http');

// HTTP server để Koyeb health check
const PORT = process.env.PORT || 8000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Bot AFK dang hoat dong!');
}).listen(PORT, () => {
  console.log(`[HTTP] Status server chay tai port ${PORT}`);
});

const RECONNECT_DELAY = 10_000;

function createBot() {
  console.log('[BOT] Dang ket noi...');

  const bot = mineflayer.createBot({
    host: process.env.MC_HOST || 'toilacareal.aternos.me',
    port: Number(process.env.MC_PORT) || 25565,
    username: process.env.MC_USERNAME || 'BotAFK_DuyNhat',
    version: process.env.MC_VERSION || '1.21',
    auth: 'offline',
  });

  let afkInterval = null;

  bot.on('login', () => console.log(`[BOT] Da ket noi thanh cong: ${bot.username}`));

  bot.on('spawn', () => {
    bot.chat('Bot AFK da vao server!');

    // Nhảy mỗi 30 giây để Aternos không tắt server
    afkInterval = setInterval(() => {
      try {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 500);
        console.log('[BOT] Jumping de giu server song...');
      } catch (e) {
        // ignore
      }
    }, 30000);
  });

  bot.on('kicked', (r) => console.log(`[BOT] Bi kick: ${r}`));
  bot.on('error',  (e) => console.log(`[BOT] Loi: ${e.message}`));
  bot.on('end',    (r) => {
    if (afkInterval) clearInterval(afkInterval);
    console.log(`[BOT] Mat ket noi (${r}). Thu lai sau ${RECONNECT_DELAY / 1000}s...`);
    setTimeout(createBot, RECONNECT_DELAY);
  });
}

createBot();
