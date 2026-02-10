import './App.css';
import { ChatWidget } from './components/ChatWidget';

function App() {
  return (
    <div className="hc-page">
      <main className="hc-main">
        <section className="hc-content">
          <h1>Help center</h1>
          <p>
            Welcome to the self-service help center for your trips. You can
            browse articles, or ask our virtual assistant quick questions about
            bookings, changes, cancellations, and more.
          </p>
        </section>
        <aside className="hc-chat-panel">
          <ChatWidget />
        </aside>
      </main>
    </div>
  );
}

export default App;
