import { createSlice } from '@reduxjs/toolkit';

const requestSlice = createSlice({
    name: 'requests',
    initialState: null,
    reducers: {
        setRequests: (state, action) => action.payload,
    },
})

export const { setRequests } = requestSlice.actions;

export default requestSlice.reducer;