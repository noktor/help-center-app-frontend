import { useState } from 'react';
import { sendChat, type UiChatMessage } from '../api/chatApi';

export function useChat() {
  const [messages, setMessages] = useState<UiChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendUserMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setError(null);

    const userMessage: UiChatMessage = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsSending(true);

    try {
      const { reply } = await sendChat([...messages, userMessage]);

      const assistantMessage: UiChatMessage = {
        id: crypto.randomUUID(),
        sender: 'assistant',
        text: reply,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Something went wrong. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return {
    messages,
    isSending,
    error,
    sendUserMessage,
  };
}

