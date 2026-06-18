"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuPopup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Palette, Sun, Moon, Monitor, Check } from "lucide-react";

const themeVariants = [
  { name: "default", label: "Default", color: "bg-slate-600" },
  { name: "blue", label: "Ocean Blue", color: "bg-blue-500" },
  { name: "green", label: "Forest Green", color: "bg-emerald-500" },
  { name: "purple", label: "Royal Purple", color: "bg-purple-500" },
  { name: "orange", label: "Sunset Orange", color: "bg-orange-500" },
];

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Palette className="h-4 w-4" />
          <span className="sr-only">Select theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuPopup>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setTheme("light")}>
            <Sun className="h-4 w-4 mr-2" />
            Light
            {theme === "light" && <Check className="h-4 w-4 ml-auto" />}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("dark")}>
            <Moon className="h-4 w-4 mr-2" />
            Dark
            {theme === "dark" && <Check className="h-4 w-4 ml-auto" />}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("system")}>
            <Monitor className="h-4 w-4 mr-2" />
            System
            {theme === "system" && <Check className="h-4 w-4 ml-auto" />}
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme Variant</DropdownMenuLabel>
          {themeVariants.map((variant) => (
            <DropdownMenuItem
              key={variant.name}
              onClick={() => {
                document.documentElement.setAttribute("data-theme", variant.name);
              }}
            >
              <div className={`h-4 w-4 mr-2 rounded-full ${variant.color}`} />
              {variant.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuPopup>
    </DropdownMenu>
  );
}