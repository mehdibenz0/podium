"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../../components/ui/button";

const athletes = [
  { id: 1, name: "Emma Dubois" },
  { id: 2, name: "Lucas Martin" },
  { id: 3, name: "Léa Moreau" },
];

export default function JudgeScoringPage() {
  const [scores, setScores] = useState<{ [key: number]: string }>({});

  const handleChange = (id: number, value: string) => {
    setScores({ ...scores, [id]: value });
  };

  const handleSubmit = (athleteId: number) => {
    alert(`Score ${scores[athleteId] || "0"} soumis pour l'athlète ID ${athleteId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="p-8 max-w-md mx-auto space-y-6"
    >
      <h1 className="text-2xl font-bold text-center">Notation Juge</h1>

      {athletes.map((athlete) => (
        <div
          key={athlete.id}
          className="flex items-center space-x-3 border p-4 rounded-xl shadow-sm"
        >
          <span className="flex-1 font-medium">{athlete.name}</span>
          <input
            type="number"
            placeholder="Score"
            value={scores[athlete.id] || ""}
            onChange={(e) => handleChange(athlete.id, e.target.value)}
            className="w-20 px-2 py-1 border rounded-lg text-center"
          />
          <Button onClick={() => handleSubmit(athlete.id)} className="px-3 py-1">
            Valider
          </Button>
        </div>
      ))}
    </motion.div>
  );
}
