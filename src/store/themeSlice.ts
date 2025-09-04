import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    currentTheme: 'light',
  },
  reducers: {
    setThemeToggle: state => {
      state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    },
  },
});

export const { setThemeToggle } = themeSlice.actions;

export default themeSlice.reducer;
