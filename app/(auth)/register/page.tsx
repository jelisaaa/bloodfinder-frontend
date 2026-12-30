import RegisterForm from "@/components/RegisterForm";

export default function Page() {
  return (
    <>
      <h1 className="text-center text-2xl font-extrabold">Become a donor</h1>
      <p className="mb-6 mt-1 text-center text-sm text-stone-600">Your details help patients find you.</p>
      <RegisterForm />
    </>
  );
}