import React, { useState } from "react";
import News from "./components/News";

function App() {
  const [progress, setProgress] = useState(0);
  return (
    <div>
      <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      <News setProgress={setProgress} />
    </div>
  );
} 

export default App;
