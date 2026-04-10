import dbConnect from "@/lib/mongodb";
import Recipe from "@/models/recipe";

export default async function handler(req, res) {
  await dbConnect();

  try {
    if (req.method === "GET") {
      const recipes = await Recipe.find({});
      return res.status(200).json(recipes);
    } else if (req.method === "POST") {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Recipe data is required" });
      }
      const addedRecipe = await Recipe.create(req.body);
      return res.status(201).json(addedRecipe);
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
