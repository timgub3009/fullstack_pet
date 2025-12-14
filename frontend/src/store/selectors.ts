import { RootState } from "./index";

export const selectGame = (state: RootState) => state.game;

export const selectPlayers = (state: RootState) => state.game.players;

export const selectCurrentPlayer = (state: RootState) =>
  state.game.players[state.game.currentPlayerIndex];

export const selectDiceSum = (state: RootState) =>
  state.game.dice[0] + state.game.dice[1];

export const selectCanRollDice = (state: RootState) =>
  state.game.gameStatus === "playing" && state.game.players.length > 0;
