// Shared card for register, login and forget password.
// "(auth)" is a route group, so it does not appear in the URL.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto my-10 max-w-md px-4">
      <div className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-xl shadow-brand/10">
        <div className="h-2 bg-gradient-to-r from-brand to-brand-dark" />
        <div className="p-7">
          <p className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-blush text-2xl" aria-hidden>🩸</p>
          {children}
        </div>
      </div>
    </div>
  );
}