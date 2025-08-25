import { useParams } from "react-router-dom";

export default function AdminEditCompetitionPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">✏️ Modifier compétition {id}</h1>
      <p className="mt-2 text-gray-600">Édition des infos.</p>
    </div>
  );
}
