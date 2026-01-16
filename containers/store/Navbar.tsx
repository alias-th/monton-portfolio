"use client";
import Button from "@/components/ui/Button";
// import { Input } from "@/components/ui/Input";
import Image from "next/image";
import { BsCart, BsHeart, BsPerson } from "react-icons/bs";

function Navbar() {
  return (
    <nav className="flex flex-1 flex-col border-b border-[rgba(0,0,0,0.20)]">
      <div className="layout-container bg-accent-100 inline-flex flex-wrap items-center justify-between gap-x-4">
        <Image src={"/images/yk-logo.png"} width={80} height={80} alt={""} />
        {/* <div className="text-body-3 text-foreground inline-flex min-h-12 w-full max-w-40 flex-wrap justify-between gap-2">
          <Button>
            <p className="text-body-sm font-normal">Home</p>
          </Button>
          <Button>
            <p className="text-body-sm font-normal">Store</p>
          </Button>
          <Button>
            <p className="text-body-sm font-normal">Seller</p>
          </Button>
        </div> */}
        <div className="text-foreground inline-flex h-12 w-full max-w-24 min-w-fit justify-between">
          <Button>
            <BsCart size={"18px"} />
          </Button>
          <Button>
            <BsHeart size={"18px"} />
          </Button>
          <Button>
            <BsPerson size={"18px"} />
          </Button>
        </div>
      </div>
      {/* <div className="bg-grey-50">
        <div className="layout-container flex min-h-20 flex-wrap items-center justify-between">
          <div className="inline-flex flex-wrap items-center">
            <Button className="min-h-12 pr-4">
              <p className="text-grey-600 text-body-3">All Category</p>
            </Button>
            <Button className="min-h-12 pr-4">
              <p className="text-grey-600 text-body-3">Track Order</p>
            </Button>
            <Button className="min-h-12 pr-4">
              <p className="text-grey-600 text-body-3">Compare</p>
            </Button>
            <Button className="min-h-12 pr-4">
              <p className="text-grey-600 text-body-3">Customer Support</p>
            </Button>
            <Button className="min-h-12 pr-4">
              <p className="text-grey-600 text-body-3">Need Help</p>
            </Button>
          </div>
        </div>
      </div> */}
    </nav>
  );
}

export default Navbar;
