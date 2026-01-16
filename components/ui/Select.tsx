"use client";
import { Field, Label, Select as SelectHeadless } from "@headlessui/react";
import { motion } from "framer-motion";
import { BsChevronDown } from "react-icons/bs";

type SelectProps = {
  label: string;
  name?: string;
};
function Select({ label, name }: SelectProps) {
  return (
    <Field className={"relative inline-flex h-full w-full items-center gap-2"}>
      <Label>{label}</Label>
      <SelectHeadless
        name={name}
        className="border-grey-100 text-grey-700 h-full flex-1 appearance-none rounded-sm border bg-white px-3 text-sm focus:outline-none"
        defaultValue="active"
      >
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="delayed">Delayed</option>
        <option value="canceled">Canceled</option>
      </SelectHeadless>

      <motion.span
        className="text-grey-500 pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
        animate={{ rotate: 0 }}
        transition={{ duration: 0.2 }}
      >
        <BsChevronDown size={16} />
      </motion.span>
    </Field>
  );
}
export default Select;
