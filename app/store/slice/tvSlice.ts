import { TvType } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


type UserState = {
  tv: TvType | null
};


const initialState: UserState = {
  tv: null
};



export const tvSlice = createSlice({
  name: 'tv',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    tvResult: (state, action: PayloadAction<TvType>) => {
      state.tv = action.payload;
    }
  },
});

export const { tvResult } = tvSlice.actions;

export default tvSlice.reducer;