"use client";
import { useState } from "react";

type DualRangeProps = {
  min?: number;
  max?: number;
  step?: number;
};

export default function DualThumbRange({
  min = 0,
  max = 100,
  step = 1,
}: DualRangeProps) {
  const [minVal, setMinVal] = useState(20);
  const [maxVal, setMaxVal] = useState(80);

  const minPercent = ((minVal - min) / (max - min)) * 100;
  const maxPercent = ((maxVal - min) / (max - min)) * 100;

  return (
    <div className="w-full max-w-md">
      <div className="relative h-1 rounded-lg bg-orange-200">
        {/* progress */}
        <div
          className="absolute h-1 rounded-lg bg-orange-500"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        {/* min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minVal}
          onChange={(e) => setMinVal(Math.min(+e.target.value, maxVal - step))}
          className="range-input"
        />

        {/* max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxVal}
          onChange={(e) => setMaxVal(Math.max(+e.target.value, minVal + step))}
          className="range-input"
        />
      </div>

      <div className="mt-3 flex justify-between">
        <p className="text-caption-1">Min: {minVal}</p>
        <p className="text-caption-1">Max: {maxVal}</p>
      </div>
    </div>
  );
}
