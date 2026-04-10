import dbConnect from "@/lib/mongodb";
import Recipe from "@/models/recipe";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  try {
    if (req.method === "GET") {
      const recipe = await Recipe.findById(id);
      if (!recipe) return res.status(404).json({ error: "Recipe not found" });
      return res.status(200).json(recipe);
    } else if (req.method === "PUT") {
      const updatedRecipe = await Recipe.findByIdAndUpdate(id, req.body);
      if (!updatedRecipe)
        return res.status(404).json({ error: "Recipe not found" });
      return res.status(200).json(updatedRecipe);
    } else if (req.method === "DELETE") {
      const deletedRecipe = await Recipe.findByIdAndDelete(id);
      if (!deletedRecipe)
        return res.status(404).json({ error: "Recipe not found" });
      return res.status(200).json({ message: "Recipe deleted successfully" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid ID format" });
    }
    return res.status(500).json({ error: error.message });
  }
}
