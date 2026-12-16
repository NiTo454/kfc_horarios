export function LoadingSpinner({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`loading-spinner${light ? " loading-spinner-light" : ""}`}
      aria-hidden="true"
    />
  );
}
