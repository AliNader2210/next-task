import Image from "next/image";
import Link from "next/link";
import React from "react";

function RecipesComponent({ recipes }) {
  return (
    <table className="table table-zebra">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Image</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        {recipes.map((recipe) => (
          <tr key={recipe.id}>
            <td>{recipe.id}</td>
            <td>{recipe.name}</td>
            <td>
              <Image
                src={recipe.image}
                alt={recipe.name}
                width={90}
                height={90}
              />
            </td>
            <td>
              <Link href={`/recipes/${recipe.id}`} className="btn bg-amber-500">
                Check Details
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecipesComponent;
