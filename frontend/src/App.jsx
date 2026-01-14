import FacialExpression from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs";
import React, { useState } from "react";

export default function App() {
  const [songs, setsongs] = useState([
  ]);
  return (
    <>
      <FacialExpression setsongs={setsongs}/>
      <MoodSongs songs={songs}/>
    </>
  );
}
