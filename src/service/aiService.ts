import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from "@google/genai";
import axios from 'axios';

@Injectable()
export class AiService {
  private ai: GoogleGenAI;
  private deepseekApi: String | undefined;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GOOGLE_API_KEY');
    this.ai = new GoogleGenAI({
        apiKey: apiKey
    });
    this.deepseekApi = this.configService.get<string>('DEEPSEEK_API_KEY');
  }

  async promptGoogle(prompt: string) {
    const result = await this.ai.models.generateContent({ model: "gemini-2.5-flash", contents: prompt });
    return result.text;
  }

  async promptDeepSeek(prompt: string){
    const result = await axios.post("https://openrouter.ai/api/v1/chat/completions",{
        "model": "deepseek/deepseek-chat-v3.1:free",
        "messages":[{
            "role": "user",
            "content": prompt
        }]
    }, {
        headers:{
            "Authorization": "Bearer " + this.deepseekApi,
            "Content-Type": "application/json"
        }
    })
    return result.data
  }
}