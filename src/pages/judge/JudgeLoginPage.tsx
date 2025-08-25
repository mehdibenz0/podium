"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { motion } from "motion/react";

export default function JudgeLoginPage() {
  const [judgeId, setJudgeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert(`Login pour Juge ID: ${judgeId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center items-center min-h-[70vh]"
    >
      <Card className="w-full max-w-md rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="pb-4 text-center">
          <CardTitle className="text-2xl font-bold">Connexion Juge</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col space-y-4">
            <input
              type="text"
              placeholder="ID Juge"
              value={judgeId}
              onChange={(e) => setJudgeId(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <Button onClick={handleLogin} className="w-full py-3 rounded-xl">
              Se connecter
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
