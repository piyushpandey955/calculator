import { useState } from "react";
import AllButtons from "./AllButtons";
import InputBox from "./InputBox";
import './Calculator.css';

function Calculator(){

    const [expression, setExpression] = useState("");

    const getExpression = (value) =>{
        if(value === "C"){
            setExpression("");
        } else if(value === "="){
            try{
                const result = eval(expression);
                setExpression(result.toString());
            } catch(error){
                setExpression("Error");
                console.log(error);
            }
        } else if(value === "AC"){
            setExpression("");
        }else {
            setExpression(prev => prev + value);
        }
    }

    return(
        <div className="calculator-container">
            <InputBox exp = {expression}/>
            <AllButtons fn = {getExpression}/>
        </div>
    );
}

export default Calculator;