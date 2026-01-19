import React from "react";

const Card = (props) => {
    const { image, title, description } = props.cards;
    return (
        <div className="card" style={{width: "20rem"}}>
            <img src={image} className="card-img-top" style={{ height: '15rem'}} alt="" />
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <button className="btn btn-primary">
                    Find out More!
                </button>
            </div>
        </div>
    );
};

export default Card;