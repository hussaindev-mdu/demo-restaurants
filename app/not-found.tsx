import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="label">404</p>
      <h1 className="mt-4 text-6xl font-extrabold leading-[0.9] md:text-8xl">
        This page fell <span className="text-amber">off the stack.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg">The page you&rsquo;re looking for doesn&rsquo;t exist. The burgers do, though.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/" size="lg">Back home</ButtonLink>
        <ButtonLink href="/menu" size="lg" variant="secondary">View menu</ButtonLink>
      </div>
    </section>
  );
}
