"use client";
import {
  Listbox as ListboxRoot,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { useState } from "react";

const people = [
  { id: 1, name: "Durward Reynolds" },
  { id: 2, name: "Kenton Towne" },
  { id: 3, name: "Therese Wunsch" },
  { id: 4, name: "Benedict Kessler" },
  { id: 5, name: "Katelyn Rohan" },
];

function Listbox() {
  const [selectedPerson, setSelectedPerson] = useState(people[0]);

  return (
    <div className="border-grey-100 h-full w-full rounded-sm border bg-white px-3 py-2 text-sm">
      <ListboxRoot value={selectedPerson} onChange={setSelectedPerson}>
        <ListboxButton className="h-full w-full">
          {selectedPerson.name}
        </ListboxButton>
        <ListboxOptions anchor="bottom" className={"border"}>
          {people.map((person) => (
            <ListboxOption
              key={person.id}
              value={person}
              className="hover:bg-grey-100 cursor-pointer px-2 py-1"
            >
              {person.name}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </ListboxRoot>
    </div>
  );
}

export default Listbox;
