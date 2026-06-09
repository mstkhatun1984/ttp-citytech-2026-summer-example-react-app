import { useState } from 'react';
import Message from './components/Message';
import './App.css';

const App = () => {
  const [messages, setMessages] = useState<string[]>([]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const input = form.elements.namedItem(
      'incoming_text'
    ) as HTMLInputElement;

    const newMessage = input.value.trim();

    if (!newMessage) return;

    setMessages([...messages, newMessage]);

    input.value = '';
  };

  return (
    <>
      <h1>Mst's Chatroom 💬</h1>
      <p className="subtitle">
         City Tech Student Messenger
      </p>

      <div className="counter">
        📩 Total Messages: {messages.length}
      </div>

      {messages.map((text, index) => (
        <Message key={index} text={text} />
      ))}

      <form onSubmit={handleSubmit}>
        <input
          name="incoming_text"
          id="incoming_text"
          placeholder="Type your message..."
        />

        <button type="submit">Send</button>
      </form>
    </>
  );
};

export default App;