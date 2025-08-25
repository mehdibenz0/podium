import { useParams } from "react-router-dom";

export default function AdminCategoryResultsPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">🥈 Résultats par catégorie (compétition {id})</h1>
      <p className="mt-2 text-gray-600">Classements détaillés par catégorie.</p>
    </div>
  );
}
