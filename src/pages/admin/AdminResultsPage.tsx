import { useParams } from "react-router-dom";

export default function AdminResultsPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">📊 Résultats admin (compétition {id})</h1>
      <p className="mt-2 text-gray-600">Vue admin avec validation et export.</p>
    </div>
  );
}
