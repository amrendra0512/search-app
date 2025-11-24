import { call, put, takeLatest } from "redux-saga/effects";
import { mockSearchApi } from "../../api/mockSearchApi";
import { searchRequest, searchSuccess, searchFailure } from "./searchSlice";

function* handleSearch(action: ReturnType<typeof searchRequest>): any {
  try {
    const res = yield call(mockSearchApi, action.payload);
    yield put(searchSuccess(res));
  } catch (error) {
    yield put(searchFailure("Something went wrong"));
  }
}

export default function* searchSaga() {
  yield takeLatest(searchRequest.type, handleSearch);
}
