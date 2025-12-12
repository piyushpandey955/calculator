import './InputBox.css';

function InputBox (props){

    return(
        <>
            <input 
                type="text" 
                placeholder="0" 
                className="calculator-input" 
                value={props.exp} 
                readOnly
            />
        </>
    )
}

export default InputBox;