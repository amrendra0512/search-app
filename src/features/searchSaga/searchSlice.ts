import { createSlice } from "@reduxjs/toolkit";

interface Item {
  id: number;
  name: string;
}

interface SearchState {
  loading: boolean;
  data: Item[];
  error: string | null;
}

const initialState: SearchState = {
  loading: false,
  data: [],
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    searchRequest: (state, _action: any) => {
      state.loading = true;
      state.error = null;
    },
    searchSuccess: (state, action: any) => {
      state.loading = false;
      state.data = action.payload;
    },
    searchFailure: (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { searchRequest, searchSuccess, searchFailure } =
  searchSlice.actions;

export default searchSlice.reducer;
