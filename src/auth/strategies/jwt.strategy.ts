import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configserive: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configserive.get<string>('JWT_SECRET'),
    });
  }
  async validate(payload: any) {
    console.log('JWT payload:', payload);
    return { id: payload.id, email: payload.email, role: payload.role };
  }
}
