import { resetPasswordValues } from "../schemas/resetPassword";

export async function resetPassword(formValues: resetPasswordValues) {
  const response = await fetch("/api/auth/reset-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password: formValues.password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong.");
  }
  return result;
}
