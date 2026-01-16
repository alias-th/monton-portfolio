import Button from "@/components/ui/Button";
import React from "react";

const options = [
  "All",
  "Clothes",
  "Electronics",
  "Furniture",
  "Toys",
  "Others",
];
function Tag() {
  return (
    <div className="inline-flex flex-col gap-4">
      <h1 className="text-body-5 font-normal">Category</h1>
      <div className="inline-flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option}
            className="border-grey-100 rounded-xs border px-3 py-px"
          >
            <p className="text-body-3 text-grey-700">{option}</p>
          </Button>
        ))}
      </div>
    </div>
  );
}

export default Tag;
