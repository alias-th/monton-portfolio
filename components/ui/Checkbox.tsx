import { Checkbox as CheckboxHeadless, Field, Label } from "@headlessui/react";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { useState } from "react";

export default function Checkbox() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Field className="flex cursor-pointer items-center gap-2">
      <motion.div
        animate={{
          scale: enabled ? 1.1 : 1,
          backgroundColor: enabled ? "#f97316" : "#ffffff",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="rounded"
      >
        <CheckboxHeadless
          checked={enabled}
          onChange={setEnabled}
          className="group border-grey-100 flex size-4 items-center justify-center rounded border bg-white data-checked:border-none data-checked:bg-orange-500"
        >
          <motion.svg
            viewBox="0 0 14 14"
            fill="none"
            className="stroke-white"
            initial={false}
            animate={{
              opacity: enabled ? 1 : 0,
              scale: enabled ? 1 : 0.6,
            }}
          >
            <path
              d="M3 8L6 11L11 3.5"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </CheckboxHeadless>
      </motion.div>

      <Label
        className={clsx(
          "text-body-3 cursor-pointer transition-colors",
          enabled ? "text-foreground" : "text-grey-500",
        )}
      >
        Enable beta
      </Label>
    </Field>
  );
}
