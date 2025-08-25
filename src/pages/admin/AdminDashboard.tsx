"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Users, Trophy, Scale, Calendar, CheckCircle, Eye } from "lucide-react";
import { motion } from "motion/react";

// Statistiques principales
const stats = [
  { title: "Gymnastes inscrits", value: "124", icon: Users, color: "from-blue-500 to-cyan-400" },
  { title: "Compétitions actives", value: "3", icon: Trophy, color: "from-purple-500 to-pink-400" },
  { title: "Juges connectés", value: "8/12", icon: Scale, color: "from-green-500 to-emerald-400" },
  { title: "Épreuves aujourd'hui", value: "6", icon: Calendar, color: "from-orange-500 to-yellow-400" },
];

// Activités récentes
const recentActivities = [
  { action: "Nouvelle inscription", gymnast: "Emma Dubois", category: "Senior Féminin", time: "Il y a 15min" },
  { action: "Score soumis", gymnast: "Lucas Martin", apparatus: "Sol", score: "14.250", time: "Il y a 22min" },
  { action: "Juge connecté", judge: "Marie Dupont", specialty: "Barres", time: "Il y a 35min" },
  { action: "Rotation terminée", group: "Groupe A", apparatus: "Poutre", time: "Il y a 1h" },
];

// Actions rapides
const quickActions = [
  { title: "Inscrire un gymnaste", desc: "Ajouter un nouveau gymnaste à une compétition", icon: Users, color: "text-blue-500" },
  { title: "Démarrer notation", desc: "Accéder à l'interface de notation pour juges", icon: Scale, color: "text-green-500" },
  { title: "Voir résultats", desc: "Consulter les classements en temps réel", icon: Eye, color: "text-purple-500" },
];

export default function AdminDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Statistiques */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className={`relative rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-sm h-36`}>
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color}`} />
              <CardHeader className="flex flex-row items-center justify-between pb-3 pt-6">
                <CardTitle className="text-base font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-7 w-7 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Activités récentes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-3 text-xl">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <span>Activités récentes</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Badge variant="outline" className="text-sm px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 border-none">
                        {activity.action}
                      </Badge>
                      <span className="font-medium text-base">{activity.gymnast || activity.judge || activity.group}</span>
                    </div>
                    <p className="text-base text-muted-foreground">
                      {activity.category || activity.apparatus || activity.specialty}
                      {activity.score && ` - Score: ${activity.score}`}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground ml-4">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Actions rapides */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {quickActions.map((action, index) => (
          <motion.div 
            key={index} 
            whileHover={{ scale: 1.03 }} 
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 rounded-2xl border-0 bg-white/90 backdrop-blur-sm h-44">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-lg">
                  <action.icon className={`h-7 w-7 ${action.color}`} />
                  <span>{action.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground leading-relaxed">{action.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
