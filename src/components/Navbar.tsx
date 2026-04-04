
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

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm shadow-primary/20">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary font-headline">Vindex English</span>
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
                    <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User" />
                    <AvatarFallback className="bg-primary/5 text-primary font-bold">JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mt-2" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold leading-none">Jane Doe</p>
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
              Entrar con Google
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
