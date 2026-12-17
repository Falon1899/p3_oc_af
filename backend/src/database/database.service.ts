import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);

  private readonly pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectionTimeoutMillis: 5000,
  });

  // Vérification de la connexion au démarrage
  async onModuleInit(): Promise<void> {
    await this.pool.query('SELECT 1');
    this.logger.log('Connexion à PostgreSQL établie');
  }

  // Exécution des requêtes SQL paramétrées
  query(sql: string, params: unknown[] = []) {
    return this.pool.query(sql, params);
  }

  // Fermeture du pool de connexions
  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}