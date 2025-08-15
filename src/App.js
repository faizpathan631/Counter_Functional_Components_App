import { useState } from "react";

function App() {
  const [counter,setCounter] = useState(0)

  return (
    <div style={{textAlign:"center",padding:'300px'}}>
      <>{counter}</><br/>
      <button onClick={()=> setCounter(counter+1) }>Add </button>
    </div>
  );
}

export default App;
