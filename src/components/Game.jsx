import { useState } from "react";
import Board from "./Board";
import History from "./History";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXIsNext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0);

  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    setXIsNext(!xIsNext);
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Go to move # ${move}`;
    } else {
      description = `Go to Start the game`;
    }

    function jumpTo(move) {
      setCurrentMove(move);
      setXIsNext(move % 2 === 0);
    }

    return (
      <li className="bg-gray-700 text-white mb-1 p-1 rounded-sm" key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <>
      <div className="flex justify-center p-14 gap-16">
        <div>
          <Board
            xIsNext={xIsNext}
            squares={currentSquares}
            onplay={handlePlay}
          />
        </div>
        <div>
          <History moves={moves} />
        </div>
      </div>
    </>
  );
}
