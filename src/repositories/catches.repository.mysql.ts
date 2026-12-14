import type { Catch } from '@/data/schema';
import { Repository } from './catches.repository';
import mysql from 'mysql2/promise';

class MySQLRepository implements Repository<Catch> {
  private dbConnection: mysql.Pool;

  constructor() {
    this.dbConnection = mysql.createPool({
      host: process.env.MYSQL_HOST || '',
      user: process.env.MYSQL_USER || '',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || '',
      port: parseInt(process.env.MYSQL_PORT || '3306', 10),
    });
  }

  async getAll(): Promise<Catch[]> {
    try {
      const [rows] = await this.dbConnection.query('SELECT * FROM catches');
      return rows as Catch[];
    } catch (error) {
      console.error('[repository] Error reading data from database:', error);
      return [];
    }
  }

  async saveOne(item: Catch): Promise<void> {
    const {
      species,
      weight,
      length,
      caughtBy,
      dateCaught,
      location,
      released,
    } = item;
    const connection = await this.dbConnection.getConnection();
    try {
      await connection.query(
        'INSERT INTO catches (species, weight, length, caughtBy, dateCaught, location, released) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [species, weight, length, caughtBy, dateCaught, location, released]
      );
    } catch (error) {
      console.error('[repository] Error saving data to database:', error);
      throw error;
    } finally {
      connection?.release();
    }
  }

  async getOne(id: string): Promise<Catch | null> {
    const connection = await this.dbConnection.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM catches WHERE id = ?',
        [id]
      );
      if (Array.isArray(rows) && rows.length > 0) {
        return rows[0] as Catch;
      }
      return null;
    } catch (error) {
      console.error('[repository] Error reading data from database:', error);
      return null;
    } finally {
      connection?.release();
    }
  }
}

export default MySQLRepository;
