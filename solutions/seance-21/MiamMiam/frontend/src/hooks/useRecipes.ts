import { useEffect, useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import {
  createRecipe,
  getRecipes,
  removeRecipe,
} from "../services/recipes.service";

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getRecipes()
      .then((data) => setRecipes(data))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Erreur inconnue"),
      )
      .finally(() => setLoading(false));
  }, []);

  const addRecipe = async (recipe: NewRecipe) => {
    return await createRecipe(recipe);
  };

  const deleteRecipe = async (id: number) => {
    return (
      await removeRecipe(id),
      setRecipes((prev) => prev.filter((r) => r.id !== id))
    );
  };

  return {
    recipes,
    loading,
    error,
    addRecipe,
    deleteRecipe,
  };
};
