"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginSchema } from "@/lib/validation/schemas";
import { Input, SubmitButton } from "./FormField";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({ resolver: classValidatorResolver(LoginSchema) });

  // Runs only when every rule passes.
  const onValid = () => alert("Ready to send to backend");

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
      <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com"
        error={errors.email?.message} {...register("email")} />
      <Input label="Password" type="password" autoComplete="current-password"
        error={errors.password?.message} {...register("password")} />
      <div className="text-right text-sm">
        <Link href="/forget-password" className="font-semibold text-brand hover:underline">Forgot password?</Link>
      </div>
      <SubmitButton>Log in</SubmitButton>
      <p className="text-center text-sm">
        New here? <Link href="/register" className="font-semibold text-brand hover:underline">Create an account</Link>
      </p>
    </form>
  );
}