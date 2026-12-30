import Link from "next/link";
import { BLOOD_GROUPS } from "@/lib/validation/schemas";

const steps = [
  [ "Register", "Add your blood group, district and mobile number."],
  [ "Get found", "People nearby who need your group can reach you."],
  [ "Donate", "Meet at a hospital or blood bank and help save a life."],
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <section className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark px-6 py-16 text-center text-white shadow-xl shadow-brand/30">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Find blood when it matters</h1>
        <p className="mx-auto mt-4 max-w-xl text-rose-100">
          BloodFinder connects people who need blood with donors in their district.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="rounded-full bg-white px-6 py-3 font-semibold text-brand hover:bg-blush">
            Register as donor
          </Link>
          <Link href="/login" className="rounded-full border border-white px-6 py-3 font-semibold hover:bg-white/10">
            Log in
          </Link>
        </div>
      </section>

      <h2 className="mt-14 text-center text-2xl font-bold">Blood groups</h2>
      <ul className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8">
        {BLOOD_GROUPS.map((group) => (
          <li key={group} className="rounded-2xl border border-rose-200 bg-white py-4 text-center text-lg font-bold text-brand transition hover:-translate-y-1 hover:bg-brand hover:text-white">
            {group}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-center text-2xl font-bold">How it works</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">
        {steps.map(([icon, title, text]) => (
          <li key={title} className="rounded-2xl border border-rose-100 bg-white p-6 text-center shadow-md">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-blush text-2xl">{icon}</span>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-2 text-sm text-stone-600">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}