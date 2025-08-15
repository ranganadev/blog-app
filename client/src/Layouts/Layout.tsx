
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ThemeProvider } from "@/components/theme-provider" 
import { Outlet } from "react-router-dom"
import type { ReactNode } from "react";

type Props = {
  children?: ReactNode
}

export default function Layout({ children }: Props) {
  return (
    <ThemeProvider defaultTheme="dark">
      <Navbar />
      <main className="min-h-[80vh] px-6">{children || <Outlet />}</main>
      <Footer />
    </ThemeProvider>
  )
}
