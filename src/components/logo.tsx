import { cn } from "@/lib/utils";

/**
 * Renders the FitTrack application logo as an SVG.
 * @param {object} props - The props for the component.
 * @param {string} [props.className] - Optional CSS classes to apply to the logo.
 * @returns {JSX.Element} The logo component.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={cn("h-8 w-8 text-primary", className)}
    >
      <path
        fill="currentColor"
        d="M216 40H40a16 16 0 0 0-16 16v144a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16zm0 16v32H88V56zm-88 80h40v40H88v-40zm-48-48h32v32H40V88zm0 48h32v32H40v-32zm48 32h40v40H88v-40zM40 56h32v32H40V56zm128 144H88v-40h80v40zm48 0h-32v-40h32v40zm0-48h-32v-32h32v32zm0-40h-32V88h32v32z"
      ></path>
    </svg>
  );
}
