"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordSchema } from "@/lib/validation/schemas";
import { Input, SubmitButton } from "./FormField";

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordSchema>({
    resolver: classValidatorResolver(ForgetPasswordSchema),
  });

  // Runs only when every rule passes.
  const onValid = () => alert("Ready to send to backend");

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
      <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com"
        error={errors.email?.message} {...register("email")} />
      <SubmitButton>Send reset link</SubmitButton>
      <p className="text-center text-sm">
        <Link href="/login" className="font-semibold text-brand hover:underline">Back to login</Link>
      </p>
    </form>
  );
}