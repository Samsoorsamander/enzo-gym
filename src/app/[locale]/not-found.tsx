import { Link } from "@/i18n/navigation";

export default function NotFound() {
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
      <h1 className="text-h2">404</h1>
      <p style={{ color: "var(--color-mist)" }}>Page not found</p>
      <Link
        href="/"
        style={{
          minHeight: 48,
          display: "inline-flex",
          alignItems: "center",
          padding: "0.75rem 1.25rem",
          background: "var(--color-bone)",
          color: "var(--color-void)",
          fontWeight: 600,
        }}
      >
        Home
      </Link>
    </div>
  );
}
