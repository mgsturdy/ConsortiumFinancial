"use client";

import { BrandDirection } from "@/components/sections/BrandDirection";
import { brandDirections } from "@/data/brands";

export function BrandDirections() {
  return (
    <>
      {brandDirections.map((brand) => (
        <BrandDirection key={brand.slug} brand={brand} />
      ))}
    </>
  );
}
