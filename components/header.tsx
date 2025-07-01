
// "use client"

// import { useState, useEffect } from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// import { Menu, Sun, Moon, Globe, ArrowRight } from "lucide-react"
// import { useTheme } from "next-themes"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
// import { cn } from "@/lib/utils"
// import Image from "next/image"
// const navigation = [
//   { name: "Services", href: "/services" },
//   { name: "Work", href: "/work" },
//   { name: "About", href: "/about" },
//   // { name: "Blog", href: "/blog" },
//   { name: "Contact", href: "/contact" },
//   { name: "Careers", href: "/careers" },
// ]

// export function Header() {
//   const [isScrolled, setIsScrolled] = useState(false)
//   const pathname = usePathname()
//   const { theme, setTheme } = useTheme()

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10)
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   return (
//     <header
//       className={cn(
//         "sticky top-0 z-50 w-full border-b transition-all duration-300",
//         isScrolled ? "bg-background/80 backdrop-blur-md border-border/40" : "bg-background border-transparent",
//       )}
//     >
//       <div className="container">
//         <div className="flex h-16 items-center justify-between">
//           {/* Logo */}
//           <Link href="/" className="flex items-center space-x-2">
//             <div className="h-8 w-8 flex items-center justify-center">
//               <Image src={'/logo.png'} width={200}
//                 height={200} alt="logo">
//               </Image>
//             </div>
//             <span className="font-bold text-xl">PulseCrafts</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-8">
//             {navigation.map((item) => (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 className={cn(
//                   "text-sm font-medium transition-colors hover:text-primary",
//                   pathname === item.href ? "text-primary" : "text-muted-foreground",
//                 )}
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* Actions */}
//           <div className="flex items-center space-x-2">
//             {/* Language Selector */}
//             {/* <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" size="icon" className="hidden sm:flex">
//                   <Globe className="h-4 w-4" />
//                   <span className="sr-only">Change language</span>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 <DropdownMenuItem>English</DropdownMenuItem>
//                 <DropdownMenuItem>हिंदी</DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu> */}

//             {/* Theme Toggle - Now visible on mobile */}
//             <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
//               <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
//               <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
//               <span className="sr-only">Toggle theme</span>
//             </Button>

//             {/* CTA Button */}
//             <Button
//               className="hidden sm:flex bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//               asChild
//             >
//               <Link href="/contact">
//                 Start Project
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Link>
//             </Button>

//             {/* Mobile Menu */}
//             <Sheet>
//               <SheetTrigger asChild>
//                 <Button variant="ghost" size="icon" className="md:hidden">
//                   <Menu className="h-4 w-4" />
//                   <span className="sr-only">Open menu</span>
//                 </Button>
//               </SheetTrigger>
//               <SheetContent side="right" className="w-80">
//                 <div className="flex flex-col space-y-4 mt-8">
//                   {navigation.map((item) => (
//                     <Link
//                       key={item.name}
//                       href={item.href}
//                       className={cn(
//                         "text-lg font-medium transition-colors hover:text-primary",
//                         pathname === item.href ? "text-primary" : "text-muted-foreground",
//                       )}
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                   <div className="border-t pt-4 space-y-2">
//                     {/* Language selector in mobile menu */}
//                     {/* <div className="flex items-center justify-between">
//                       <span className="text-sm font-medium">Language</span>
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button variant="outline" size="sm">
//                             <Globe className="h-4 w-4 mr-2" />
//                             English
//                           </Button>
//                         </DropdownMenuTrigger>
//                         <DropdownMenuContent align="end">
//                           <DropdownMenuItem>English</DropdownMenuItem>
//                           <DropdownMenuItem>हिंदी</DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </div> */}

//                     {/* Theme toggle in mobile menu */}
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm font-medium">Theme</span>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => setTheme(theme === "light" ? "dark" : "light")}
//                       >
//                         <Sun className="h-4 w-4 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
//                         <Moon className="h-4 w-4 ml-2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
//                         {theme === "light" ? "Light" : "Dark"}
//                       </Button>
//                     </div>

//                     <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600" asChild>
//                       <Link href="/contact">Start Project</Link>
//                     </Button>
//                   </div>
//                 </div>
//               </SheetContent>
//             </Sheet>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }





"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Sun, Moon, ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import Image from "next/image"
const navigation = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Product", href: "/product" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-md border-border/40" : "bg-background border-transparent",
      )}
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 flex items-center justify-center">
              <Image src={"/logo.png"} width={200} height={200} alt="logo"></Image>
            </div>
            <span className="font-bold text-xl">PulseCrafts</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            {/* <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Globe className="h-4 w-4" />
                  <span className="sr-only">Change language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>हिंदी</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* Theme Toggle - Now visible on mobile */}
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* CTA Button */}
            <Button
              className="hidden sm:flex bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              asChild
            >
              <Link href="/contact">
                Free Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary",
                        pathname === item.href ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="border-t pt-4 space-y-2">
                    {/* Language selector in mobile menu */}
                    {/* <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Language</span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Globe className="h-4 w-4 mr-2" />
                            English
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>English</DropdownMenuItem>
                          <DropdownMenuItem>हिंदी</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div> */}

                    {/* Theme toggle in mobile menu */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Theme</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                      >
                        <Sun className="h-4 w-4 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="h-4 w-4 ml-2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        {theme === "light" ? "Light" : "Dark"}
                      </Button>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600" asChild>
                      <Link href="/contact">Free Demo</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
