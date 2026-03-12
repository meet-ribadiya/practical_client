export function saveUser(user: any, token: string) {
  if (typeof window === "undefined") return;

  localStorage.setItem("user", JSON.stringify(user));
  console.log("🚀 ~ saveUser ~ JSON.stringify(user):", JSON.stringify(user))
  localStorage.setItem("token", token);
  console.log("🚀 ~ saveUser ~ token:", token)
}

export function getUser() {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");

  if (!user || user === "undefined") return null;

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;

  return localStorage.getItem("token");
}

export function logout() {
  if (typeof window === "undefined") return;

  localStorage.removeItem("user");
  localStorage.removeItem("token");

  window.location.href = "/login";
}