import { ForgetPasswordValues } from "../schemas/forgetPassword";

export async function forgetPassword(formValues: ForgetPasswordValues) {
  const response = await fetch("/api/auth/forgetpassword", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formValues),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }
  return result;
}
