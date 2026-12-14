"use client";

import { Suspense, type ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import SideNav from "../components/SideNav";
import Loading from "./Loading";
import Navbar from "./Navbar";

const AdminLayoutComponent = ({ children }: { children: ReactNode }) => {
  return (
    <SidebarProvider>
      <SideNav />
      <div className="flex min-w-0 flex-1 flex-col min-h-screen">
        <Navbar />
        <Suspense fallback={<Loading />}>
          <main className="flex-1 p-4">
            {children}
          </main>
        </Suspense>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayoutComponent;
