import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import ProductCard from "@/components/ui/ProductCard";
import Select from "@/components/ui/Select";

function Product() {
  return (
    <div className="flex h-full flex-1 flex-col gap-4">
      <div className="inline-flex h-full flex-wrap items-center justify-between gap-4">
        <div className="max-tablet:max-w-full h-11 w-full max-w-106">
          <Input placeholder="Search for anything..." variant="primary" />
        </div>
        <div className="max-tablet:max-w-full h-11 w-full max-w-60">
          <Select label="Sort by:" />
        </div>
      </div>
      <div className="bg-grey-50 flex min-h-11 items-center justify-between rounded px-4">
        <div className="inline-flex gap-4">
          <p>Active Filter:</p>
          <p>1</p>
          <p>2</p>
        </div>
        <div></div>
      </div>
      <div className="max-mobile:grid-cols-1 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
      <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-4">
        <Button className="h-10 w-10" variant="pagination">
          <p className="text-body-3">1</p>
        </Button>
        <Button className="h-10 w-10" variant="pagination">
          <p className="text-body-3">2</p>
        </Button>
        <Button className="h-10 w-10" variant="pagination">
          <p className="text-body-3">3</p>
        </Button>
        <Button className="h-10 w-10" variant="pagination">
          <p className="text-body-3">4</p>
        </Button>
      </div>
    </div>
  );
}

export default Product;
