import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../../prisma/prisma.service';

// Tipisasi isi payload JWT
export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  wargaId?: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly prisma: PrismaService) {
    super({
      // Ekstrak token dari Header "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'super_secret_key_rt_pintar_2026',
    });
  }

  // Validasi payload dan inject data user ke request.user
  async validate(payload: JwtPayload) {
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      include: { warga: true },
    });

    if (!user) {
      throw new UnauthorizedException('User tidak ditemukan atau token tidak valid');
    }

    return user; // Disimpan otomatis di req.user
  }
}