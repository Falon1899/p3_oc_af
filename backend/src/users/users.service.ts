import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  // Recherche d'un utilisateur par son adresse email
  async findByEmail(email: string) {
    const result = await this.databaseService.query(
      'SELECT * FROM users WHERE email = $1',
      [email],
    );

    return result.rows[0] ?? null;
  }

  // Création d'un utilisateur
  async create(email: string, passwordHash: string) {
    const result = await this.databaseService.query(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, created_at`,
      [email, passwordHash],
    );

    return result.rows[0];
  }
}