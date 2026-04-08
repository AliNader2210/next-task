import RecipesComponent from "@/components/RecipesComponent";
import axios from "axios";
import React from "react";

function index({ recipes }) {
  return (
    <div>
      <RecipesComponent {...recipes} />
    </div>
  );
}

export default index;

export async function getStaticProps() {
  const res = await axios.get("https://dummyjson.com/recipes");
  return {
    props: {
      recipes: res.data,
    },
  };
}
