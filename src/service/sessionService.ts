import { HttpException, Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Session} from '../entities/session';
import { SessionDTO } from 'src/entities/session.dto';
import { randomUUID, UUID } from 'crypto';

@Injectable()
export class SessionService {
    constructor(
        @InjectRepository(Session)
        private sessionRepo: Repository<Session>,
    ){}

    findAll(): Promise<Session[]>{
        return this.sessionRepo.find();
    }

    findAllByUserSession(sessionId: string): Promise<Session[]> {
  return this.sessionRepo.find({
    where: { userSessionId: sessionId },
  });
    }

    findOne(id: number): Promise<Session | null>{
        return this.sessionRepo.findOneBy({id});
    }

  async saveSessionDTO(sessionDTO : SessionDTO): Promise<SessionDTO>{
    const session = new Session();
    session.prompt = sessionDTO.prompt;
    session.createdAt = new Date(Date.now());
    session.userSessionId = sessionDTO.userSessionId ? sessionDTO.userSessionId : randomUUID();
    const dto = new SessionDTO();
    const savedSession = await this.sessionRepo.save(session)
    dto.id = savedSession.id;
        dto.createdAt = savedSession.createdAt;
        dto.prompt = savedSession.prompt;
        dto.userSessionId = savedSession.userSessionId;
    return dto;
  }

  async remove(id: number): Promise<void>{
    await this.sessionRepo.delete(id);
  }
}
