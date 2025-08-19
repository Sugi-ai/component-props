import { Sneaker, header } from "@/component";

const Home = () => {
  return (
    <div className="flex flex-col gap-4 ">
      <header></header>
      <Sneaker imgUrl="../img/adidasBlack.jpeg" title="Har adidas"></Sneaker>

      <Sneaker imgUrl="../img/adidasRed.jpeg" title="Ulaan adidas"></Sneaker>
    </div>
  );
};
export default Home;
