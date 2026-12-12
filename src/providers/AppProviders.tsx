"use client";
import { ReactNode } from "react";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

interface Props {
  children: ReactNode;
}

export default function AppProviders({ children }: Props) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
