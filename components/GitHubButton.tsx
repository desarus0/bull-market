"use client";

import { FaGithub } from "react-icons/fa";
import SpecularButton from "@/components/SpecularButton";

// same button as "browse all stocks", opens the repo in a new tab
export default function GitHubButton() {
  return (
    <SpecularButton
      size="sm"
      lineColor="#0ce2f2"
      onClick={() => window.open("https://github.com/desarus0/bull-market", "_blank", "noopener,noreferrer")}
    >
      <FaGithub className="size-4" aria-hidden="true" />
      GitHub
    </SpecularButton>
  );
}
