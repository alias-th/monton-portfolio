import DualThumbRange from "@/components/ui/DualThumbRange";
import Radio from "@/components/ui/Radio";

const options = [
  "All Price",
  "Under ฿200",
  "฿200 - ฿500",
  "฿500 - ฿1000",
  "Over ฿1000",
];

function PriceRange() {
  return (
    <div className="inline-flex flex-col gap-4">
      <h1 className="text-body-5 font-normal">Price Range</h1>
      <DualThumbRange />
      <Radio options={options} />
    </div>
  );
}

export default PriceRange;
