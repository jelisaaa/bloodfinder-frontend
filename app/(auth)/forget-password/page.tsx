import ForgetPasswordForm from "@/components/ForgetPasswordForm";

export default function Page() {
  return (
    <>
      <h1 className="text-center text-2xl font-extrabold">Reset password</h1>
      <p className="mb-6 mt-1 text-center text-sm text-stone-600">Enter your email to get a reset link.</p>
      <ForgetPasswordForm />
    </>
  );
}