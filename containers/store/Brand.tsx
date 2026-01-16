"use client";
import Checkbox from "@/components/ui/Checkbox";

function Brand() {
  return (
    <div className="inline-flex flex-col gap-4">
      <h1 className="text-body-5 font-normal">Popular Brands</h1>
      <div className="inline-flex flex-wrap gap-4">
        <Checkbox />
        <Checkbox />
        <Checkbox />
        <Checkbox />
      </div>
    </div>
  );
}

export default Brand;
