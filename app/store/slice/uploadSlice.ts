import { TvType } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


type UserState = {
  tvUpload: string | null
};


const initialState: UserState = {
  tvUpload: null
};



export const uploadSlice = createSlice({
  name: 'upload',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    uploadResult: (state, action: PayloadAction<"">) => {
      state.tvUpload = action.payload;
    }
  },
});

export const { uploadResult } = uploadSlice.actions;

export default uploadSlice.reducer;