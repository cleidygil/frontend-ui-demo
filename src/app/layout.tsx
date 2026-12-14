import '../globals.css';
import { oxygen } from "../components/fonts";
import { AuthProvider } from "./context/auth-context";
import { Toaster } from "sonner";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "../components/ErrorFallback";
import Header from "../components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
     <Header />
      <body
        className={`${oxygen.className} antialiased bg-neutral-200 dark:bg-neutral-900 dark:text-white`}
      >
        <AuthProvider>
          <ErrorBoundary fallback={<ErrorFallback />}>
            {children}
          </ErrorBoundary>
        </AuthProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
