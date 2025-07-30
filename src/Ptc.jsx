import { useState } from "react";

export default function ParentToChild() {
  function PtChild({ triggerMessage }) {
    function dispatchTrigger() {
      triggerMessage("hello from child : dispatch Trigger");
    }

    return (
      <div>
        <button onClick={dispatchTrigger}>Trigger Message</button>
      </div>
    );
  }

  function PtParent() {
    const [message, setMessage] = useState(false);

    function receiver(str) {
      console.log("got message :", str);

      setMessage(str);
    }

    return (
      <>
        <p>Waitig for the message</p>
        {message && message}
        <PtChild triggerMessage={receiver} />;
      </>
    );
  }

  return <PtParent />;
}

/* understanding the concept here in javascript */

function child(onMessageSend) {
  // Simulating some event or condition
  const message = "Hello from Child!";
  onMessageSend(message); // Child sends data "up"
}

function parent() {
  function handleChildMessage(msg) {
    console.log("Received from child:", msg);
  }

  // Pass the callback to the child
  child(handleChildMessage);
}

// Run the parent function
parent();
