const mineflayer = require('mineflayer');

const RECONNECT_DELAY = 10000; // ms

const BOTS = [
  {
    host: 'toilacareal.aternos.me',
    port: 25565,
    username: 'BotAFK_ToiLaCareal',
    version: '1.20.1',
  },
  {
    host: 'toilacareal.aternos.me',
    port: 25565,
    username: 'anhtrai_promax',
    version: '1.21.1',
  },
  {
    host: 'toilacareal.aternos.me',
    port: 25565,
    username: 'BotAFK_ProMax',
    version: '1.21.1',
  },
];

function spawnBot(config) {
  const tag = `[${config.username}]`;
  console.log(`${tag} Đang kết nối tới ${config.host}:${config.port}...`);

  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
    auth: 'offline',
  });

  bot.on('login', () => {
    console.log(`${tag} ✅ Đã vào server!`);
  });

  bot.on('spawn', () => {
    console.log(`${tag} 🌍 Đã spawn vào thế giới.`);
    bot.chat(`Chào cả nhà! Mình là ${config.username}, AFK 24/7.`);
  });

  bot.on('message', (jsonMsg) => {
    const text = jsonMsg.toString().trim();
    if (text) console.log(`${tag} 💬 ${text}`);
  });

  bot.on('kicked', (reason) => {
    console.log(`${tag} 🚫 Bị kick: ${reason}`);
  });

  bot.on('error', (err) => {
    console.error(`${tag} ❌ Lỗi: ${err.message}`);
  });

  bot.on('end', (reason) => {
    console.log(`${tag} ⚠️  Mất kết nối (${reason}). Kết nối lại sau ${RECONNECT_DELAY / 1000}s...`);
    setTimeout(() => spawnBot(config), RECONNECT_DELAY);
  });
}

// ── HTTP keep-alive server (dùng cho UptimeRobot / ping) ──────
const http = require('http');
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Bot đang chạy!');
}).listen(PORT, () => {
  console.log(`[HTTP] ✅ Status server đang lắng nghe tại port ${PORT}`);
});

// Khởi động tất cả các bot
BOTS.forEach((config) => spawnBot(config));

process.on('uncaughtException', (err) => {
  console.error(`[GLOBAL] Lỗi không bắt được: ${err.message}`);
});
