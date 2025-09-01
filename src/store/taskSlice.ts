import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    value: 0
  },
  reducers: {
    setIncrement: (state) => {
      state.value +=1
    },
    setDecrement: (state) => {
      state.value -= 1
    }
  },
});

export default taskSlice.reducer;
