import { useOptimistic, useRef, useState, startTransition } from "react";

async function deliverMessage(message) {
  await new Promise((res) => setTimeout(res, 1000));

  const shouldFail = Math.random() < 0.5; // 50% chance of failure

  if (shouldFail) {
    throw new Error("Message delivery failed.");
  }

  return message;
}

function Thread({ message, sendMessages }) {
  const formRef = useRef();

  const [optimisicMessage, addOptimisticMessage] = useOptimistic(
    message,
    (state, newMessage) => [{ text: newMessage, sending: true }, ...state]
  );

  const handleSendMessage = async (formData) => {
    const newMessage = formData.get("message-input");

    console.log("attempt optimistic udpat");
    addOptimisticMessage(newMessage);

    await sendMessages(newMessage);
    formRef.current.reset();
  };

  return (
    <>
      <h1>Optimistic Test Example</h1>

      <form action={handleSendMessage} ref={formRef}>
        <input
          type="text"
          placeholder="add message herer"
          name="message-input"
        />
        <button type="submit" className="auth-btn">
          SEND MESSAGE
        </button>
      </form>

      {optimisicMessage.length > 0 &&
        optimisicMessage.map((message, index) => (
          <div key={index}>
            {message.text}
            {message.sending && <small>-sending</small>}
          </div>
        ))}
    </>
  );
}

export default function Test() {
  const [messages, setMessages] = useState([
    { text: "Hello there!", sending: false, key: 1 },
  ]);

  async function sendMessages(formData) {
    try {
      const sentMessage = await deliverMessage(formData);

      startTransition(() => {
        setMessages((prev) => [{ text: sentMessage, sending: false }, ...prev]);
      });
    } catch (error) {
      console.log("something went wrong herer");
    }
  }

  return (
    <>
      <Thread message={messages} sendMessages={sendMessages} />
    </>
  );
}
