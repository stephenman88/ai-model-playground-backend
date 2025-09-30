import { HttpException, Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Response} from '../entities/response';
import { ResponseDTO } from 'src/entities/response.dto';

@Injectable()
export class ResponseService {
    constructor(
        @InjectRepository(Response)
        private responseRepo: Repository<Response>,
    ){}

    findAll(): Promise<Response[]>{
        return this.responseRepo.find();
    }

    findAllByUserSession(userSessionId: string): Promise<Response[]>{
        return this.responseRepo.find({
            where: {sessionId: userSessionId}
        })
    }

    findOne(id: number): Promise<Response | null>{
        return this.responseRepo.findOneBy({id});
    }

    async saveResponseDTO(responseDTO : ResponseDTO): Promise<ResponseDTO>{
        const response = new Response();
        response.sessionId = responseDTO.sessionId;
        response.deepseekText = responseDTO.deepseekText;
        response.googleText = responseDTO.googleText;
        response.promptId = responseDTO.promptId;
        const dto = new ResponseDTO();
        const savedResponse = await this.responseRepo.save(response);
        dto.id = savedResponse.id;
        dto.deepseekText = savedResponse.deepseekText;
        dto.googleText = savedResponse.googleText;
        dto.sessionId = savedResponse.sessionId;
        dto.promptId = savedResponse.promptId;
        return dto;
      }

  async remove(id: number): Promise<void>{
    await this.responseRepo.delete(id);
  }
}
