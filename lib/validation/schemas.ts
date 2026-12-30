// Every form's rules live here. Decorators run bottom to top,
// so the "required" rule sits closest to the field and is reported first.
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
  registerDecorator,
} from "class-validator";

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Custom rule: confirmPassword must equal password.
function SameAsPassword(message: string) {
  return (target: object, propertyName: string) =>
    registerDecorator({
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate: (value, args) =>
          value === (args?.object as { password?: string }).password,
      },
    });
}

export class LoginSchema {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";

  @IsNotEmpty({ message: "Password is required" })
  password = "";
}

export class RegisterSchema {
  @MinLength(3, { message: "Name needs at least 3 characters" })
  @IsNotEmpty({ message: "Full name is required" })
  fullName = "";

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";

  @Matches(/^9[678]\d{8}$/, { message: "Enter a 10 digit Nepali mobile number" })
  @IsNotEmpty({ message: "Phone number is required" })
  phone = "";

  @IsIn(BLOOD_GROUPS, { message: "Select your blood group" })
  bloodGroup = "";

  @IsNotEmpty({ message: "District is required" })
  district = "";

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, { message: "Include a letter and a number" })
  @MinLength(8, { message: "Use at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password = "";

  @SameAsPassword("Passwords do not match")
  @IsNotEmpty({ message: "Please confirm your password" })
  confirmPassword = "";
}

export class ForgetPasswordSchema {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";
}