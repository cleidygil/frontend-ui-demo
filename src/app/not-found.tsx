// app/not-found.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";
import Image from "next/image";
import { bebas, inter } from "@/components/fonts";
export default function NotFound() {
  return (
    <div>
      <Image
        src="/Group.svg"
        alt="Fondo"
        width={500}
        height={300}
        className="fixed top-0 left-0 right-0 bottom-0 z-0 w-full h-full object-cover"
      />
      <div className="grid min-h-screen place-items-center">
        <div className="z-10 m-auto self-center flex  items-center justify-center bg-white/30 max-w-screen max-h-screen rounded-2xl shadow-lg backdrop-blur-sm p-4 md:p-10 lg:p-16">
          <div className="flex flex-col gap-4 justify-center rounded-lg bg-gray-50 shadow-lg p-4 md:p-10 lg:p-14">
            <Image
              src="/logo2.png"
              alt="Logo"
              width={150}
              height={100}
              className="flex self-center  object-cover"
            />
            <div className="flex flex-col justify-center items-center sapce-y-4">
              <p
                className={`${bebas.className} text-gray-700 text-6xl md:leading-normal`}
              >
                404 - Page Not Found
              </p>
              <p
                className={`${inter.className} text-gray-700 text-lg md:leading-normal`}
              >
                Lo sentimos, la página que buscas no existe.
              </p>
              <Button asChild className="mt-6">
                <Link href="/">Volver al inicio</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}
