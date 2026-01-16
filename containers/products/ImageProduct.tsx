import Image from "next/image";

function ImageProduct() {
  return (
    <div className="inline-flex max-w-154 flex-1 flex-col gap-6">
      <div className="border-grey-100 inline-flex h-full max-h-116 items-center justify-center rounded border">
        <Image
          src={"/images/yk-logo.png"}
          width={614}
          height={464}
          style={{ objectFit: "cover" }}
          alt="product"
        />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] gap-4">
        <div className="border-grey-100 h-24 rounded border"></div>
        <div className="border-grey-100 h-24 rounded border"></div>
        <div className="border-grey-100 h-24 rounded border"></div>
        <div className="border-grey-100 h-24 rounded border"></div>
        <div className="border-grey-100 h-24 rounded border"></div>
      </div>
    </div>
  );
}

export default ImageProduct;
