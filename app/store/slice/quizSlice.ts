import { QuizType, StoryType } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


type QuizState = {
  quiz: QuizType | null
};


const initialState: QuizState = {
  quiz: null
};



export const quizSlice = createSlice({
  name: 'quiz',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    quizResult: (state, action: PayloadAction<QuizType>) => {
      state.quiz = action.payload;
    }
  },
});

export const { quizResult } = quizSlice.actions;

export default quizSlice.reducer;