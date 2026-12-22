import CapsuleLink from "@/components/ui/CapsuleLink";
import Figure from "@/components/figures/Figure";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 text-center" style={{ padding: "calc(var(--nav-height) + 1rem) var(--gutter) 3rem" }}>
      <Figure name="plug" play className="max-w-md" />
      <h1 className="display" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>Page not found</h1>
      <p>This address isn&apos;t connected to anything.</p>
      <CapsuleLink href="/" dir="down">Go home</CapsuleLink>
    </div>
  );
}
