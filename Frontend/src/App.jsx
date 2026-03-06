import { useState } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [text, setText] = useState("  ");
  const [video, setVideo] = useState([]);

  const getVideo = async () => {
    const res = await axios.post("http://localhost:5000/mood",
      { text: text });
    setVideo(res, data);
  };

  return (
    <div className="app">
      <h1>Mood Based Video Recommander</h1>
      <input placeholder="How is your moood today"
        onChrage={(e) => setText(e.target.value)} />
      <button onClick={getVideo}>Predict</button>
      <div classname="video">
      <iframe width="752" height="432" src="https://www.youtube.com/embed/XNQbH1SDPRk" title="The Boys – Final Season Trailer | Prime Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  )
}

export default App;