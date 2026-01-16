"use client";
import Link from "next/link";

function Navbar() {
  return (
    <div className="max-mobile:px-4 h-full min-h-10">
      <ul className="flex flex-row flex-wrap items-center justify-center gap-4 py-6">
        <li>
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
        <li>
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
        <li>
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
        <li>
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
      <div className="h-px bg-gray-300"></div>
    </div>
  );
}

export default Navbar;
