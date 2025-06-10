const FormInput = (props) => {

  const handleInput = (e) => {
    // Restrict the input for phoneNumber to digits only
    if (props.name === "phoneNumber") {
      e.target.value = e.target.value.replace(/\D/g, ''); // Allow only digits
    }
    // Restrict the input for name to alphabetic characters and spaces only
    if (props.name === "name") {
      e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, ''); // Allow only letters and spaces
    }
   props.onChange(e); // Pass the onChange event to parent component if needed
  };
  
    return (
        <div className="lp2-input-wrap">
         {/* <input name={props.name} placeholder={props.placeholder}  pattern={props.name === "phoneNumber" ? "[0-9]*" : undefined}   maxLength={props.name === "phoneNumber" ? "10" : undefined} minLength={props.name === "phoneNumber" ? "10" : undefined} 
  value={props.value} required title={props.name === "phoneNumber" ? "Enter a valid 10-digit mobile number." : ""}/> */}

<input name={props.name} placeholder={props.placeholder} value={props.value} onInput={handleInput}   maxLength={props.name === "phoneNumber" ? "10" : undefined} minLength={props.name === "phoneNumber" ? "10" : undefined}  required={props.name !== "coupon"} />
{props.error && <div className="error-message">{props.error}</div>}

        </div>
        
    )
}


export default FormInput