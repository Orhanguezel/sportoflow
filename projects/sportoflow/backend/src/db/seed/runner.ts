import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import mysql from 'mysql2/promise';

const sqlDir = path.join(import.meta.dir, 'sql');
const freshTables = [
  'workouts',
  'ad_impressions',
  'ai_recommendations',
  'subscriptions',
  'activity_samples',
  'activities',
  'oauth_connections',
  'users',
];

function arg(name: string) {
  return process.argv.find((item) => item === name || item.startsWith(`${name}=`));
}

async function createConnection() {
  const database = process.env.DB_NAME || 'sportoflow_dev';
  const server = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'sportoflow',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  await server.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
  await server.end();

  return mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'sportoflow',
    password: process.env.DB_PASSWORD || '',
    database,
    multipleStatements: true,
  });
}

async function run() {
  const db = await createConnection();

  if (arg('--fresh')) {
    await db.query('SET FOREIGN_KEY_CHECKS=0');
    for (const table of freshTables) {
      await db.query(`DROP TABLE IF EXISTS \`${table}\``);
    }
    await db.query('SET FOREIGN_KEY_CHECKS=1');
  }

  const files = (await readdir(sqlDir)).filter((file) => file.endsWith('.sql')).sort();
  for (const file of files) {
    const sql = await readFile(path.join(sqlDir, file), 'utf8');
    await db.query(sql);
  }

  await db.end();
}

await run();
