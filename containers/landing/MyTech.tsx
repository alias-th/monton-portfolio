import React from "react";
import aiResearch from "@/assets/undraw/undraw_ai-research-assistant.svg?url";
import Image from "next/image";

function MyTech() {
  return (
    <div className="flex gap-16">
      <div className="max-mobile:hidden w-full max-w-80 flex-1">
        <Image src={aiResearch} width={400} height={300} alt="" />
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <h1 className="text-display-3 text-left">Tech Stack</h1>
        <ul className="flex flex-col gap-3">
          <li className="ml-4 list-disc">
            <h2 className="text-body-2">
              Frontend Mastery:
              <span> </span>
              <span className="text-body-3">
                React (Hooks, Context API), Next.js (SSR/SSG), TypeScript,
                Tailwind CSS.
              </span>
            </h2>
          </li>
          <li className="ml-4 list-disc">
            <h2 className="text-body-2">
              Backend & API: <span> </span>
              <span className="text-body-3">
                Node.js (Fastify, Express), Go, RESTful APIs.
              </span>
            </h2>
          </li>
          <li className="ml-4 list-disc">
            <h2 className="text-body-2">
              Database & Storage: <span> </span>
              <span> </span>
              <span className="text-body-3">
                PostgreSQL (TypeORM), MongoDB, Firebase.
              </span>
            </h2>
          </li>
          <li className="ml-4 list-disc">
            <h2 className="text-body-2">
              DevOps & Tools: <span> </span>
              <span> </span>
              <span className="text-body-3">
                Docker, Google Cloud, Vercel, Git.
              </span>
            </h2>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default MyTech;
