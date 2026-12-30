"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { BLOOD_GROUPS, RegisterSchema } from "@/lib/validation/schemas";
import { Input, Select, SubmitButton } from "./FormField";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: classValidatorResolver(RegisterSchema),
    mode: "onTouched", // check a field after the user leaves it
  });

  // Runs only when every rule passes.
  const onValid = () => alert("Ready to send to backend");

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
      <Input label="Full name" autoComplete="name" placeholder="Sita Rai"
        error={errors.fullName?.message} {...register("fullName")} />
      <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com"
        error={errors.email?.message} {...register("email")} />
      <Input label="Mobile number" type="tel" autoComplete="tel" placeholder="98XXXXXXXX"
        error={errors.phone?.message} {...register("phone")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Blood group" options={BLOOD_GROUPS}
          error={errors.bloodGroup?.message} {...register("bloodGroup")} />
        <Input label="District" placeholder="Kathmandu"
          error={errors.district?.message} {...register("district")} />
      </div>
      <Input label="Password" type="password" autoComplete="new-password"
        error={errors.password?.message} {...register("password")} />
      <Input label="Confirm password" type="password" autoComplete="new-password"
        error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      <SubmitButton>Register as donor</SubmitButton>
      <p className="text-center text-sm">
        Already registered? <Link href="/login" className="font-semibold text-brand hover:underline">Log in</Link>
      </p>
    </form>
  );
}