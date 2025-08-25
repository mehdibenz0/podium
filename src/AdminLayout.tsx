import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Users, Medal, UserCheck, Scale, Eye, Settings, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./components/ui/button"; // ton composant Button
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider } from "./components/ui/sidebar";

const menuItems = [
  { id: "dashboard", label: "Tableau de bord", icon: Trophy, path: "/admin/competitions" },
  { id: "gymnasts", label: "Gymnastes", icon: Users, path: "/admin/athletes" },
  { id: "competitions", label: "Compétitions", icon: Medal, path: "/admin/competitions" },
  { id: "judges", label: "Juges", icon: UserCheck, path: "/admin/assign-judges" },
  { id: "scoring", label: "Notation", icon: Scale, path: "/admin/results" },
  { id: "results", label: "Résultats", icon: Eye, path: "/admin/category-results" },
  { id: "administration", label: "Administration", icon: Settings, path: "/admin/competitions" },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const navigate = useNavigate();

  const handlePageChange = (id: string, path: string) => {
    setCurrentPage(id);
    navigate(path);
  };

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
      <div className="flex min-h-screen w-full bg-gray-50">
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative"
            >
              <Sidebar className="w-80 shadow-xl border-r-0">
                <SidebarHeader className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold text-primary">GymnasticsManager</h1>
                      <p className="text-base text-muted-foreground mt-2">Système de gestion</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSidebarOpen(false)}
                      className="h-10 w-10 p-0 hover:bg-white/50 rounded-xl transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                  </div>
                </SidebarHeader>

                <SidebarContent className="p-6 bg-white/80 backdrop-blur-sm">
                  <SidebarMenu className="space-y-3">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <SidebarMenuItem>
                          <SidebarMenuButton
                            onClick={() => handlePageChange(item.id, item.path)}
                            className={`w-full h-16 text-base px-6 rounded-xl transition-all hover:scale-[1.02] ${
                              currentPage === item.id 
                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" 
                                : "hover:bg-accent hover:text-accent-foreground hover:shadow-md"
                            }`}
                          >
                            <item.icon className="w-6 h-6" />
                            <span className="ml-4">{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      </motion.div>
                    ))}
                  </SidebarMenu>
                </SidebarContent>
              </Sidebar>
            </motion.div>
          )}
        </AnimatePresence>

        <main className={`flex-1 transition-all duration-300`}>
          <header className="bg-white border-b border-border p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center">
              {!sidebarOpen && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(true)}
                    className="h-12 w-12 p-0 mr-4 hover:bg-accent rounded-xl transition-all hover:scale-110"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </motion.div>
              )}
              <h2 className="text-xl font-medium">
                {menuItems.find(item => item.id === currentPage)?.label || "Tableau de bord"}
              </h2>
            </div>
          </header>

          <div className="p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
