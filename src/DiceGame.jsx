import { nanoid } from "nanoid";
import { useEffect, useState } from "react";
export default function DiceGame() {
  const [dices, setDices] = useState(() => generateRandomDices());

  const [count, setCount] = useState(0);

  const [Won, setWon] = useState(false);

  useEffect(() => {
    const firstValue = dices[0].value;

    console.log("first value", firstValue);

    const result = dices.every(
      (dice) => dice.onHold && dice.value === firstValue
    )
      ? true
      : false;

    setWon(result);

    console.log("FROM USE EFFECTS CHECK :", result);
  }, [dices]);

  function startNewGame() {
    setDices(generateRandomDices());
    setCount(1);
    setWon(false);
  }

  function generateRandomDices() {
    return new Array(10).fill(0).map(() => ({
      id: nanoid(),
      value: Math.ceil(Math.random() * 6),
      onHold: false,
    }));
  }

  function rollDices() {
    setDices((prevDice) =>
      prevDice.map((item) =>
        item.onHold === true
          ? item
          : { ...item, value: Math.ceil(Math.random() * 6) }
      )
    );

    setCount((prevCount) => prevCount + 1);
  }

  function toggleMarkedDice(diceId) {
    if (Won) return;

    setDices((prevDices) =>
      prevDices.map((item) =>
        item.id !== diceId ? item : { ...item, onHold: !item.onHold }
      )
    );
  }

  const buttonStyle = {
    padding: "10px",
    fontSize: "18px",
    backgroundColor: "#333",
    color: "#ffcc55",
    marginTop: "20px",
  };

  const gameWon = (
    <h4 style={{ color: "green" }}>Congratulations you have Won Game</h4>
  );

  const GamePlay = (
    <div className="dice-wrapper">
      <div>Attempts : {count}</div>
      <div>{Won ? gameWon : "GAME IN PLAY"}</div>
      <div className="dices mx-auto">
        {dices.map((dice) => (
          <div
            key={dice.id}
            className={dice.onHold ? "dice hold" : "dice"}
            onClick={() => toggleMarkedDice(dice.id)}
          >
            {dice.value}
          </div>
        ))}
      </div>

      <div>
        {!Won ? (
          <button style={buttonStyle} onClick={rollDices}>
            ROLL
          </button>
        ) : (
          <button style={buttonStyle} onClick={() => startNewGame()}>
            START NEW GAME
          </button>
        )}
      </div>
    </div>
  );

  const StartGamePlay = (
    <div>
      <button onClick={rollDices} style={buttonStyle}>
        START GAME
      </button>
    </div>
  );

  return count === 0 ? StartGamePlay : GamePlay;
}
