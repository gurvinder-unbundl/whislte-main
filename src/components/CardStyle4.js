const CardStyle4 = (props) => {
    return (
        <div className="card-list">
            <h1 className="list-heading">{ props.heading }</h1>
            <div className="image-container">
                <div className="image">
                    <img width={"100%"} src={ props.image1 } alt="img1" />
                    <p>{ props.firstText }</p>
                </div>
                <div className="image">
                    <img width={"100%"} src={ props.image2 } alt="img2" />
                    <p>{ props.secondText }</p>
                </div>
            </div>
        </div>
    )
}

export default CardStyle4