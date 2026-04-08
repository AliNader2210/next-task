import RecipeDetails from "@/components/RecipeDetails";
import axios from "axios";
import React from "react";

function index({ recipe }) {
  return (
    <div>
      <RecipeDetails {...recipe} />
    </div>
  );
}

export default index;

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: "blocking",
  };
}

export async function getStaticProps(context) {
  const { params } = context;
  const res = await axios.get(`https://dummyjson.com/recipes/${params.id}`);
  return {
    props: {
      recipe: res.data,
    },
  };
}
