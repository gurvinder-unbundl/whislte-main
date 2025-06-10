const CardStyle3 = (props) => {
    return (
        <div className="card3Box" onClick={props.onClick?props.onClick:undefined}>
            <div className="cardstyle3img">
                <img src={props.c3img} alt="Img" width="100%" height="auto" />
            </div>
            <div className="cardstyle3-content">
                <h4>{props.c3head}</h4>
                <p>{props.c3content}</p>
            </div>
        </div>
    )
}

export default CardStyle3