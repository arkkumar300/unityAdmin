import React from "react";
import CombinedComponent from "./utils/CombinedComponent";
import { BrowserRouter } from "react-router-dom";
import RoutesComponent7 from "./utils/Routes";

function App() {
  return (
    // <BrowserRouter basename="">
    //   <RoutesComponent7 />

    <React.Fragment>
      <CombinedComponent />
    </React.Fragment>
    //* </BrowserRouter> */
  );
}

export default App;
