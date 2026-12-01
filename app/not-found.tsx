import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-paper text-ink">
      <div className="container-x">
        <p className="eyebrow text-moss">Error 404</p>
        <h1 className="display mt-8 text-[clamp(4rem,14vw,13rem)] leading-[0.85]">
          Lost the
          <br />
          <em className="text-moss">thread.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg text-stone">
          This page doesn&apos;t exist — but your way back does.
        </p>
        <div className="mt-10">
          <Button href="/">Return home</Button>
        </div>
      </div>
    </section>
  );
}
