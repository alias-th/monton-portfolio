"use client";
import undrawWebShopping from "@/assets/undraw/undraw_writing-online.svg?url";
import Image from "next/image";
import Button from "@/components/ui/Button";

function Hero() {
  return (
    <div className="relative mt-15 flex h-full max-h-138.5 w-full items-center justify-between">
      <div className="max-mobile-lg:max-w-full flex w-full max-w-158 flex-col gap-4">
        <div className="max-mobile:gap-2 inline-flex flex-col gap-2">
          <p className="text-body-1">Monton Onnom</p>
          <h1 className="text-display-2">
            Fullstack Developer
            <p className="max-mobile:text-left text-right">
              (Next.js, Node.js, Go)
            </p>
          </h1>
          <p className="text-body-3">
            I am a Developer who loves solving hard problems with elegant
            solutions. With a strong focus on performance and maintainability, I
            build web applications that are ready to scale.
          </p>
        </div>
        <div className="inline-flex flex-wrap gap-4">
          <Button
            variant="secondary"
            className="text-accent-400 max-mobile:max-w-full h-fit w-full max-w-45"
            onClick={() => {
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <p className="text-body-2 font-medium">View My Projects</p>
          </Button>
          <a href="/monton_resume.pdf" download>
            <Button
              variant="primary"
              className="text-accent-400 max-mobile:max-w-full h-fit w-full max-w-47.5"
            >
              <p className="text-body-2 font-medium">Download Resume</p>
            </Button>
          </a>
        </div>
      </div>
      <div className="max-tablet:w-80 max-mobile-lg:hidden absolute top-0 right-0 -z-10 h-80 w-100">
        <Image src={undrawWebShopping} alt="Web Shopping Illustration" fill />
        <div className="absolute top-0 -left-10 -z-10 h-80 w-full max-w-100">
          {/* <Image src={vector1} alt="Vector Decoration" fill /> */}
        </div>
      </div>
    </div>
  );
}

export default Hero;
