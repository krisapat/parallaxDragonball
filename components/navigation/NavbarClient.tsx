"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavbarClientProps {
  menuItems: { path: string; name: string }[]
  pathname: string
}

const NavbarClient = ({ menuItems, pathname }: NavbarClientProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="md:hidden text-white">
      <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="border-white/20 bg-primary hover:bg-primary/80 dark:bg-primary dark:hover:bg-primary/80 text-white transition-all duration-300"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5 text-white" />
            ) : (
              <Menu className="h-5 w-5 text-white" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={12}
          className="w-[200px] bg-white/30 dark:bg-black/30
          text-black dark:text-white
          backdrop-blur-md border-2 border-border rounded-md shadow-lg py-2"
        >
          <DropdownMenuLabel className="text-center font-semibold">
            Menu
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="h-2px bg-border" />
          {menuItems.map((item) => {
            const isActive =
              item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
            return (
              <DropdownMenuItem key={item.path} asChild>
                <Link
                  href={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-4 py-2 rounded-md transition-all duration-300 hover:!bg-primary/80 hover:!text-white",
                    isActive ? "text-white font-semibold bg-primary" : ""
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
  )
}

export default NavbarClient
