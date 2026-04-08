import Image from "next/image";
import React from "react";

function RecipeDetails(props) {
  const recipe = props;

  return (
    <div className="card card-side">
      <figure>
        <Image src={recipe.image} alt={recipe.name} width={250} height={250} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{recipe.name}</h2>
      </div>
    </div>
  );
}

export default RecipeDetails;
