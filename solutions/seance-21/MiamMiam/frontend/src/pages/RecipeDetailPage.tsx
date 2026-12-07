import { Link } from "react-router";
import { RecipeDetail } from "../components/RecipeDetail";
import {
  Alert,
  Button,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";
import { Timer } from "../components/Timer";
import { useRecipeDetails } from "../hooks/useRecipeDetails";

interface RecipeDetailsPageProps {
  deleteRecipe: (id: number) => Promise<void>;
}

export const RecipeDetailsPage = ({ deleteRecipe }: RecipeDetailsPageProps) => {
  const { recipe, loading, error, goBack } = useRecipeDetails();

  if (loading) return <CircularProgress />;
  if (error)
    return <Alert severity="error">Impossible de charger la recette</Alert>;

  if (!recipe) {
    return (
      <>
        <Typography>Recette introuvable.</Typography>
        <Button variant="contained" component={Link} to={"/"}>
          Retour à la liste
        </Button>
      </>
    );
  }

  return (
    <Container
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <Button variant="contained" onClick={goBack}>
        Retour
      </Button>
      <RecipeDetail {...recipe} />
      <Timer minutes={recipe.cookTime} />
      <Button
        variant="contained"
        onClick={() => (deleteRecipe(recipe.id), goBack())}
      >
        Suprrimer
      </Button>
    </Container>
  );
};
