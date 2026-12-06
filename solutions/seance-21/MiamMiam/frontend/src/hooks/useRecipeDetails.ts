import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Recipe } from "../models/recipe";
import { getRecipe } from "../services/recipes.service";

export const useRecipeDetails = () => {
  const { id } = useParams();
  const recipeId = Number(id);
  const [recipe, setRecipe] = useState<undefined | Recipe>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getRecipe(recipeId)
      .then((r) => setRecipe(r))
      .catch(() => (setLoading(false), setError(true)))
      .finally(() => {
        setLoading(false);
      });
  }, [recipeId]);

  useEffect(() => {
    document.title = recipe?.title
      ? "Titre de la recette - " + recipe.title
      : "Recette introuvable";
    return () => {
      document.title = "MiamMiam";
    };
  }, [recipe?.title]);

  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  const deleteRecipe = () => {
    // TODO
  };

  return { recipe, loading, error, goBack, deleteRecipe };
};
