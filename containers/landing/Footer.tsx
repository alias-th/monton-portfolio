"use client";
import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <div className="bg-primary-900 max-mobile:px-4 mt-40 min-h-20">
      <ul className="flex flex-row flex-wrap items-center justify-center gap-4 py-6 text-white">
        <li className="max-w-fit">
          <Link
            href="#home"
            onClick={() => {
              document
                .getElementById("home")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Home
          </Link>
        </li>
        <li className="max-w-fit">
          <Link
            href="#tech"
            onClick={() => {
              document
                .getElementById("tech")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            My Tech
          </Link>
        </li>
        <li className="max-w-fit">
          <Link
            href="#projects"
            onClick={() => {
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            My Projects
          </Link>
        </li>
        <li className="max-w-fit">
          <Link
            href="#contact"
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Contact Me
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Footer;
