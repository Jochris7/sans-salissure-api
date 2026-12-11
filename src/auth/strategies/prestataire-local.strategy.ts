import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Prestataire } from '../../entities/Prestataire';
import type { PrestataireSessionPayload } from '../types';
import { loginId, phoneKey } from '../../common/prestataire-login';

@Injectable()
export class PrestataireLocalStrategy extends PassportStrategy(
  Strategy,
  'prestataire-local',
) {
  constructor(
    @InjectRepository(Prestataire)
    private readonly prestataireRepo: Repository<Prestataire>,
  ) {
    super({ usernameField: 'phone', passwordField: 'pin' });
  }

  // "phone" reçoit l'identifiant (ou, comme avant, le numéro de téléphone).
  async validate(
    phone: string,
    pin: string,
  ): Promise<PrestataireSessionPayload> {
    const error = 'Identifiant ou code PIN incorrect';
    if (!phone || !pin) throw new UnauthorizedException(error);

    // L'identifiant et le numéro sont tous deux des chiffres : on accepte l'un
    // ou l'autre, avec ou sans espaces.
    const typed = phone.replace(/\s+/g, '');
    const list = await this.prestataireRepo.find({ where: { active: true } });
    const candidates = list.filter(
      (p) =>
        loginId(p.name, p.phone) === typed ||
        phoneKey(p.phone) === phoneKey(typed),
    );

    // Deux prestataires peuvent avoir le même identifiant : le PIN départage.
    for (const target of candidates) {
      if (await bcrypt.compare(pin.trim(), target.pinHash)) {
        return { role: 'prestataire', prestataireId: target.id };
      }
    }
    throw new UnauthorizedException(error);
  }
}
