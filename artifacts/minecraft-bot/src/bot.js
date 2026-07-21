const mineflayer = require('mineflayer');

const CONFIG = {
  host: 'toilacareal.aternos.me',
  port: 25565,
  username: 'BotAFK_ToiLaCareal',
  version: '1.20.1',
  reconnectDelay: 10000, // ms before reconnecting after disconnect
};

let reconnectTimer = null;

function createBot() {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }

  console.log(`[BOT] Đang kết nối tới ${CONFIG.host}:${CONFIG.port} với tên ${CONFIG.username}...`);

  const bot = mineflayer.createBot({
    host: CONFIG.host,
    port: CONFIG.port,
    username: CONFIG.username,
    version: CONFIG.version,
    auth: 'offline',
  });

  // ── Đăng nhập thành công ──────────────────────────────────────
  bot.on('login', () => {
    console.log(`[BOT] ✅ Đã đăng nhập thành công với tên: ${bot.username}`);
  });

  // ── Xuất hiện trong thế giới ──────────────────────────────────
  bot.on('spawn', () => {
    console.log('[BOT] 🌍 Bot đã spawn vào thế giới.');
    bot.chat('Chào cả nhà! Mình là Bot AFK 24/7 của ToiLaCareal.');
  });

  // ── Nhận tin nhắn (log ra console) ───────────────────────────
  bot.on('message', (jsonMsg) => {
    const text = jsonMsg.toString().trim();
    if (text) console.log(`[CHAT] ${text}`);
  });

  // ── Mất kết nối ───────────────────────────────────────────────
  bot.on('end', (reason) => {
    console.log(`[BOT] ⚠️  Mất kết nối do: ${reason}`);
    console.log(`[BOT] 🔄 Tự động kết nối lại sau ${CONFIG.reconnectDelay / 1000} giây...`);
    reconnectTimer = setTimeout(createBot, CONFIG.reconnectDelay);
  });

  // ── Lỗi ───────────────────────────────────────────────────────
  bot.on('error', (err) => {
    console.error(`[BOT] ❌ Lỗi: ${err.message}`);
    // 'end' event sẽ được bắn sau error nên không cần reconnect ở đây
  });

  // ── Kicked khỏi server ────────────────────────────────────────
  bot.on('kicked', (reason) => {
    console.log(`[BOT] 🚫 Bị kick: ${reason}`);
  });

  return bot;
}

// Bắt đầu
createBot();

// Giữ tiến trình sống ngay cả khi không có event
process.on('uncaughtException', (err) => {
  console.error(`[BOT] Lỗi không bắt được: ${err.message}`);
  if (!reconnectTimer) {
    console.log(`[BOT] Khởi động lại sau ${CONFIG.reconnectDelay / 1000} giây...`);
    reconnectTimer = setTimeout(createBot, CONFIG.reconnectDelay);
  }
});
