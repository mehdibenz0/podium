"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { motion } from "motion/react";
import { Button } from "../../components/ui/button";

const apparatusList = ["Sol", "Barres", "Poutre", "Saut"];

export default function JudgeScoringPage() {
  const [selectedApparatus, setSelectedApparatus] = useState(apparatusList[0]);
  const [score, setScore] = useState("");

  const handleSubmit = () => {
    alert(`Score ${score} soumis pour ${selectedApparatus}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-8 p-8"
    >
      <h1 className="text-3xl font-bold mb-6">Notation Juge</h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-sm max-w-lg mx-auto">
          <CardHeader>
            <CardTitle className="text-xl font-medium">Sélection de l’épreuve</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-4">
              {apparatusList.map((app) => (
                <Badge
                  key={app}
                  variant={selectedApparatus === app ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedApparatus(app)}
                >
                  {app}
                </Badge>
              ))}
            </div>

            <input
              type="number"
              placeholder="Score"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <Button onClick={handleSubmit} className="w-full py-3 rounded-xl">
              Soumettre le score
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
