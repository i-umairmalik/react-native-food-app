import { createSlice } from '@reduxjs/toolkit';

const projectSlice = createSlice({
  name: 'projects',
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

export const {setDecrement, setIncrement}  = projectSlice.actions

export default projectSlice.reducer;
