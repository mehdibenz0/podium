import { useParams } from "react-router-dom";

export default function CompetitionDetailPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">📋 Détails compétition {id}</h1>
      <p className="mt-2 text-gray-600">Informations sur la compétition.</p>
    </div>
  );
}
