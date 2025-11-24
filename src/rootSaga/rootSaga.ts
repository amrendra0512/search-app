import { all } from "redux-saga/effects";
import searchSaga from "../features/searchSaga/searchSaga";

export default function* rootSaga() {
  yield all([searchSaga()]);
}
