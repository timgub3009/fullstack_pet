import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Player {
  id: number;
  name: string;
  money: number;
  position: number;
  properties: number[];
  inJail: boolean;
  jailTurns: number;
}

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  dice: [number, number];
  gameStatus: "lobby" | "playing" | "finished";
  winner?: number;
}

const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  dice: [1, 1],
  gameStatus: "lobby",
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    addPlayer(state, action: PayloadAction<{ name: string }>) {
      state.players.push({
        id: state.players.length,
        name: action.payload.name,
        money: 1500,
        position: 0,
        properties: [],
        inJail: false,
        jailTurns: 0,
      });
    },

    setDice(state, action: PayloadAction<{ die1: number; die2: number }>) {
      state.dice = [action.payload.die1, action.payload.die2];
    },

    moveCurrentPlayer(state) {
      const player = state.players[state.currentPlayerIndex];
      if (!player || player.inJail) return;

      const steps = state.dice[0] + state.dice[1];
      const oldPosition = player.position;
      const newPosition = (oldPosition + steps) % 40;

      player.position = newPosition;

      if (oldPosition + steps >= 40) {
        player.money += 200;
      }
    },

    endTurn(state) {
      if (state.players.length === 0) return;

      state.currentPlayerIndex =
        (state.currentPlayerIndex + 1) % state.players.length;
    },
  },
});

export const { addPlayer, setDice, moveCurrentPlayer, endTurn } =
  gameSlice.actions;

export default gameSlice.reducer;
