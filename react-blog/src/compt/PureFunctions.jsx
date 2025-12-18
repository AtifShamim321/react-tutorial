import React from "react";

const App = () => {
  return (
    <div>
      <h2>Keeping Functions Pure</h2>
      <Cup guest={5} cup={5} />
      <Cup guest={4} cup={4} />
      <Cup guest={8} cup={8} />
      <Cup guest={10} cup={10} />
    </div>
  );
};
const Cup = ({ guest, cup }) => {
  guest == cup;
  return (
    <div>
      <h3>
        We have {guest} and we need {cup} cup of coffee
      </h3>
    </div>
  );
};
export default App;
