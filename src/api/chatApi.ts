export type ChatSender = 'user' | 'assistant';

export interface UiChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
}

export interface ChatReply {
  reply: string;
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

export async function sendChat(
  messages: UiChatMessage[],
): Promise<ChatReply> {
  const payload = {
    messages: messages.map((m) => ({
      role: m.sender,
      content: m.text,
    })),
  };

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to contact help center assistant.');
  }

  return response.json();
}

