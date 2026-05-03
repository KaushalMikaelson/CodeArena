/**
 * server.js — process-level entry point.
 *
 * Handles graceful shutdown and delegates app logic to app.js.
 * This is the file you run with `node src/server.js` or `npm run dev`.
 */

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

import app from '../app.js';
import config from '../config/config.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`🚀 CodeArena API running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

process.on('unhandledRejection', (reason) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error('Reason:', reason);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(1);
  });
});

process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('💤 Process terminated.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('👋 SIGINT received. Shutting down gracefully...');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('💤 Process terminated.');
    process.exit(0);
  });
});

// Nodemon restart signal
process.once('SIGUSR2', () => {
  console.log('👋 SIGUSR2 received (nodemon restart). Shutting down gracefully...');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('💤 Process terminated.');
    process.kill(process.pid, 'SIGUSR2');
  });
});
