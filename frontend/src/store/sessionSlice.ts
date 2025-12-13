import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type SessionState = {
  roomId: string | null;
  status: "idle" | "connecting" | "connected";
};

const initialState: SessionState = {
  roomId: null,
  status: "idle",
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    connect(state) {
      state.status = "connecting";
    },
    connected(state, action: PayloadAction<string>) {
      state.status = "connected";
      state.roomId = action.payload;
    },
  },
});

export const { connect, connected } = sessionSlice.actions;
export default sessionSlice.reducer;
