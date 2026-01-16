import React from "react";
import Tag from "./Tag";
import Brand from "./Brand";
import PriceRange from "./PriceRange";
import Category from "./Category";

function Sidebar() {
  return (
    <div className="flex max-w-78 flex-1 flex-col gap-6">
      <Category />
      <div className="bg-grey-100 h-px"></div>
      <PriceRange />
      <div className="bg-grey-100 h-px"></div>
      <Brand />
      <div className="bg-grey-100 h-px"></div>
      <Tag />
    </div>
  );
}

export default Sidebar;
