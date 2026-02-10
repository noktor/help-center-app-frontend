import { useState, type FormEvent } from 'react';
import { useChat } from '../hooks/useChat';

export function ChatWidget() {
  const { messages, isSending, error, sendUserMessage } = useChat();
  const [input, setInput] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!input.trim()) return;
    await sendUserMessage(input);
    setInput('');
  };

  return (
    <div className="hc-chat-widget">
      <header className="hc-chat-header">
        <div>
          <div className="hc-chat-title">Help center assistant</div>
          <div className="hc-chat-subtitle">
            Ask about bookings, changes, refunds & more.
          </div>
        </div>
        <span className="hc-chat-status-dot" aria-hidden="true" />
      </header>

      <div className="hc-chat-messages">
        {messages.length === 0 && (
          <div className="hc-chat-placeholder">
            Start by asking, for example:
            <ul>
              <li>“How can I change my flight?”</li>
              <li>“What is your cancellation policy?”</li>
              <li>“My hotel booking was changed, what can I do?”</li>
            </ul>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`hc-chat-message hc-chat-message-${message.sender}`}
          >
            <div className="hc-chat-bubble">{message.text}</div>
          </div>
        ))}

        {isSending && (
          <div className="hc-chat-message hc-chat-message-assistant">
            <div className="hc-chat-bubble hc-chat-bubble-typing">
              <span className="hc-dot" />
              <span className="hc-dot" />
              <span className="hc-dot" />
            </div>
          </div>
        )}

        {error && <div className="hc-chat-error">{error}</div>}
      </div>

      <footer className="hc-chat-footer">
        <form onSubmit={handleSubmit} className="hc-chat-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question about your trip..."
            className="hc-chat-input"
            disabled={isSending}
          />
          <button
            type="submit"
            className="hc-chat-send"
            disabled={isSending || !input.trim()}
          >
            Send
          </button>
        </form>
        <div className="hc-chat-disclaimer">
          This assistant cannot view or change your actual bookings. It gives
          general guidance only.
        </div>
      </footer>
    </div>
  );
}

