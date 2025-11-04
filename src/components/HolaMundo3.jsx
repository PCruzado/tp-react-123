import { useState } from 'react'; 

function HolaMundo3(props) {
  const [msj] = useState("(from changed state)");

  const [textoVisible, setTextoVisible] = useState("");

  const handleClick = () => {
    setTextoVisible(msj); 
  };

  return (
    <div className="text-center">
      <h1>
        Hello {props.saludo} {textoVisible}
      </h1>
      <button className="btn btn-primary" onClick={handleClick}>
        Click me
      </button>
    </div>
  );
}

export default HolaMundo3;