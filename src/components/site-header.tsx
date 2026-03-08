"use client"

import { SearchForm } from "@/components/search-form"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/components/ui/sidebar"
import { PanelLeftIcon } from "lucide-react"

export function SiteHeader() {
  const { toggleSidebar } = useSidebar()

  return (
    <header className="sticky top-0 z-50 flex w-full items-center border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="flex h-(--header-height) w-full items-center gap-3 px-4 md:px-6">
        <Button
          className="h-8 w-8 rounded-lg"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <PanelLeftIcon />
        </Button>
        <Separator
          orientation="vertical"
          className="mr-2 data-vertical:h-4 data-vertical:self-auto"
        />
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold tracking-[-0.02em]">GitChat</span>
          <span className="text-xs text-muted-foreground">Minimal black dashboard</span>
        </div>
        <SearchForm className="ml-auto hidden w-full max-w-sm md:block" />
      </div>
    </header>
  )
}
