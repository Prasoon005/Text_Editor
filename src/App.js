import Alert from "./alert";
import "./App.css";
// import About from "./React_component/About";
import Navigation from "./React_component/Navigation";
import Text_Area from "./React_component/Text_bar_component";
import React, { useState } from "react";

// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"; 

function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showalert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });

    // Auto dismiss after 2 seconds
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      showalert("Dark mode enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showalert("Light mode enabled", "success");
    }
  };

  return (
    <>
      {/* <Router> */}
        <Navigation Mode={mode} ToggleMode={toggleMode} />
        <Alert alerts={alert} />
        <div className="container my-4">
          {/* <Routes> */}
            {/* <Route exact path="/about" element={<About />} /> */}

            {/* <Route */}
              {/* exact path="/" */}
              {/* element={ */}
                <Text_Area
                  heading="Enter the text to analyze below"
                  Mode={mode}
                  showalert={showalert}
                />
              {/* } */}
            {/* /> */}
          {/* </Routes> */}
        </div>
      {/* </Router> */}
    </>
  );
}

export default App;
