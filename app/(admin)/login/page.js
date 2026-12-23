// app/(admin)/login/page.js
import { redirect } from "next/navigation";
import { Toaster } from "react-hot-toast";
import LoginForm from "@/app/_components/LoginForm";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="login-page">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            fontSize: "1.6rem",
            padding: "1.2rem 2rem",
            minWidth: "300px",
          },
          error: {
            style: {
              background: "var(--color-red)",
              color: "#fff",
            },
          },
        }}
      />
      <LoginForm />
    </div>
  );
}
