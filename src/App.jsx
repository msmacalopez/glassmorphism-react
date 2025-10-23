import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="c1"></div>
      <div className="c2"></div>
      <div className="c3"></div>
      <div className="blur-layer"></div>
      <div className="c4"></div>
      <div className="credit-card">
        <div className="title">Credit Card</div>
        <div className="num roboto-mono">4141 4242 6344 5432</div>
        <div className="details">
          <div>
            <div className="top">CARD HOLDER</div>
            <div className="bottom">Macca Lopez</div>
          </div>
          <div>
            <div className="top">EXPIRY DATE</div>
            <div className="bottom">12/27</div>
          </div>
          <div>visa</div>
        </div>
      </div>
    </>
  );
}

export default App;
