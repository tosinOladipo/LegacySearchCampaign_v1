import { configureStore } from '@reduxjs/toolkit'
import userReducer from '@/app/store/slice/userSlice'
import progressReducer from '@/app/store/slice/progressSlice'
import tvReducer from '@/app/store/slice/tvSlice'
import quizReducer from '@/app/store/slice/quizSlice'
import storyReducer from '@/app/store/slice/storySlice'
import uploadReducer from '@/app/store/slice/uploadSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    progress: progressReducer,
    tv: tvReducer,
    quiz: quizReducer,
    story: storyReducer,
    upload: uploadReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch