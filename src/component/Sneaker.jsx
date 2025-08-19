export const Sneaker = (props) => {
  return (
    <div>
      <h2>{props.title}</h2>
      <img src={props.imgUrl} alt="black adidas" className="w-45 h-45"></img>
    </div>
  );
};

export { Sneaker };
