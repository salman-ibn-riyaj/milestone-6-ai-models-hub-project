import React, { use } from "react";
import ModelCard from "./ModelCard";

const Models = ({ dataPromise, carts, setCarts }) => {
  const models = use(dataPromise);
  console.log(models);

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold">Choose Your AI Models</h1>

        <p>One subscription give you all frontier AI models</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 w-10/12 mx-auto mb-12 bg-slate-300 p-2 rounded-xl">
        {models.map((model, index) => <ModelCard key={index} model={model} carts={carts} setCarts={setCarts}></ModelCard>)}
      </div>
    </div>
  );
};

export default Models;
