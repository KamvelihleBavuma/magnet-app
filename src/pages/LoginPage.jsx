import Header from "../components/Header";
import Footer from "../components/Footer";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4">
        <LoginForm />
      </main>
      <Footer />
    </div>
  );
}
