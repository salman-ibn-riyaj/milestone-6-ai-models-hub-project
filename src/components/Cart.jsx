import React from "react";
import { TiDeleteOutline } from "react-icons/ti";
import { toast } from "react-toastify";

const Cart = ({ carts, setCarts }) => {
  const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);

  const handlePurchase = () => {
    setCarts([]);
    toast.success('Purchasing Successful')
  };

  const handleDelete =(item) => {
    {
        const deletedCarts = carts.filter(perCart => perCart.title !== item.title);
        setCarts(deletedCarts);
        toast.warning(`${item.title} deleted`);
    }
  }

  return (
    <div className="w-10/12 mx-auto">
      <h2 className="font-bold text-2xl mb-5">Your Carts</h2>

      {carts.length === 0 ? (
        <div className="text-center font-bold border-2 border-amber-600 p-5 rounded-xl mb-12 bg-linear-to-r from-amber-50 to-amber-400">
          <h2>No Models</h2>
          <p>Visit model and select cards</p>
        </div>
      ) : (
        <div className="space-y-2 w-10/12 mx-auto">
          {carts.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 border-2 rounded-md"
            >
              <div className="flex items-center gap-2">
                <img
                  className="h-10 w-20 object-contain"
                  src={item.image}
                  alt=""
                />

                <div>
                  <h3 className="font-bold"> {item.title} </h3>
                  <p> {item.description} </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mr-2">
                <h3 className="font-bold text-xl">${item.price}/month</h3>{" "}
                <button onClick={()=>handleDelete(item)} className="btn btn-error rounded-2xl">
                  {" "}
                  <TiDeleteOutline />
                </button>
              </div>
            </div>
          ))}

          <div className="font-bold text-2xl flex justify-between items-center bg-black text-white p-4 rounded-md my-4">
            <h3>Total</h3>
            <span> ${totalPrice} </span>
          </div>

          <div>
            <p
              onClick={handlePurchase}
              className="btn btn-secondary w-full rounded-md my-5 p-3"
            >
              Proceed to Purchase
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
