import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function MyProjects() {
  const sellerFlow = [
    "Create product (draft)",
    "Add variants (color/size)",
    "Upload images",
    "Publish product",
  ];

  const buyerFlow = [
    "Browse listings",
    "Select variant (color/size)",
    "Add to cart",
    "Place order",
  ];

  const highlighTimeChallenge = [
    "Landing page",
    "Product listing",
    "Create product",
    "Clean API boundaries and documented endpoints (Postman)",
  ];

  const timeChallengeData = {
    link: "https://xsf-fe.vercel.app/",
    github: [
      "https://github.com/alias-th/xsf-fe",
      "https://github.com/alias-th/xsf-be",
    ],
  };

  const maketplaceMVPData = {
    link: "https://marketplace-mvp.vercel.app/",
    github: [""],
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h1 className="text-display-3 text-center">My Projects</h1>
        <p className="text-body-2 text-center">
          Two projects with clear demos and source code, showcasing real
          workflows and engineering decisions.
        </p>
      </div>

      {/* Button tags */}
      <div className="my-4 inline-flex flex-wrap justify-center gap-4">
        <Button variant="primary" className="bg-primary-900!">
          Next.js
        </Button>
        <Button variant="primary" className="bg-primary-700!">
          Tailwind
        </Button>
        <Button variant="primary" className="bg-primary-900!">
          Node.js
        </Button>
        <Button variant="primary" className="bg-primary-900!">
          Go
        </Button>
        <Button variant="primary" className="bg-primary-700!">
          Sqlc
        </Button>
        <Button variant="primary" className="bg-primary-700!">
          Postgresql
        </Button>
      </div>

      {/* Pictures */}
      <div className="max-mobile:grid-cols-1 grid grid-cols-[400px_1fr] gap-4">
        <div className="border-grey-100 flex flex-col gap-4 rounded border p-4">
          <div className="border-grey-100 relative min-h-40 overflow-hidden rounded p-4">
            <Image
              src="/images/project-1.png"
              alt="Project Image 1"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <p className="text-body-3">
              <span className="font-bold">Timed Challenge Project</span>
            </p>
            <p className="text-body-3">
              A compact ecommerce project originally built as a timed take-home
              assignment, then refined with cleaner structure, validation, and
              documentation.
            </p>
            <ul>
              {highlighTimeChallenge.map((item) => (
                <li key={item} className="ml-4 list-disc">
                  <h2 className="text-body-2">
                    <span className="text-body-3">{item}</span>
                  </h2>
                </li>
              ))}
            </ul>
            <div className="my-4 h-px bg-green-100"></div>
            <p>
              Link:{" "}
              <Link href={timeChallengeData.link}>
                <u>{timeChallengeData.link}</u>
              </Link>
            </p>
            <div>
              <p>Github</p>
              <ul className="w-full overflow-x-hidden text-ellipsis">
                {timeChallengeData.github.map((link) => (
                  <li key={link} className="ml-4 list-disc">
                    <Link href={link}>
                      <u>{link}</u>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="border-grey-100 flex min-h-40 flex-col gap-4 rounded border p-4">
          <div className="max-mobile:flex-col inline-flex min-h-40 gap-4">
            <div className="max-mobile:min-h-40 relative flex-1 overflow-hidden rounded">
              <Image
                src="/images/project-2.png"
                alt="Project Image 2"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="bg-grey-50 max-mobile:w-full max-mobile:h-px max-mobile:my-1 h-full w-px"></div>
            <div className="max-mobile:min-h-40 relative flex-1 overflow-hidden rounded">
              <Image
                src="/images/project-3.png"
                alt="Project Image 2"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <p className="text-body-3">
            <span className="font-bold">Marketplace MVP</span> is a marketplace
            prototype where sellers create and manage products (images,
            variants, stock) and buyers browse listings with a variant picker
            (color/size) that resolves to a single variant for ordering.
          </p>
          <div className="inline-flex flex-wrap gap-4 px-4">
            <div className="flex-1">
              <p className="text-body-3 font-bold">Buyer Flow</p>
              <ul>
                {buyerFlow.map((step) => (
                  <li key={step} className="ml-4 list-disc">
                    <h2 className="text-body-2">
                      <span className="text-body-3">{step}</span>
                    </h2>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1">
              <p className="text-body-3 font-bold">Seller Flow</p>
              <ul>
                {sellerFlow.map((step) => (
                  <li key={step} className="ml-4 list-disc">
                    <h2 className="text-body-2">
                      <span className="text-body-3">{step}</span>
                    </h2>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
