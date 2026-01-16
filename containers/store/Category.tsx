import Radio from "@/components/ui/Radio";

export const options = [
  "Electronics Devices",
  "Computer & Laptop",
  "Computer Accessories",
  "SmartPhone",
  "Headphone",
  "Mobile Accessories",
  "Gaming Console",
  "Camera & Photo",
];

function Category() {
  return (
    <div className="inline-flex flex-col gap-4">
      <h1 className="text-body-5 font-normal">Category</h1>
      <Radio options={options} />
    </div>
  );
}

export default Category;
