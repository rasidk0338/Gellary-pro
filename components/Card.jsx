import React from "react";

const Card = (props, idx) => {
  return (
    <a href={props.elem.url} target="_blank">
      <div>
        <div className="h-52 w-44 overflow-hidden">
          <img
            className="h-full w-full object-cover rounded-xl"
            key={idx}
            src={props.elem.download_url}
            alt=""
          />
        </div>
        <h2 className="font-bold ">{props.elem.author}</h2>
      </div>
    </a>
  );
};

export default Card;
