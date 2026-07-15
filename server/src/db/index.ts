import Database from 'better-sqlite3';

const db = new Database('keycaps.db');

// TODO: run migrations / create tables

export { db };
