import React from "react";
import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "./PublicLayout";
import JudgeLayout from "./JudgeLayout";
import AdminLayout from "./AdminLayout";

// Pages publiques
function HomePage() { return <div>🏠 Page d'accueil</div>; }
function CompetitionsPage() { return <div>🏆 Page compétitions</div>; }
function CompetitionDetailPage() { return <div>📋 Détails compétition</div>; }
function CompetitionSchedulePage() { return <div>🗓️ Planning compétition</div>; }
function CompetitionLivePage() { return <div>🔴 Compétition en direct</div>; }
function CompetitionResultsPage() { return <div>🥇 Résultats compétition</div>; }
function CompetitionCategoryPage() { return <div>📊 Catégorie compétition</div>; }
function AthletePage() { return <div>👤 Page athlète</div>; }

// Pages juge
import JudgeLoginPage from "./pages/judge/JudgeLoginPage";
import JudgeScoringPage from "./pages/judge/JudgeScoringPage";


// Pages admin
import AdminDashboardPage from "./pages/admin/AdminDashboard"; // <-- ton dashboard
import AdminAthletesPage from "./pages/admin/AdminAthletesPage";
function AdminNewCompetitionPage() { return <div>➕ Nouvelle Compétition</div>; }
function AdminEditCompetitionPage() { return <div>✏️ Modifier Compétition</div>; }


function AdminSchedulePage() { return <div>🗓️ Admin Planning</div>; }
function AdminAssignJudgesPage() { return <div>⚖️ Assignation Juges</div>; }
function AdminResultsPage() { return <div>📊 Admin Résultats</div>; }
function AdminCategoryResultsPage() { return <div>📈 Admin Résultats Catégorie</div>; }

export default function App() {
  return (
    <Routes>
      {/* Layout public */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="competitions" element={<CompetitionsPage />} />
        <Route path="competitions/:id" element={<CompetitionDetailPage />} />
        <Route path="competitions/:id/schedule" element={<CompetitionSchedulePage />} />
        <Route path="competitions/:id/live" element={<CompetitionLivePage />} />
        <Route path="competitions/:id/results" element={<CompetitionResultsPage />} />
        <Route path="competitions/category/:id" element={<CompetitionCategoryPage />} />
        <Route path="athletes/:id" element={<AthletePage />} />
      </Route>

      {/* Layout juge */}
      <Route path="judge" element={<JudgeLayout />}>
        <Route path="login" element={<JudgeLoginPage />} />
        <Route path="scoring/:id" element={<JudgeScoringPage />} />
        {/* Optionnel : redirection par défaut vers login */}
        <Route index element={<JudgeLoginPage />} />
      </Route>


      {/* Layout admin */}
      <Route path="admin" element={<AdminLayout />}>
        <Route path="competitions" element={<AdminDashboardPage />} /> {/* <-- Dashboard ici */}
        <Route path="competitions/new" element={<AdminNewCompetitionPage />} />
        <Route path="competitions/edit/:id" element={<AdminEditCompetitionPage />} />
        <Route path="athletes" element={<AdminAthletesPage />} />
        <Route path="schedule" element={<AdminSchedulePage />} />
        <Route path="assign-judges" element={<AdminAssignJudgesPage />} />
        <Route path="results" element={<AdminResultsPage />} />
        <Route path="category-results" element={<AdminCategoryResultsPage />} />
      </Route>
    </Routes>
  );
}
