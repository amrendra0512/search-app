import { useDispatch, useSelector } from "react-redux";
import { searchRequest, searchSuccess } from "../features/searchSaga/searchSlice";
import { useDebounce } from "../hooks/useDebounce";
import Skeleton from "./Skeleton";
import "../styles/Search.css";
import { useState, useEffect } from "react";

const Search = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state?.search);

  const [inputText, setInputText] = useState("");
  const debouncedValue = useDebounce(inputText, 600);

  useEffect(() => {
    if (debouncedValue.trim() === "") {
      // Clear redux state when empty
      dispatch(searchSuccess([]));
      return;
    }

    dispatch(searchRequest(debouncedValue));
  }, [debouncedValue]);
  
  const highlightSearchedText =  (text:string)=>{
    if(!inputText) return text;
    const getText = text.slice(0, inputText.length);
    const remainingText = text.slice(inputText.length);
    return (
        <><strong>{getText}</strong>{remainingText}</>
    )
  }

  return (
    <div className="search-container">
      <input
        className="input-box"
        placeholder="Search fruit..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <div className="results">
        {loading && (
          <>
            <Skeleton />
            <Skeleton />
            <Skeleton />
          </>
        )}

        {error && <div className="error">{error}</div>}

        {!loading && data.length === 0 && inputText !== "" && (
          <div className="empty">No results found</div>
        )}

        {data.map((item: any) => (
          <div className="result-item" key={item.id}>
            {highlightSearchedText(item.name)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
