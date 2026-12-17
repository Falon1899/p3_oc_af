import { Injectable, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(email: string, password: string) {
    // Normalisation de l'adresse email
    const normalizedEmail = email.trim().toLowerCase();

    // Vérification de l'existence de l'utilisateur
    const existingUser =
      await this.usersService.findByEmail(normalizedEmail);

    if (existingUser) {
      throw new ConflictException('Cette adresse email est déjà utilisée');
    }

    // Hachage du mot de passe
    const passwordHash = await bcrypt.hash(password, 12);

    // Enregistrement de l'utilisateur
    try {
      return await this.usersService.create(normalizedEmail, passwordHash);
    } catch (error: unknown) {
      // Gestion des inscriptions simultanées avec le même email
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23505'
      ) {
        throw new ConflictException('Cette adresse email est déjà utilisée');
      }

      throw error;
    }
  }
}