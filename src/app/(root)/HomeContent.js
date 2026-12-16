"use client";

import { Hero } from "../sections/Hero";
import { company } from "@/app/data/site";
import BaseLayout from "../components/BaseLayout";

export default function HomeContent() {
  return (
    <BaseLayout>
      <h1 className="visually-hidden">{company.name}</h1>
      <Hero />
    </BaseLayout>
  );
}
