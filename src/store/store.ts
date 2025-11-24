import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import searchReducer from "../features/searchSaga/searchSlice";
import rootSaga from "../rootSaga/rootSaga";

const saga = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    search: searchReducer,
  },
  middleware: (gDS) => gDS({ serializableCheck: false }).concat(saga),
});

saga.run(rootSaga);
