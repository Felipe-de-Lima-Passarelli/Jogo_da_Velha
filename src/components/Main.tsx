"use client";

//Next
import { useEffect, useState } from "react";

//Icons
import { IconXFilled, IconCircle } from "@tabler/icons-react";

//Win Conditional
const winningCombinations = [
  //Horizontal
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  //Vertical
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  //Diagonal
  [0, 4, 8],
  [2, 4, 6],
];

const Main = () => {
  const [gameData, setGameData] = useState<number[]>([
    0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]);

  const [playerMove, setPlayerMove] = useState<1 | 2>(1);

  const [winningCells, setWinningCells] = useState<number[]>([]);

  const handleClick = (index: number) => {
    if (gameData[index] !== 0) return;
    const newGameData = [...gameData];
    newGameData[index] = playerMove;
    setGameData(newGameData);

    setPlayerMove(playerMove === 1 ? 2 : 1);
  };

  useEffect(() => {
    const checkMatch = () => {
      let hasWinner = false;

      winningCombinations.map((item) => {
        const [index1, index2, index3] = item;

        if (
          gameData[index1] === gameData[index2] &&
          gameData[index2] === gameData[index3] &&
          gameData[index1] !== 0
        ) {
          hasWinner = true;

          setWinningCells([index1, index2, index3]);

          setTimeout(() => {
            if (gameData[index1] === 1) {
              alert("Jogador 1 venceu!");
            } else {
              alert("Jogador 2 venceu!");
            }

            setPlayerMove(1);
            setWinningCells([]);
            setGameData([0, 0, 0, 0, 0, 0, 0, 0, 0]);
          }, 300);
        }
      });

      if (!hasWinner && !gameData.includes(0)) {
        setTimeout(() => {
          alert("Deu velha!");

          setPlayerMove(1);
          setWinningCells([]);
          setGameData([0, 0, 0, 0, 0, 0, 0, 0, 0]);
        }, 300);
      }
    };

    checkMatch();
  }, [gameData]);

  return (
    <main className="grid grid-cols-3 border-2">
      {gameData.map((item, index) => (
        <div
          key={index}
          id="game"
          className={`w-40 h-40 ${index < 6 && "border-b-2"} ${index === 0 || index === 1 || index === 3 || index === 4 || index === 6 || index === 7 ? "border-r-2 cursor-pointer" : "cursor-pointer"} ${winningCells.includes(index) && "bg-green-400"} relative`}
          onClick={() => handleClick(index)}
        >
          <span>
            {item === 1 && (
              <IconXFilled size={150} color="#3b82f6" className="mx-auto" />
            )}
            {item === 2 && (
              <IconCircle size={150} color="#ef4444" className="mx-auto" />
            )}
          </span>
          <p className="absolute top-0 left-0 font-semibold opacity-50">
            {index}
          </p>
        </div>
      ))}
    </main>
  );
};

export default Main;
