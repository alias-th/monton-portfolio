import Image from "next/image";
import React from "react";

function ProductCard() {
  return (
    <div className="border-grey-100 relative inline-flex h-80 flex-1 cursor-pointer flex-col justify-between rounded border p-4">
      <div className="relative max-h-43 flex-1">
        <Image
          src={"/images/yk-logo.png"}
          alt={""}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="inline-flex flex-1 flex-col gap-2">
        <p className="text-caption-1">category</p>

        <p className="text-caption-2 flex-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure autem,
          illo nemo quas exercitationem
        </p>

        <p className="text-primary">฿2,000</p>
      </div>
    </div>
  );
}

export default ProductCard;
