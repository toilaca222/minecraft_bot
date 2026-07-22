import { createRequire } from "module";
import { logger } from "./lib/logger";

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mineflayer = require("mineflayer");

const RECONNECT_DELAY = 10_000;

interface BotConfig {
  host: string;
  port: number;
  username: string;
  version: string;
}

const CONFIG: BotConfig = {
  host: "toilacareal.aternos.me",
  port: 25565,
  username: "BotAFK_DuyNhat",
  version: "1.21",
};

function spawnBot(config: BotConfig): void {
  logger.info({ username: config.username }, "Đang kết nối tới Minecraft...");

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
    auth: "offline",
  });

  bot.on("login", () => {
    logger.info({ username: bot.username }, "✅ Đã kết nối thành công!");
  });

  bot.on("spawn", () => {
    bot.chat("Bot AFK đã vào server!");
  });

  bot.on("kicked", (reason: string) => {
    logger.warn({ reason }, "🚫 Bị kick");
  });

  bot.on("error", (err: Error) => {
    logger.error({ err }, "❌ Lỗi bot");
  });

  bot.on("end", (reason: string) => {
    logger.warn({ reason }, `⚠️ Mất kết nối. Kết nối lại sau ${RECONNECT_DELAY / 1000}s...`);
    setTimeout(() => spawnBot(config), RECONNECT_DELAY);
  });
}

export function startBot(): void {
  spawnBot(CONFIG);
}
