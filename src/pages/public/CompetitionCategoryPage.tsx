import { useParams } from "react-router-dom";

export default function CompetitionCategoryPage() {
  const { category } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">🥇 Classement {category}</h1>
      <p className="mt-2 text-gray-600">Classement détaillé pour cette catégorie.</p>
    </div>
  );
}
