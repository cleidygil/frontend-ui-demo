import React from "react";
import Image from "next/image";
import { bebas, inter } from "@/components/fonts";;

const NotFound = () => {
  return (
    <div>
      <Image
        src="/Group.svg"
        alt="Fondo"
        width={500}
        height={300}
        className="fixed top-0 left-0 right-0 bottom-0 z-0 w-full h-full object-cover"
      />
      <div className="flex min-w-screen h-screen mx-auto">
        <div className="z-10 m-auto self-center flex gap-4  items-center justify-center bg-white/30 rounded-2xl shadow-lg backdrop-blur-sm p-4 md:p-10 lg:p-16">
          <div className="flex flex-col gap-4 justify-center rounded-lg bg-gray-50 shadow-lg p-4 md:p-10 lg:p-14">
            <Image
              src="/public/logo2.png"
              alt="Logo"
              width={200}
              height={200}
              className="flex self-center  object-cover"
            />
            <div className="flex flex-col justify-center items-center">
              <h1
                className={`${bebas.className} text-gray-700 text-5xl md:leading-normal`}
              >
                404 - Page Not Found
              </h1>
              <p
                className={`${inter.className} text-gray-700 text-lg md:leading-normal`}
              >
                Lo sentimos, la página que buscas no existe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
