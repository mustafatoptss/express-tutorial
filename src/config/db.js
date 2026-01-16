import "dotenv/config"; // .env dosyasını en başta yükle
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

// Neon için SSL ayarı zorunludur
const pool = new pg.Pool({ 
  connectionString: process.env.DATABASE_URL,
  ssl: true // Neon için bu satır hayati önem taşır
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter: adapter,
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async () => {
  try {
    // Havuzun (pool) bağlanıp bağlanmadığını test et
    await pool.query('SELECT NOW()');
    console.log("✅ Neon Bulut Veritabanına başarıyla bağlandı");
  } catch (error) {
    console.error("❌ Veritabanı bağlantı hatası:", error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };