import React, { useState } from 'react';
import { toast } from 'react-toastify';


const ModelCard = ({model, carts, setCarts}) => {

    const [isSubscribed, setIsSubsribed] = useState(false);
    const handleSubscription = (model) => {
        setIsSubsribed(true);

        const alreadyExists = carts.find(item => item.id === model.id);
        if(alreadyExists) {
            toast.error('Item already in carts!')
            return
        }
        setCarts([...carts, model]);
        toast.success(`${model.title} selected`)
    }
    return (
        <div
            className=" rounded-md border-2 border-zinc-200 shadow space-y-3 bg-fuchsia-100"
          >
            <div className="flex justify-center items-center bg-cyan-200 p-4">
              <img className="h-10" src={model.image} alt="" />
            </div>

            <div className="pl-4 bg-slate-200">
              <h2 className="font-bold text-2xl">{model.title}</h2>
              <p>{model.description}</p>

              <h3 className="font-bold text-xl">Price: ${model.price}/month </h3>
            </div>

            <button onClick={()=> handleSubscription(model)} className="btn w-full bg-red-500 text-white mb-1">
              {isSubscribed? 'Subscirbed' : 'Subscribe Now'}
            </button>
          </div>
    );
};

export default ModelCard;