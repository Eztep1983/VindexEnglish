"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, User, Trophy, LogIn, LayoutDashboard, Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Componente del Logo Vindex Oficial (Águila con Estrellas)
const VindexLogo = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white">
    <path d="M50 25L54 40H68L56 48L60 62L50 53L40 62L44 48L32 40H46L50 25Z" fill="currentColor" />
    <path d="M20 50C20 33.4 33.4 20 50 20C66.6 20 80 33.4 80 50C80 66.6 66.6 80 50 80C33.4 80 20 66.6 20 50ZM50 22C34.5 22 22 34.5 22 50C22 65.5 34.5 78 50 78C65.5 78 78 65.5 78 50C78 34.5 65.5 22 50 22Z" fill="currentColor" fillOpacity="0.5" />
    <path d="M35 45Q15 35 10 60Q25 55 35 45Z" fill="currentColor" />
    <path d="M65 45Q85 35 90 60Q75 55 65 45Z" fill="currentColor" />
  </svg>
);

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Cambiado a true para mostrar a Esteban por defecto
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Inicio", icon: BookOpen },
    { href: "/stories", label: "Historias", icon: Library },
    { href: "/dashboard", label: "Mi Progreso", icon: LayoutDashboard },
  ];

  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm shadow-primary/20 p-1">
            <VindexLogo />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary font-headline hidden sm:inline">Vindex English</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-slate-600 hover:text-primary hover:bg-slate-50"
                )}
              >
                <link.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-slate-400")} />
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full border-2 border-accent/20 p-0 overflow-hidden hover:border-accent transition-colors">
                  <Avatar className="h-full w-full">
                    <AvatarImage src="https://picsum.photos/seed/esteban-vindex/100/100" alt="Esteban" />
                    <AvatarFallback className="bg-primary/5 text-primary font-bold">ES</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mt-2" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold leading-none">Esteban</p>
                    <p className="text-xs leading-none text-muted-foreground">Nivel: A1 Principiante</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer">
                    <Trophy className="mr-2 h-4 w-4 text-accent" />
                    <span>Estadísticas y Logros</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4 text-primary" />
                    <span>Mi Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => setIsLoggedIn(false)}
                  className="text-destructive focus:text-destructive cursor-pointer font-bold"
                >
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              onClick={() => setIsLoggedIn(true)} 
              className="gap-2 bg-primary hover:bg-primary/90 rounded-full px-6 h-10 shadow-md shadow-primary/20 font-bold"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden xs:inline">Entrar con Google</span>
              <span className="xs:hidden">Entrar</span>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
