import { ApiStatus } from "@/components/api-status";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-12">
        <p className="mb-3 text-sm font-medium tracking-wide text-zinc-500 uppercase">
          Fundação técnica
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          DriveOps
        </h1>
        <p className="mt-4 max-w-md text-base leading-7 text-zinc-600 sm:text-lg">
          Plataforma de inteligência operacional em desenvolvimento.
        </p>
        <div className="mt-8 border-t border-zinc-100 pt-6">
          <ApiStatus />
        </div>
      </section>
    </main>
  );
}
