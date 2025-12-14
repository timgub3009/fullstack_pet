"use client";

import {
  addPlayer,
  setDice,
  moveCurrentPlayer,
  endTurn,
} from "@/store/gameSlice";
import {
  selectPlayers,
  selectCurrentPlayer,
  selectDiceSum,
} from "@/store/selectors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function Home() {
  const dispatch = useAppDispatch();
  const players = useAppSelector(selectPlayers);
  const currentPlayer = useAppSelector(selectCurrentPlayer);
  const diceSum = useAppSelector(selectDiceSum);

  const rollDice = () => {
    const die1 = Math.floor(Math.random() * 6) + 1;
    const die2 = Math.floor(Math.random() * 6) + 1;

    dispatch(setDice({ die1, die2 }));
    dispatch(moveCurrentPlayer());
    dispatch(endTurn());
  };

  return (
    <main className="p-8">
      <button
        onClick={() =>
          dispatch(addPlayer({ name: `Игрок ${players.length + 1}` }))
        }
      >
        Добавить игрока
      </button>

      <button onClick={rollDice} disabled={players.length === 0}>
        Бросить кубики
      </button>

      <h2>Текущий игрок: {currentPlayer?.name}</h2>
      <p>Сумма кубиков: {diceSum}</p>
    </main>
  );
}
