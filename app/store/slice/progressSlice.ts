import { createSlice } from '@reduxjs/toolkit';


type ProgressState = {
  progress: number
};


const initialState: ProgressState = {
  progress: 20
};



export const progressSlice = createSlice({
  name: 'progress',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    increment: (state) => {
      state.progress += 20;
    },

    reset: (state) => {
      state.progress = 20;
    },

  },
});

export const { increment, reset } = progressSlice.actions;

export default progressSlice.reducer;