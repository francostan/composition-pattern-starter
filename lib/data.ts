// Server-side data functions
// These run on the server only - simulate database calls

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Counter data
export async function getInitialCount() {
  await delay(500);
  return 42;
}

// Users data (for DataTable)
export async function getUsers() {
  await delay(1000);

  return [
    {
      id: "1",
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: "2",
      name: "Bob Smith",
      email: "bob@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: "3",
      name: "Charlie Brown",
      email: "charlie@example.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: "4",
      name: "Diana Prince",
      email: "diana@example.com",
      role: "Editor",
      status: "Active",
    },
    {
      id: "5",
      name: "Ethan Hunt",
      email: "ethan@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: "6",
      name: "Fiona Green",
      email: "fiona@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: "7",
      name: "George Wilson",
      email: "george@example.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: "8",
      name: "Hannah Lee",
      email: "hannah@example.com",
      role: "Editor",
      status: "Active",
    },
    {
      id: "9",
      name: "Ian Malcolm",
      email: "ian@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: "10",
      name: "Julia Roberts",
      email: "julia@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: "11",
      name: "Kevin Hart",
      email: "kevin@example.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: "12",
      name: "Laura Croft",
      email: "laura@example.com",
      role: "Editor",
      status: "Active",
    },
    {
      id: "13",
      name: "Mike Ross",
      email: "mike@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: "14",
      name: "Nina Simone",
      email: "nina@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: "15",
      name: "Oscar Isaac",
      email: "oscar@example.com",
      role: "Admin",
      status: "Inactive",
    },
  ];
}

// Settings data
export async function getSettings() {
  await delay(700);

  return {
    username: "johndoe",
    email: "john@example.com",
    theme: "light",
    notifications: true,
  };
}

// Messages/Composer data
export async function getDrafts() {
  await delay(800);

  return [
    { id: "1", title: "Welcome", content: "Hello world!", attachments: [] },
    {
      id: "2",
      title: "Meeting Notes",
      content: "Today's meeting...",
      attachments: ["notes.pdf"],
    },
  ];
}
