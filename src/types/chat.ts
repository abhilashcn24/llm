export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatResponse {
  response: string;
  error?: string;
}

export interface N8nWebhookPayload {
  message: string;
  sessionId?: string;
  metadata?: Record<string, any>;
}