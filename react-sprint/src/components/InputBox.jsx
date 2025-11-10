import { useState } from "react";

export default function InputBox() {
  const [text, setText] = useState("");

  return (
    <div style={{ marginTop: 16 }}>
      <h2>Controlled Input</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
      />

      <p>You typed: {text || "Nothing yet"}</p>
    </div>
  );
}
