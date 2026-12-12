export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return <article className="mx-auto flex max-w-2xl flex-col gap-4 px-5 py-8 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold">{children}</article>;
}
