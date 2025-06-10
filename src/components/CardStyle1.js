const CardStyle1 = (props) => {
    return (
      <div className={`cardBox ${props.threeCard ? 'threeimg' : ''}`}  onClick={props.onClick ? props.onClick : undefined}>
        <div className="cardstyle1img">
          <img src={props.img} alt="Img" width="100%" height="auto" />
        </div>
        <div className="cardstyle1-content">
          <h4>{props.head}</h4>
          <p>{props.content}</p>
        </div>
      </div>
    );
  };
  
  export default CardStyle1;
  