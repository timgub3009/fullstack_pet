import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Player = {
  id: string;
  name: string;
  money: number;
  position: number;
};

type GameState = {
  players: Player[];
  currentTurn: number;
};

const initialState: GameState = {
  players: [],
  currentTurn: 0,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    setPlayers(state, action: PayloadAction<Player[]>) {
      state.players = action.payload;
    },
    nextTurn(state) {
      state.currentTurn = (state.currentTurn + 1) % state.players.length;
    },
  },
});

export const { setPlayers, nextTurn } = gameSlice.actions;
export default gameSlice.reducer;
