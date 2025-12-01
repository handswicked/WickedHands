"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type ContactFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function submitContactForm(
  prevState: ContactFormState,
  data: FormData
): Promise<ContactFormState> {
  const formData = Object.fromEntries(data);
  const parsed = contactSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(formData)) {
      fields[key] = formData[key].toString();
    }
    return {
      message: "Invalid form data.",
      fields,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    // Here you would typically send an email or save to a database.
    // For this example, we'll just log it to the console.
    console.log("New contact form submission:");
    console.log("Name:", parsed.data.name);
    console.log("Email:", parsed.data.email);
    console.log("Message:", parsed.data.message);

    return { message: "Your message has been sent successfully!" };
  } catch (error) {
    return {
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
