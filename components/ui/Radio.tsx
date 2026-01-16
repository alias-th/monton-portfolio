"use client";
import {
  Field,
  Label,
  Radio as RadioHeadless,
  RadioGroup,
} from "@headlessui/react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { useState } from "react";

type Props = {
  options?: string[];
};

function Radio({ options }: Props) {
  const [selected, setSelected] = useState(options?.[0] ?? "");

  return (
    <RadioGroup
      value={selected}
      onChange={setSelected}
      aria-label="Radio"
      className="flex flex-col gap-3"
    >
      {options?.map((option) => {
        const checked = option === selected;

        return (
          <Field key={option} className="flex items-center gap-2">
            <RadioHeadless
              value={option}
              className="group border-grey-100 flex size-5 items-center justify-center rounded-full border-2 bg-white transition-colors data-checked:border-orange-500"
            >
              <motion.span
                initial={false}
                animate={{
                  scale: checked ? 1 : 0,
                  opacity: checked ? 1 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="size-3 rounded-full bg-orange-500"
              />
            </RadioHeadless>

            <Label
              className={clsx(
                "text-body-3 transition-colors",
                checked ? "text-foreground" : "text-grey-500",
              )}
            >
              {option}
            </Label>
          </Field>
        );
      })}
    </RadioGroup>
  );
}

export default Radio;
