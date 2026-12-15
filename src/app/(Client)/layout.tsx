"use client";
import BackToTop from "@/shared/components/atoms/BackToTop";
import Footer from "@/shared/components/organisms/Footer";
import Header from "@/shared/components/organisms/Header";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      <main className="flex min-h-screen flex-col">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default layout;
