import { UserStateType, UserType } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


type UserState = {
  user: UserStateType | null
};


const initialState: UserState = {
  user: null
};



export const userSlice = createSlice({
  name: 'user',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    profile: (state, action: PayloadAction<UserStateType>) => {
      state.user = action.payload;
    }
  },
});

export const { profile } = userSlice.actions;

export default userSlice.reducer;