import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Models from "./components/Models";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";


const dataFetch = async () => {
  const res = await fetch("/models.json");
  return res.json();
};
const dataPromise = dataFetch();

function App() {
  const [isSelected, setIsSelected] = useState("model");

  const [carts, setCarts] = useState([]);
  

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>

      {/* name of each tab group should be unique */}
      <div className="tabs bg-transparent justify-center my-12">
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab tabs-box w-40 mr-1.5 rounded-3xl ${isSelected === 'model' && 'bg-linear-to-r from-lime-400 to-lime-200'}`}
          aria-label="Models"
          defaultChecked
          onClick={() => setIsSelected("model")}
        />
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab tabs-box w-40 rounded-3xl ${isSelected === 'cart' && 'bg-linear-to-r from-lime-200 to-lime-400'}`}
          aria-label= {`Cart (${carts.length})`}
          onClick={() => setIsSelected("cart")}
        />
      </div>

      {isSelected === "model" && <Models dataPromise={dataPromise} carts={carts} setCarts={setCarts}></Models>}

      {isSelected === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}

      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
