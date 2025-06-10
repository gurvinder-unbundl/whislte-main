const CardStyle2 = (props) => {
    return (
        <div className="card2Box">
            <div className="cardstyle2img">
                <img src={props.c2img} alt="Img" width="100%" height="auto" />
            </div>
            <div className="cardstyle2-content">
                <h4>{props.c2name}</h4>
                <p>{props.c2exp}</p>
            </div>
        </div>
    )
}

export default CardStyle2