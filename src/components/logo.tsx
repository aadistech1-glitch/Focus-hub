import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <path d="M14 12c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5" />
      <path d="M19 7v.01" />
    </svg>
  );
}
