"use server";

// Server Actions for mutations
// These handle form submissions and data updates

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function sendMessage(formData: FormData) {
  await delay(1200);

  const content = formData.get("content") as string;
  const attachments = formData.getAll("attachments");

  console.log("Server Action: sendMessage", { content, attachments });

  return {
    success: true,
    id: `msg-${Date.now()}`,
    message: "Message sent successfully",
  };
}

export async function updateSettings(formData: FormData) {
  await delay(900);

  const username = formData.get("username") as string;
  const email = formData.get("email") as string;

  console.log("Server Action: updateSettings", { username, email });

  return {
    success: true,
    message: "Settings updated successfully",
  };
}

export async function createUser(formData: FormData) {
  await delay(800);

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const role = formData.get("role") as string;

  console.log("Server Action: createUser", { name, email, role });

  return {
    success: true,
    user: {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      status: "Active",
    },
  };
}
