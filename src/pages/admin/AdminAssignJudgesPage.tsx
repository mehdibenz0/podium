import { useParams } from "react-router-dom";

export default function AdminAssignJudgesPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">👨‍⚖️ Assignation des juges (compétition {id})</h1>
      <p className="mt-2 text-gray-600">Définir les juges par agrès.</p>
    </div>
  );
}
