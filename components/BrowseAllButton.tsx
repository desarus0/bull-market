"use client";

import { useRouter } from "next/navigation";
import SpecularButton from "@/components/SpecularButton";

// button that takes the user to the home page to browse all stocks
export default function BrowseAllButton() {
  const router = useRouter();

  return (
    <SpecularButton size="md" lineColor="#0ce2f2" className="w-full" onClick={() => router.push("/")}>
      Browse all stocks
    </SpecularButton>
  );
}