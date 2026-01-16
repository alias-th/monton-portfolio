import Image from "next/image";
import React from "react";
import { options } from "./Category";
import Button from "@/components/ui/Button";

function Footer() {
  return (
    <footer className="bg-primary-900 py-15 text-white">
      <div className="layout-container grid max-w-240 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        <div className="inline-flex flex-col gap-2">
          <p className="text-caption-1 font-bold">CONTACT</p>
          <p className="text-caption-2 text-grey-400">Monton onnom</p>
          <p className="text-caption-2 text-grey-400">monton.onnom@gmail.com</p>
        </div>
        <div className="inline-flex flex-col gap-2">
          <p className="text-caption-1 font-bold">TOP CATEGORY</p>
          {options.map((i) => {
            return (
              <p key={i} className="text-caption-2 text-grey-400">
                {i}
              </p>
            );
          })}
        </div>
        <div className="inline-flex flex-col gap-2">
          <p className="text-caption-1 font-bold">QUICK LINKS</p>
          {options.map((i) => {
            return (
              <p key={i} className="text-caption-2 text-grey-400">
                {i}
              </p>
            );
          })}
        </div>
        <div className="inline-flex flex-col gap-2">
          <p className="text-caption-1 font-bold">POPULAR TAG</p>
          <div className="inline-flex max-w-60 flex-wrap gap-1">
            {options.map((i) => {
              return (
                <Button
                  key={i}
                  className="w-fit border-[0.5px] border-green-50 p-1"
                >
                  <p className="text-caption-2 text-grey-400">{i}</p>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
