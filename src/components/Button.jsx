import './Button.css';

function Button(props){

    const addToExpression = (event) =>{
        const value = event.target.value;
        props.fn(value);
    }

    // Determine button class based on value
    const getButtonClass = () => {
        const value = props.value;
        if (['+', '-', '*', '/', '%'].includes(value)) {
            return 'calc-button operator';
        } else if (value === 'C') {
            return 'calc-button clear';
        }
        return 'calc-button';
    }

    return (
        <>
            <button 
                onClick={addToExpression} 
                className={getButtonClass()} 
                value={props.value}
            >
                {props.value}
            </button>
        </>
    )
}

export default Button;
