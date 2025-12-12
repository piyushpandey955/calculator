import Button from "./Button";
import './AllButtons.css';

function AllButtons(props){

    const numbers = [7,8,9,"+","(",4,5,6,"-",")",1,2,3,"*","%","C",0,".","/"];

    const getExp = (value) => {
        props.fn(value);
    }

    const handleEquals = () => {
        props.fn("=");
    }

    const handleAC = () =>{
        props.fn("AC");
    }

    return(
        <div className="buttons-grid">
            {numbers.map((number, index) => (
                <Button value = {number} key={index} fn = {getExp}/>
            ))}
            <button onClick={handleEquals} className="special-button equals">=</button>
            <button onClick={handleAC} className="special-button all-clear">AC</button>
        </div>
    )
}

export default AllButtons;