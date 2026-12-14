"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/auth-context";
import FormAuth from "./FormAuth";
import Image from "next/image";
import { roboto } from "@/components/fonts";;

const AuthPage = () => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  return (
    <React.Fragment>
      <Image
        src="/Group.svg"
        alt="Fondo"
        width={500}
        height={300}
        className="fixed top-0 left-0 right-0 bottom-0 z-0 w-full h-full object-cover"
      />
      <div className="flex min-h-screen">
        <div className="z-10 mx-auto flex gap-4  items-center justify-center my-auto md:w-3/5 lg:w-2/5 bg-white/30 rounded-2xl shadow-lg backdrop-blur-sm p-4 md:p-8 lg:p-10">
          <div className="flex flex-col gap-4 justify-center rounded-lg bg-gray-50 shadow-lg p-4 md:p-8 lg:p-10">
            <Image
              src="/logo2.png"
              alt="Logo"
              width={200}
              height={100}
              className="flex self-center object-cover"
            />
            <p
              className={`${roboto.className} text-center text-gray-700  md:leading-normal`}
            >
              Ingrese tus datos para inciar sesión
            </p>
            <div className="flex flex-col gap-4">
              <FormAuth />
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default AuthPage;
