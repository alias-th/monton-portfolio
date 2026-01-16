"use client";
import React from "react";
import { BsGithub } from "react-icons/bs";

function Header() {
  return (
    <header className="bg-primary-700 border-secondary-300 flex min-h-13 flex-1 border-b">
      <div className="layout-container inline-flex flex-wrap items-center justify-between gap-4 py-4">
        <p className="text-caption-1 max-mobile:text-xl text-white">
          Welcome to Yaai kaii online store.
        </p>
        <div className="inline-flex w-full max-w-fit">
          <div className="inline-flex items-center gap-4 text-white">
            <BsGithub />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
