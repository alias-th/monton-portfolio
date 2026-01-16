"use client";

import Button from "@/components/ui/Button";
import dynamic from "next/dynamic";

const SelectNoSSR = dynamic(() => import("react-select"), { ssr: false });

const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
function ProductDetail() {
  return (
    <div className="flex max-w-162 flex-1 flex-col gap-6">
      <div className="inline-flex flex-col gap-4">
        <h1 className="text-heading-2 font-normal">
          2020 Apple MacBook Pro with Apple M1 Chip (13-inch, 8GB RAM, 256GB SSD
          Storage) - Space Gray
        </h1>
        <div className="inline-flex flex-1 flex-wrap gap-2">
          <div className="w-full max-w-78">Sku: A264671</div>
          <div className="w-full max-w-78">Availability: In Stock</div>
          <div className="w-full max-w-78">Brand: Apple</div>
          <div className="w-full max-w-78">Category: Electronics Devices</div>
        </div>
      </div>
      <div>
        <h1 className="text-heading-1">฿1500</h1>
      </div>
      <div className="bg-grey-100 h-px"></div>
      <div className="max-mobile:grid-cols-1 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
        <SelectNoSSR options={options} />
        <SelectNoSSR options={options} />
        <SelectNoSSR options={options} />
        <SelectNoSSR options={options} />
      </div>
      <div className="max-tablet:grid-cols-1 grid grid-cols-[164px_1fr_164px] gap-4">
        <Button className="border-grey-100 h-14 w-full border">1</Button>
        <Button className="border-grey-100 max-mobile:min-w-0 h-14 w-full min-w-3xs border">
          2
        </Button>
        <Button className="border-grey-100 h-14 w-full border">3</Button>
      </div>
    </div>
  );
}

export default ProductDetail;
