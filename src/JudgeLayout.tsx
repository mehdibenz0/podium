import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider } from "./components/ui/sidebar";
import { Button } from "./components/ui/button";
import { Menu, X, ChevronLeft, ChevronRight, Scale, Users } from "lucide-react";

const menuItems = [
  { id: "login", label: "Connexion", icon: Users, path: "/judge/login" },
  { id: "scoring", label: "Notation", icon: Scale, path: "/judge/scoring/1" }, // /1 par défaut
];

export default function JudgeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
      <div className="flex min-h-screen w-full bg-gray-50">
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.div
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative"
            >
              <Sidebar className="w-72 shadow-xl border-r-0">
                <SidebarHeader className="p-6 bg-blue-50">
                  <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">Juge Panel</h1>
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

                <SidebarContent className="p-4 bg-white/80 backdrop-blur-sm">
                  <SidebarMenu className="space-y-2">
                    {menuItems.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => navigate(item.path)}
                          className={`w-full h-14 px-4 rounded-lg flex items-center space-x-3 transition-all ${
                            location.pathname === item.path
                              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                              : "hover:bg-accent hover:text-accent-foreground hover:shadow-md"
                          }`}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarContent>
              </Sidebar>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-1 transition-all duration-300">
          <header className="bg-white border-b border-gray-200 p-6 flex items-center justify-between shadow-sm">
            {!sidebarOpen && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="h-12 w-12 p-0 mr-4 hover:bg-accent rounded-xl transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            )}
            <h2 className="text-xl font-medium">
              {menuItems.find((item) => location.pathname.includes(item.id))?.label || "Juge Panel"}
            </h2>
          </header>

          <div className="p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
