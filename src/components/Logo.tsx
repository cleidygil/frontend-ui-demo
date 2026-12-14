import React from "react";
import Image from "next/image";
const Logo = () => {
  return (
    <React.Fragment>
      <Image
        src="/logo2.png"
        alt="Logo"
        width={100}
        height={100}
        className="flex self-center  object-cover"
      />
    </React.Fragment>
  );
};

export default Logo;
