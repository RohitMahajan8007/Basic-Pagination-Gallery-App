import React from "react";

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="h-40 w-48 mt-5 rounded overflow-hidden bg-white">
          <img
            className="h-full w-full rounded  object-cover"
            src={props.elem.download_url}
            alt=""
          />
        </div>
      </a>
      <h2 className="text-white font-bold text-lg">{props.elem.author}</h2>
    </div>
  );
};

export default Card;
