"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        gap: "1rem",
        padding: "2rem",
        paddingTop: "calc(var(--header-height) + 2rem)",
        textAlign: "center",
      }}
    >
      <h1 className="text-h2">Something went wrong</h1>
      <button
        type="button"
        onClick={reset}
        style={{
          minHeight: 48,
          padding: "0.75rem 1.25rem",
          background: "var(--color-bone)",
          color: "var(--color-void)",
          fontWeight: 600,
        }}
      >
        Try again
      </button>
    </div>
  );
}
