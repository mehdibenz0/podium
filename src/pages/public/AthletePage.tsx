import { useParams } from "react-router-dom";

export default function AthletePage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">🤸 Fiche athlète {id}</h1>
      <p className="mt-2 text-gray-600">Notes et détails de l’athlète.</p>
    </div>
  );
}
