import { useState, useRef, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Bot, User, Loader2, RefreshCw } from "lucide-react";
import { chatService } from "@/lib/chatService";
import type { ChatMessage as ChatMessageType } from "@/types/chat";
import { toast } from "sonner";

const ChatbotPage = () => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ✅ Load chat history on mount
  useEffect(() => {
    if (user?.email) {
      const savedChat = localStorage.getItem(`chatHistory_${user.email}`);
      if (savedChat) {
        setMessages(JSON.parse(savedChat));
      } else {
        setMessages([
          {
            id: "1",
            content: "👋 Hello! I'm your AI assistant. How can I help you today?",
            role: "assistant",
            timestamp: new Date(),
          },
        ]);
      }
    }
  }, []);

  // ✅ Save chat to localStorage whenever messages update
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`chatHistory_${user.email}`, JSON.stringify(messages));
    }
  }, [messages, user?.email]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(userMessage.content);

      const botMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        content: response.response,
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        content: "⚠️ Sorry, something went wrong. Please try again.",
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      toast.error("Chatbot connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    chatService.resetSession();
    const newChat = [
      {
        id: "1",
        content: "🔄 New session started. How can I assist you?",
        role: "assistant",
        timestamp: new Date(),
      },
    ];
    setMessages(newChat);
    if (user?.email) {
      localStorage.setItem(`chatHistory_${user.email}`, JSON.stringify(newChat));
    }
    toast.success("Chat reset successfully.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />

      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <Card className="min-h-[75vh] flex flex-col">
            {/* Header */}
            <CardHeader className="border-b flex justify-between items-center">
              <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                <Bot className="w-6 h-6 text-primary" /> AI Chat Assistant
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={resetChat}
                className="flex items-center gap-1"
              >
                <RefreshCw className="w-4 h-4" /> Reset
              </Button>
            </CardHeader>

            {/* Chat Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex items-start gap-2 max-w-[80%] ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {msg.role === "user" ? (
                      <User className="w-5 h-5 text-muted-foreground mt-1" />
                    ) : (
                      <Bot className="w-5 h-5 text-primary mt-1" />
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="animate-spin w-4 h-4" />
                  <span>Thinking...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </CardContent>

            {/* Input */}
            <div className="border-t p-4 flex items-center gap-2">
              <Input
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="flex items-center gap-1"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                Send
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ChatbotPage;
