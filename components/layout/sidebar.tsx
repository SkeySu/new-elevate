"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut, FileText, Upload, Download, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearAuthUser } from "@/lib/auth";
import { AuthUser } from "@/lib/auth";

interface SidebarProps {
  user: AuthUser | null;
}

export function Sidebar({ user }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    clearAuthUser();
    router.push("/login");
  };

  const menuItems = [
    {
      label: "Registros",
      href: "/dashboard/registros",
      icon: FileText,
      roles: ["AGENT", "ADMIN"],
    },
    {
      label: "Subir Archivo",
      href: "/dashboard/subir-archivo",
      icon: Upload,
      roles: ["ADMIN"],
    },
    {
      label: "Descargar Registros",
      href: "/dashboard/descargar-registros",
      icon: Download,
      roles: ["ADMIN"],
    },
    {
      label: "Asignación",
      href: "/dashboard/asignacion",
      icon: Users,
      roles: ["ADMIN"],
    },
  ];

  const visibleItems = menuItems.filter((item) =>
    item.roles.includes(user?.role || "AGENT")
  );

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen flex flex-col border-r border-slate-700">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-tight">📞 Elevate</h1>
        <p className="text-xs text-slate-400 mt-2">Call Center Manager</p>
      </div>

      {/* User Info */}
      {user && (
        <div className="px-6 py-4 border-b border-slate-700">
          <p className="text-sm font-semibold text-slate-100">{user.name}</p>
          <p className="text-xs text-slate-400">{user.email}</p>
          <span className="inline-block mt-2 px-2 py-1 rounded text-xs font-medium bg-slate-700 text-slate-200">
            {user.role === "ADMIN" ? "Administrador" : "Agente"}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <Button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
        >
          <LogOut size={18} />
          Cerrar Sesión
        </Button>
      </div>
    </aside>
  );
}
