import { configureStore } from '@reduxjs/toolkit';
import taskSlice from './taskSlice';
import projectSlice from './projectSlice';

export const store = configureStore({
  reducer: {
    tasks: taskSlice,
    projects: projectSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
