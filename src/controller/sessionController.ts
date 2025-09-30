import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { SessionService } from '../service/sessionService';
import { SessionDTO } from 'src/entities/session.dto';
import { ResponseService } from 'src/service/responseService';
import { ResponseDTO } from 'src/entities/response.dto';
import { AiService } from 'src/service/aiService';
import { randomUUID, UUID } from 'crypto';

@Controller("/session")
export class SessionController {
  constructor(private readonly sessionService: SessionService,
    private readonly aiService: AiService,
    private readonly responseService: ResponseService
  ) {}

  @Post()
  async prompt(@Body() sessionDTO : SessionDTO) : Promise<ResponseDTO>{
        const api4Response = await this.aiService.promptGoogle(sessionDTO.prompt);

        const responseDTO = new ResponseDTO();
        if(api4Response) responseDTO.googleText = api4Response;

        const apiDSResponse = await this.aiService.promptDeepSeek(sessionDTO.prompt);
        if(apiDSResponse) responseDTO.deepseekText = apiDSResponse.choices[0].message.content;

        const savedSession = await this.sessionService.saveSessionDTO(sessionDTO);
        if(!savedSession){
            throw new BadRequestException("Session failed to save");
        }
        responseDTO.sessionId = savedSession.userSessionId;
        responseDTO.promptId = savedSession.id;

        const savedResponse = await this.responseService.saveResponseDTO(responseDTO);
        return savedResponse;
  }

  @Get(":sessionId")
  async getSession(@Param() params: any): Promise<Object>{
    const session = await this.sessionService.findAllByUserSession(params.sessionId);
    const responses = await this.responseService.findAllByUserSession(params.sessionId);

    if(!session){
        throw new NotFoundException("Session ${id} not found");
    }
    
    return {
        prompts: session,
        text: responses
    }
  }
}
