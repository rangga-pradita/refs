import { useRef } from "react";

export default function App(){
  const inputRef = useRef(null);

  const handleClick = () =>{
    const inputValue = inputRef.current.value;
    alert(inputValue);
    inputRef.current.focus();
  };

  return(
    <div>
      <input
      ref={inputRef}
      placeholder="Input"
      type="text"
      />
      <button onClick={handleClick}>
        Submit
      </button>
    </div>
  );
}