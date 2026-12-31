import { BrowserIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export default function WebAppButton() {
  return (
    <Link
      href="https://web.pixelix.social"
      target="_blank"
      rel="noopener noreferrer"
      className="h-16 px-5 inline-flex items-center gap-3 bg-black text-white rounded-lg whitespace-nowrap transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <HugeiconsIcon icon={BrowserIcon} className="h-8 w-8" />
      <span className="text-left leading-tight">
        <span className="block text-xs">Use it in your browser</span>
        <span className="block text-xl font-semibold">Open Web App</span>
      </span>
    </Link>
  );
}
