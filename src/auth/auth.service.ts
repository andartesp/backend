import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service'; 

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(body: any) {
    const { email, password, profile } = body;

    const existingUser = await this.usersService.findOneByEmail(email);
    if (existingUser) {
      throw new BadRequestException('El correo ya está registrado');
    }

    return this.usersService.create({ email, password, profile: profile || 'user' });
  }

  async login(body: any) {
    const { email, password } = body;

    const user = await this.usersService.findOneByEmail(email);
    if (!user || user.password !== password) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    
    const payload = { sub: user.id, email: user.email, profile: user.profile };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        profile: user.profile,
      },
    };
  }
}