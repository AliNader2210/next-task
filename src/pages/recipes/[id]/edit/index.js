import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";
import ManageRecipeForm from "@/components/Managerecipeform";

function Index() {
  const router = useRouter();
  const { id } = router.query;

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchRecipe = async () => {
      try {
        const { data } = await axios.get(`/api/recipes/${id}`);
        setRecipe(data);
      } catch (err) {
        setError("Failed to load recipe. It may not exist.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-sm">
        Loading recipe...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-sm">
        {error}
      </div>
    );
  }

  return <ManageRecipeForm mode="edit" initialData={recipe} />;
}

export default Index;
