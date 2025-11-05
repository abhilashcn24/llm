import type { ChatResponse, N8nWebhookPayload } from '@/types/chat';

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

export class ChatService {
  private sessionId: string;

  constructor() {
    // Generate a unique session ID for this chat session
    this.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async sendMessage(message: string): Promise<ChatResponse> {
    if (!WEBHOOK_URL) {
      throw new Error('Webhook URL is not configured. Please check your .env file.');
    }

    try {
      const payload: N8nWebhookPayload = {
        message,
        sessionId: this.sessionId,
        metadata: {
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
        },
      };

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Handle different response formats from n8n
      return {
        response: data.response || data.message || data.output || 'Sorry, I received an unexpected response.',
      };
    } catch (error) {
      console.error('Error sending message to n8n:', error);
      return {
        response: 'Sorry, I encountered an error processing your request. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  resetSession(): void {
    this.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Export a singleton instance
export const chatService = new ChatService();