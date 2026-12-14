"use client";
import React from "react";
import MenuItems from "./MenuItems";

const NavLinks = () => {
  return (
    <div className="mt-3 mb-10 py-2 leading-10">
      <div className="list-none text-sm font-normal px-3">
          <div className="-mx-2 space-y-4">
            <MenuItems />
        </div>
      </div>
    </div>
  );
};

export default NavLinks;
