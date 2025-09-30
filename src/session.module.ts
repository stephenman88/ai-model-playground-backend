
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionService } from './service/sessionService';
import { SessionController } from './controller/sessionController';
import { Session } from './entities/session';
import { AiService } from './service/aiService';
import { ResponseService } from './service/responseService';
import { Response } from './entities/response';

@Module({
  imports: [TypeOrmModule.forFeature([Session, Response])],
  providers: [SessionService, AiService, ResponseService],
  controllers: [SessionController],
})
export class SessionModule {}
