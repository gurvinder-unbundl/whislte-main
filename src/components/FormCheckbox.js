const FormCheckbox = (props) => {
    return (
        <div className="lp2-checkbox-wrap">
            <input type="checkbox" name={props.name} required  checked/>
            <span>{props.text}</span>
        </div>
    )
}

export default FormCheckbox