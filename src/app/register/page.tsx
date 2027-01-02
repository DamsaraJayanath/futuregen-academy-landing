import Home from "../page";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      {/* Home page as the background. It cannot be clicked. */}
      <div inert aria-hidden className="h-screen overflow-hidden">
        <Home />
      </div>

      {/* Glass layer with the form */}
      <main className="fixed inset-0 z-[100] overflow-y-auto bg-[#141F3D]/30 backdrop-blur-sm">
        <div className="flex min-h-full items-center justify-center p-4">
          <RegisterForm />
        </div>
      </main>
    </>
  );
}