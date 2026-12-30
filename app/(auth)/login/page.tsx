import LoginForm from "@/components/LoginForm";

export default function Page() {
  return (
    <>
      <h1 className="text-center text-2xl font-extrabold">Welcome back</h1>
      <p className="mb-6 mt-1 text-center text-sm text-stone-600">Log in to your BloodFinder account.</p>
      <LoginForm />
    </>
  );
}