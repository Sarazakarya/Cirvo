"use client";

export default function useInitials() {
  const getInitials = (name: string) => {
    return name.trim().charAt(0).toUpperCase();
  };

  return { getInitials };
}
