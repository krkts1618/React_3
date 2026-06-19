import { useState } from "react";
import Button from "./button";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
export default function App() {
  const [dice, setDice] = useState(() => generateDice());

  function generateDice() {
    const arr = [];

    for (let i = 0; i < 10; i++) {
      const rand = {
        id: nanoid(),
        value: Math.floor(Math.random() * 6) + 1,
        isHeld: false,
      };
      arr.push(rand);
    }
    return arr;
  }
  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);
  function roll() {
    if (!gameWon) {
      setDice((oldDie) =>
        oldDie.map((die) => {
          return die.isHeld
            ? die
            : { ...die, value: Math.floor(Math.random() * 6) + 1 };
        }),
      );
    } else {
      setDice(generateDice);
    }
  }
  function hold(id) {
    setDice((oldDice) =>
      oldDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      }),
    );
  }
  const diceElement = dice.map((d) => (
    <Button key={d.id} dice={d.value} isHeld={d.isHeld} hold={hold} id={d.id} />
  ));

  return (
    <main>
      {gameWon && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
      <h1 className="text-4xl font-bold ">Tenzies</h1>
      <p className="text-[1.1rem] m-0 text-center font-[400]">
        Roll until all dice are the same.Click each die to freeze it at its
        current value between rolls.
      </p>
      <div>{diceElement}</div>
      <button
        onClick={roll}
        className="roll bg-blue-400 p-3 rounded-2xl text-[1.2rem] text-white font-serif hover:bg-blue-500 transition duration-100 ease  hover:scale-105 active:bg-blue-300 active:scale-98"
      >
        {gameWon ? "New Game" : "Roll Dice"}
      </button>
    </main>
  );
}
