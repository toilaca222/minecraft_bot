const mineflayer = require('mineflayer');
const http = require('http');

// 1. Tạo cổng mạng port 3000 để cài UptimeRobot
const PORT = process.env.PORT || 8000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.write('Bot AFK dang hoat dong!');
  res.end();
}).listen(PORT, () => {
  console.log(`[HTTP] Status server đang chạy tại port ${PORT}`);
});

// 2. Cấu hình 1 bot duy nhất
function createBot() {
  const bot = mineflayer.createBot({
    host: 'toilacareal.aternos.me',
    port: 25565,
    username: 'BotAFK_DuyNhat',
    version: '1.21',
    auth: 'offline',
  });

  bot.on('login', () => console.log('[BOT] Đã kết nối thành công!'));
  bot.on('spawn', () => bot.chat('Bot AFK đã vào server!'));
  bot.on('end', () => {
    console.log('[BOT] Mất kết nối. Tự vào lại sau 10 giây...');
    setTimeout(createBot, 10000);
  });
  bot.on('error', (err) => console.log(`[BOT] Lỗi: ${err.message}`));
}

createBot();
