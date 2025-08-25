"use client";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { User, Search, Plus, Filter } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

// Exemple de gymnastes
const gymnasts = [
  { id: 1, name: "Emma Dubois", club: "Gymnastic Club Paris", category: "Senior Féminin", level: "Élite", age: 18, events: ["Sol", "Saut", "Barres", "Poutre"], status: "Inscrite" },
  { id: 2, name: "Lucas Martin", club: "AS Marseille Gym", category: "Junior Masculin", level: "National", age: 16, events: ["Sol", "Cheval d'arçons", "Anneaux", "Saut", "Barres", "Barre fixe"], status: "Inscrite" },
  { id: 3, name: "Léa Moreau", club: "Gymnastic Club Lyon", category: "Cadette", level: "Régional", age: 14, events: ["Sol", "Saut", "Barres", "Poutre"], status: "En attente" },
  { id: 4, name: "Antoine Rousseau", club: "Club Gym Toulouse", category: "Senior Masculin", level: "Élite", age: 22, events: ["Sol", "Cheval d'arçons", "Anneaux", "Saut", "Barres", "Barre fixe"], status: "Inscrite" }
];

export default function AdminAthletesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredGymnasts = gymnasts.filter(g => 
    (g.name.toLowerCase().includes(searchTerm.toLowerCase()) || g.club.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterCategory === "all" || g.category === filterCategory)
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestion des gymnastes</h1>
          <p className="text-muted-foreground">Gérez les inscriptions et informations des gymnastes</p>
        </div>
        <Button className="flex items-center shadow-md hover:scale-105 transition-transform">
          <Plus className="w-4 h-4 mr-2" />
          Inscrire un gymnaste
        </Button>
      </div>

      {/* Filtres */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Rechercher par nom ou club..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 shadow-sm"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[200px] shadow-sm">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Catégorie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les catégories</SelectItem>
            <SelectItem value="Senior Féminin">Senior Féminin</SelectItem>
            <SelectItem value="Senior Masculin">Senior Masculin</SelectItem>
            <SelectItem value="Junior Masculin">Junior Masculin</SelectItem>
            <SelectItem value="Cadette">Cadette</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Liste des gymnastes */}
      <div className="grid gap-4">
        {filteredGymnasts.map((gymnast, index) => (
          <motion.div key={gymnast.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.02 }}>
            <Card className="hover:shadow-2xl transition-all rounded-2xl border border-gray-100 bg-white/80 backdrop-blur">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shadow-inner">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{gymnast.name}</h3>
                      <p className="text-sm text-muted-foreground">{gymnast.club}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm font-medium">{gymnast.category}</p>
                      <p className="text-xs text-muted-foreground">Niveau {gymnast.level}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{gymnast.age} ans</p>
                      <p className="text-xs text-muted-foreground">{gymnast.events.length} épreuves</p>
                    </div>
                    <Badge
                      variant={gymnast.status === "Inscrite" ? "default" : "secondary"}
                      className={`px-3 py-1 rounded-full shadow-sm ${gymnast.status === "Inscrite" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-700"}`}
                    >
                      {gymnast.status}
                    </Badge>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <p className="text-xs text-muted-foreground mb-2">Épreuves :</p>
                  <div className="flex flex-wrap gap-2">
                    {gymnast.events.map((event, i) => (
                      <Badge key={i} variant="outline" className="text-xs px-2 py-1 rounded-lg">{event}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
