
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AskQuestionDto } from './ask-question.dto';

@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}
  
  // Créer une session de chat
  @Post('sessions')
  async createSession(@Body('userId') userId: string) {
    return this.chatService.createSession(userId);
  }

  // Ajouter un message à une session
  @Post('messages')
  async addMessage(
    @Body('sessionId') sessionId: string,
    @Body('role') role: string,
    @Body('content') content: string,
  ) {
    return this.chatService.addMessage(sessionId, role, content);
  }

  // Récupérer l'historique d'une session
  @Get('sessions/:id/messages')
  async getSessionMessages(@Param('id') sessionId: string) {
    return this.chatService.getSessionMessages(sessionId);
  }

  // NOUVEAU : Poser une question et obtenir une réponse basée sur les données réelles
@Post('ask')
async askQuestion(@Body() dto: AskQuestionDto) {
  return this.chatService.answerQuestion(dto.question, dto.userId);
}

  // Récupérer TOUT le contexte de la base de données pour le chatbot
  @Get('database-context')
  async getDatabaseContext() {
    return this.chatService.getDatabaseContext();
  }
}
