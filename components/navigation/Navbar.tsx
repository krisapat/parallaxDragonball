'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  { path: '/', name: 'Home' },
  { path: '/characters', name: 'Characters' },
  { path: '/about', name: 'About' },
];

const Navbar = () => {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/90 dark:bg-black/80 border-b-2 border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-20">

        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="font-bold text-3xl text-black dark:text-white">
            DragonBall
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 justify-end space-x-4 text-md">
          {menuItems.map((item) => {
            const isActive = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "relative px-2 py-1 transition-all",
                  isActive
                    ? "text-white font-bold after:absolute after:inset-x-0 after:bottom-0 after:h-full after:bg-primary hover:after:bg-primary/80 after:rounded-md after:-z-10 after:transition-all after:duration-300"
                    : "text-black dark:text-white hover:scale-105 hover:text-primary"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </div>

        {/* Mobile Dropdown Menu */}
        <div className="md:hidden text-white">
          <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-white/20 bg-primary hover:bg-primary/80 dark:bg-primary dark:hover:bg-primary/80 text-white transition-all duration-300"
              >
                {isMenuOpen
                  ? <X className="h-5 w-5 text-white" />
                  : <Menu className="h-5 w-5 text-white" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={12}
              className="w-[200px] bg-white/30 dark:bg-black/30
              text-black dark:text-white
              backdrop-blur-md border-2 border-border rounded-md shadow-lg py-2"
            >
              <DropdownMenuLabel className="text-center font-semibold ">
                Menu
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="h-2px bg-border"/>
              {menuItems.map((item) => {
                const isActive = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
                return (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link
                      href={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "px-4 py-2 rounded-md transition-all duration-300 hover:!bg-primary/80 hover:!text-white",
                        isActive
                          ? "text-white font-semibold bg-primary"
                          : ""
                      )}
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}

export default Navbar
