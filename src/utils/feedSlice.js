import { createSlice } from '@reduxjs/toolkit';

const feedSlice = createSlice({
  name: 'feed',
  initialState: [], // store only array of profiles
  reducers: {
    addFeed: (state, action) => action.payload, // replace feed with new data array
    removeUserFromFeed: (state, action) => {
      // remove user from the feed list by ID
      return state.filter((user) => user._id !== action.payload);
    },
  },
});

export const { addFeed, removeUserFromFeed } = feedSlice.actions;
export default feedSlice.reducer;
