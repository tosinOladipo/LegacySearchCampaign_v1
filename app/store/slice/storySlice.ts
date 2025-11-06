import { StoryType } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


type StoryState = {
  story: StoryType | null
};


const initialState: StoryState = {
  story: null
};



export const storySlice = createSlice({
  name: 'story',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    storyResult: (state, action: PayloadAction<StoryType>) => {
      state.story = action.payload;
    }
  },
});

export const { storyResult } = storySlice.actions;

export default storySlice.reducer;