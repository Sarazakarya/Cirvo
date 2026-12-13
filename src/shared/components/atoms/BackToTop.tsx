"use client";
import { Button } from "@/components/ui/button";
import { ChevronUpIcon } from "lucide-react";
import React, { useEffect, useState } from "react";

const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShow(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleClick() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div>
      <Button
        size="icon-lg"
        onClick={handleClick}
        className={`fixed bottom-8 right-6 z-50 bg-brand text-white shadow-md transition-all duration-300 ease-in-out hover:bg-brand/90 ${
          show
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-5 opacity-0"
        }`}
        aria-label="Back to top"
      >
        <ChevronUpIcon size={18} />
      </Button>
    </div>
  );
};

export default BackToTop;
