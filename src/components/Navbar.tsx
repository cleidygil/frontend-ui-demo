"use client";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/context/auth-context";
import { useRouter } from "next/navigation";
import { LuUser } from "react-icons/lu";
import RateNav from "./RateNav";
import Breadcrumb from "./Breadcrumb";
import Link from "next/link";
import { AppMenu } from "@/app/config/menu";

const Navbar = () => {
  const { logout, user } = useAuth();
  const router = useRouter();
  const [userName, setUserName] = useState<string>("Usuario");
  const [isScrolled, setIsScrolled] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  useEffect(() => {
    if (user) {
      setUserName(user.name || "Usuario");
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full">
      <div
        className={`flex items-center justify-between p-4 w-full text-neutral-700 dark:text-white transition-all duration-300 ${
          isScrolled
            ? "shadow-sm bg-white/80 backdrop-blur-md dark:bg-neutral-950/80"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center space-x-2">
          <SidebarTrigger />
          <Breadcrumb menus={AppMenu} />
        </div>
        <div className="text-lg font-semibold">
          <RateNav />
        </div>
        <div className="space-x-4 justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-lime-600 text-white">
                  <LuUser className="h-8 w-8  " aria-hidden="true" />
                </div>
                <span className="md:text-lg font-semibold">{userName}</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {user?.name}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings">Mi Cuenta</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                Cerrar Sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
