import { useState } from "react";

export default function Player() {
  const [playerName, setPlayerName] = useState("");
  const [submittedName, setSubmittedName] = useState("unknown entity");

  function handleChange(e) {
    setPlayerName(e.target.value);
  }

  function handleClick() {
    setSubmittedName(playerName);
    setPlayerName("");
  }

  return (
    <section id="player">
      <h2>Welcome {submittedName}</h2>
      <p>
        <input type="text" value={playerName} onChange={handleChange} />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
