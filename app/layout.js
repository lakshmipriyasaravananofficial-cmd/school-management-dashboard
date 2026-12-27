
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { AppDataProvider } from "@/context/AppDataContext";

export const metadata = {
  title: "Attendance Admin",
  description: "School Classes and Students Management"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F4F6F9] text-[#14202B] antialiased">
        <AppDataProvider>
          <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 min-w-0">
              {children}
            </main>
          </div>
        </AppDataProvider>
      </body>
    </html>
  );
}
