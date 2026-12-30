import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'railmetro-user',
  password: process.env.DB_PASSWORD || 'Mewnix100@',
  database: process.env.DB_NAME || 'railmetro-db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function getConnection() {
  return await pool.getConnection();
}

// Execute a query with automatic connection management
export async function executeQuery<T = any>(
  query: string,
  params: any[] = []
): Promise<T[]> {
  try {
    const processed = preprocessQuery(query, params);
    query = processed.query;
    params = processed.params;
    console.log('Executing query:', query.substring(0, 50) + '...');
    console.log('Query params:', params);

    const [rows] = await pool.execute(query, params);
    console.log('Query executed successfully, rows type:', typeof rows, 'isArray:', Array.isArray(rows));

    if (!rows || !Array.isArray(rows)) {
      console.log('No valid rows returned');
      return [];
    }

    console.log('Returning', rows.length, 'rows');
    return rows as T[];
  } catch (error) {
    console.error('Database query error:', error);
    console.error('Query:', query);
    console.error('Params:', params);
    throw error;
  }
}

// Execute a query and return the first result
export async function executeQuerySingle<T = any>(
  query: string,
  params: any[] = []
): Promise<T | null> {
  try {
    const processed = preprocessQuery(query, params);
    query = processed.query;
    params = processed.params;
    const [results] = await pool.execute(query, params);
    if (results && Array.isArray(results) && results.length > 0) {
      return results[0] as T;
    }
    return null;
  } catch (error) {
    console.error('Database query single error:', error);
    throw error;
  }
}

// Execute an insert query and return the inserted ID
export async function executeInsert(
  query: string,
  params: any[] = []
): Promise<number> {
  try {
    const processed = preprocessQuery(query, params);
    query = processed.query;
    params = processed.params;
    const [result] = await pool.query(query, params);
    return (result as any).insertId;
  } catch (error) {
    console.error('Database insert error:', error);
    throw error;
  }
}

// Execute an update/delete query and return affected rows
export async function executeUpdate(
  query: string,
  params: any[] = []
): Promise<number> {
  try {
    const processed = preprocessQuery(query, params);
    query = processed.query;
    params = processed.params;
    const [result] = await pool.execute(query, params);
    return (result as any).affectedRows;
  } catch (error) {
    console.error('Database update error:', error);
    throw error;
  }
}

// Test database connection
export async function testConnection(): Promise<boolean> {
  try {
    const connection = await getConnection();
    await connection.ping();
    connection.release();
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

// Convert JavaScript Date to MySQL TIMESTAMP format
export function formatDateForMySQL(date: Date | string | null | undefined): string | null {
  if (!date) return null;

  const d = typeof date === 'string' ? new Date(date) : date;

  if (isNaN(d.getTime())) {
    console.warn('Invalid date provided to formatDateForMySQL:', date);
    return null;
  }

  // Format as YYYY-MM-DD HH:MM:SS
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// Close all connections
export async function closePool(): Promise<void> {
  await pool.end();
}

// Database initialization
export async function initializeDatabase(): Promise<void> {
  try {
    // Test connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Failed to connect to database');
    }

    console.log('Database connection established successfully');

    // You can add additional initialization logic here
    // such as running migrations or checking table existence
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

// Utility function to escape SQL identifiers
export function escapeIdentifier(identifier: string): string {
  return '`' + identifier.replace(/`/g, '``') + '`';
}

// Utility function to build WHERE clauses safely
export function buildWhereClause(
  conditions: Record<string, any>,
  operator: 'AND' | 'OR' = 'AND'
): { clause: string; params: any[] } {
  const clauses: string[] = [];
  const params: any[] = [];

  for (const [key, value] of Object.entries(conditions)) {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        clauses.push(`${escapeIdentifier(key)} IN (${value.map(() => '?').join(', ')})`);
        params.push(...value);
      } else {
        clauses.push(`${escapeIdentifier(key)} = ?`);
        params.push(value);
      }
    }
  }

  return {
    clause: clauses.length > 0 ? `WHERE ${clauses.join(` ${operator} `)}` : '',
    params,
  };
}

function preprocessQuery(
  query: string,
  params: any[]
): { query: string; params: any[] } {
  let q = query;
  let p = [...params];
  const limitOffsetRegex = /LIMIT\s+\?\s+OFFSET\s+\?/i;
  const limitOnlyRegex = /LIMIT\s+\?/i;
  if (limitOffsetRegex.test(q) && p.length >= 2) {
    const limit = Number(p[p.length - 2]);
    const offset = Number(p[p.length - 1]);
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 10;
    const safeOffset = Number.isFinite(offset) && offset >= 0 ? Math.floor(offset) : 0;
    q = q.replace(limitOffsetRegex, `LIMIT ${safeLimit} OFFSET ${safeOffset}`);
    p = p.slice(0, -2);
  } else if (limitOnlyRegex.test(q) && p.length >= 1) {
    const limit = Number(p[p.length - 1]);
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 10;
    q = q.replace(limitOnlyRegex, `LIMIT ${safeLimit}`);
    p = p.slice(0, -1);
  }
  return { query: q, params: p };
}

export const db = {
  getConnection,
  executeQuery,
  executeQuerySingle,
  executeInsert,
  executeUpdate,
  testConnection,
  closePool,
  initializeDatabase,
  escapeIdentifier,
  buildWhereClause,
  formatDateForMySQL,
};

export default {
  getConnection,
  executeQuery,
  executeQuerySingle,
  executeInsert,
  executeUpdate,
  testConnection,
  closePool,
  initializeDatabase,
  escapeIdentifier,
  buildWhereClause,
  formatDateForMySQL,
};
