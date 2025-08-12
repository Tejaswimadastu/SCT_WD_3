import React, { useState, useEffect } from "react";

export default function TicTacToe() {
  const emptyBoard = Array(9).fill("");
  const [board, setBoard] = useState(emptyBoard);
  const [player, setPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ X: 0, O: 0, Draws: 0 });

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
      if (result === "Draw") {
        setScore((s) => ({ ...s, Draws: s.Draws + 1 }));
      } else {
        setScore((s) => ({ ...s, [result]: s[result] + 1 }));
      }
    }
  }, [board]);

  function handleClick(i) {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = player;
    setBoard(newBoard);
    setPlayer(player === "X" ? "O" : "X");
  }

  function checkWinner(b) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let [a, c, d] of lines) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    if (b.every(Boolean)) return "Draw";
    return null;
  }

  function resetGame() {
    setBoard(emptyBoard);
    setPlayer("X");
    setWinner(null);
  }

  function resetAll() {
    resetGame();
    setScore({ X: 0, O: 0, Draws: 0 });
  }

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1>Tic-Tac-Toe</h1>
      <div style={{ marginBottom: "10px" }}>
        Turn: {winner ? "-" : player}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gap: "5px",
          justifyContent: "center",
          margin: "20px auto"
        }}
      >
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            style={{
              width: "100px",
              height: "100px",
              fontSize: "2rem",
              cursor: "pointer",
              backgroundColor: "#f0f0f0",
              border: "2px solid #555"
            }}
          >
            {cell}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <span>X: {score.X} </span> |{" "}
        <span>O: {score.O} </span> |{" "}
        <span>Draws: {score.Draws}</span>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={resetGame} style={{ marginRight: "5px" }}>New Round</button>
        <button onClick={resetAll}>Reset All</button>
      </div>

      {winner && (
        <div style={{ fontWeight: "bold" }}>
          {winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`}
        </div>
      )}
    </div>
  );
}
