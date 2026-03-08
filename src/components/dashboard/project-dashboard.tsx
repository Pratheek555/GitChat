"use client";

import { type ComponentType, useState } from "react";
import {
  Bot,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  FileImage,
  FileText,
  Mic,
  Moon,
  Paperclip,
  PanelLeft,
  Plus,
  Search,
  SendHorizonal,
  Settings,
  Sparkles,
  Video,
  MessageSquare,
  Users,
  Clock3,
  WandSparkles,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
};

type RecentChat = {
  title: string;
  time: string;
};

type PromptCard = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  tint: string;
  iconClassName: string;
};

const primaryNav: NavItem[] = [
  { label: "AI Chat", icon: MessageSquare },
  { label: "AI Video", icon: Video },
  { label: "AI Image", icon: FileImage },
  { label: "Documents", icon: FileText },
  { label: "Community", icon: Users },
  { label: "History", icon: Clock3 },
];

const recentChats: RecentChat[] = [
  { title: "New Design Ideas for Workspace Search", time: "Just now" },
  { title: "Smoothie Recipe Suggestions", time: "Today, 08:57am" },
  { title: "Tips for Daily Productivity", time: "Today, 09:48am" },
];

const promptCards: PromptCard[] = [
  {
    title: "Productivity Boost",
    description: "Start your day with focus. Set three main goals you want to accomplish.",
    icon: Sparkles,
    tint: "bg-blue-50",
    iconClassName: "text-blue-600",
  },
  {
    title: "User-Friendly Onboarding",
    description: "Turn product complexity into a clearer first-run flow for new users.",
    icon: Users,
    tint: "bg-orange-50",
    iconClassName: "text-orange-500",
  },
  {
    title: "Voice-Activated Responses",
    description: "Sketch how voice input and quick reply actions could fit the chat experience.",
    icon: Mic,
    tint: "bg-pink-50",
    iconClassName: "text-pink-500",
  },
];

type SidebarContentProps = {
  collapsed?: boolean;
  selectedNav: string;
  selectedTheme: "light" | "dark";
  onNavSelect: (value: string) => void;
  onThemeSelect: (value: "light" | "dark") => void;
  onItemAction?: () => void;
};

function SidebarContent({
  collapsed = false,
  selectedNav,
  selectedTheme,
  onNavSelect,
  onThemeSelect,
  onItemAction,
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center gap-3 px-4 py-4", collapsed && "justify-center px-3")}>
        <div className="size-7 rounded-xl bg-primary shadow-[0_12px_28px_rgba(34,197,94,0.32)]" />
        {!collapsed ? <span className="text-xl font-semibold tracking-[-0.03em]">GitChat AI</span> : null}
      </div>

      <Separator />

      <ScrollArea className="flex-1">
        <div className={cn("space-y-6 py-4", collapsed ? "px-2" : "px-3")}>
          <nav className="space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.icon;
              const active = item.label === selectedNav;

              return (
                <Button
                  key={item.label}
                  variant="ghost"
                  className={cn(
                    "h-11 w-full justify-start rounded-2xl px-3 text-sm font-medium",
                    active && "bg-secondary text-foreground",
                    collapsed && "justify-center px-0"
                  )}
                  onClick={() => {
                    onNavSelect(item.label);
                    onItemAction?.();
                  }}
                >
                  <Icon className="size-4" />
                  {!collapsed ? <span>{item.label}</span> : null}
                </Button>
              );
            })}
          </nav>

          {!collapsed ? (
            <div className="space-y-3 px-1">
              <p className="text-sm font-medium text-muted-foreground">Recent Chat</p>
              <div className="space-y-2">
                {recentChats.map((chat) => (
                  <Button
                    key={chat.title}
                    variant="ghost"
                    onClick={onItemAction}
                    className="flex h-auto w-full items-start justify-start gap-3 rounded-2xl px-3 py-2 text-left hover:bg-accent"
                  >
                    <div className="mt-0.5 flex size-8 items-center justify-center rounded-xl bg-secondary text-slate-500">
                      <MessageSquare className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{chat.title}</p>
                      <p className="text-sm text-muted-foreground">{chat.time}</p>
                    </div>
                  </Button>
                ))}
              </div>
              <Button variant="ghost" className="w-full justify-center text-muted-foreground">
                Show More
              </Button>
            </div>
          ) : null}
        </div>
      </ScrollArea>

      <Separator />

      <div className={cn("space-y-3 p-3", collapsed && "px-2")}>
        <Button
          variant="ghost"
          className={cn("h-11 w-full justify-start rounded-2xl px-3", collapsed && "justify-center px-0")}
          onClick={onItemAction}
        >
          <Settings className="size-4" />
          {!collapsed ? <span>Settings</span> : null}
        </Button>
        <Button
          variant="ghost"
          className={cn("h-11 w-full justify-start rounded-2xl px-3", collapsed && "justify-center px-0")}
          onClick={onItemAction}
        >
          <CircleHelp className="size-4" />
          {!collapsed ? <span>Help</span> : null}
        </Button>

        {!collapsed ? (
          <Card className="rounded-3xl border-none bg-secondary shadow-none">
            <CardContent className="grid grid-cols-2 gap-2 p-2">
              <Button
                variant={selectedTheme === "light" ? "outline" : "ghost"}
                className="justify-center rounded-2xl"
                onClick={() => onThemeSelect("light")}
              >
                <Sparkles className="size-4" />
                Light
              </Button>
              <Button
                variant={selectedTheme === "dark" ? "outline" : "ghost"}
                className="justify-center rounded-2xl"
                onClick={() => onThemeSelect("dark")}
              >
                <Moon className="size-4" />
                Dark
              </Button>
            </CardContent>
          </Card>
        ) : null}

        <div className={cn("flex items-center gap-3 rounded-3xl bg-card p-2", collapsed && "justify-center rounded-2xl p-2")}>
          <Avatar className="size-11">
            <AvatarFallback>PW</AvatarFallback>
          </Avatar>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Pratheek Wilson</p>
              <p className="truncate text-sm text-muted-foreground">pratheek@gitchat.dev</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ProjectDashboard() {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedNav, setSelectedNav] = useState("AI Chat");
  const [selectedTheme, setSelectedTheme] = useState<"light" | "dark">("light");

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          "hidden border-r border-border bg-white lg:flex lg:flex-col",
          isSidebarCollapsed ? "lg:w-[92px]" : "lg:w-[252px]"
        )}
      >
        <SidebarContent
          collapsed={isSidebarCollapsed}
          selectedNav={selectedNav}
          selectedTheme={selectedTheme}
          onNavSelect={setSelectedNav}
          onThemeSelect={setSelectedTheme}
        />
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="border-b border-border bg-white/90 px-4 py-3 backdrop-blur lg:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Sheet open={isMobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden">
                    <PanelLeft className="size-4" />
                    <span className="sr-only">Open sidebar</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[88vw] max-w-[300px] p-0">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Navigation</SheetTitle>
                    <SheetDescription>Open workspace sections and recent chats.</SheetDescription>
                  </SheetHeader>
                  <SidebarContent
                    selectedNav={selectedNav}
                    selectedTheme={selectedTheme}
                    onNavSelect={setSelectedNav}
                    onThemeSelect={setSelectedTheme}
                    onItemAction={() => setMobileNavOpen(false)}
                  />
                </SheetContent>
              </Sheet>

              <Button
                variant="outline"
                size="icon"
                className="hidden lg:inline-flex"
                onClick={() => setSidebarCollapsed((current) => !current)}
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="size-4" />
                ) : (
                  <ChevronLeft className="size-4" />
                )}
                <span className="sr-only">Toggle sidebar</span>
              </Button>

              <Button variant="outline" size="icon" className="rounded-2xl">
                <Bot className="size-4 text-slate-500" />
              </Button>

              <div className="min-w-0">
                <p className="truncate text-xl font-semibold tracking-[-0.03em]">AI Chat</p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
              <div className="relative min-w-0 md:w-[260px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="h-11 pl-9 pr-14" placeholder="Search..." />
                <Badge
                  variant="secondary"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px]"
                >
                  K
                </Badge>
              </div>

              <Button variant="outline" className="h-11 justify-between rounded-2xl px-4 md:min-w-[150px]">
                <span className="flex items-center gap-2">
                  <WandSparkles className="size-4 text-muted-foreground" />
                  GitChat 2.0
                </span>
                <ChevronDown className="size-4 text-muted-foreground" />
              </Button>

              <Button className="h-11 rounded-2xl px-5">
                <Plus className="size-4" />
                Create task
              </Button>
            </div>
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col">
          <ScrollArea className="flex-1">
            <div className="mx-auto flex w-full max-w-[1080px] flex-col px-4 py-8 lg:px-6 lg:py-10">
              <section className="flex flex-col items-center px-4 pb-10 pt-6 text-center">
                <div className="relative mb-10 flex size-28 items-center justify-center rounded-full bg-primary/12">
                  <div className="absolute inset-0 rounded-full bg-primary/15 blur-3xl" />
                  <div className="absolute inset-4 rounded-full bg-primary/20 blur-2xl" />
                  <div className="relative size-16 rounded-full bg-gradient-to-br from-emerald-300 via-primary to-emerald-500 shadow-[0_20px_70px_rgba(34,197,94,0.45)]" />
                </div>
                <h1 className="max-w-[720px] text-balance text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl">
                  Welcome to GitChat AI
                </h1>
                <p className="mt-5 max-w-[560px] text-lg leading-8 text-muted-foreground">
                  Get started by giving GitChat a task and let the workspace handle the rest.
                  Not sure where to begin? Try one of these prompt directions.
                </p>
              </section>

              <section className="grid gap-5 md:grid-cols-3">
                {promptCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <Card key={card.title} className="rounded-[30px] border-border/80">
                      <CardHeader className="space-y-4">
                        <div
                          className={cn(
                            "flex size-12 items-center justify-center rounded-2xl",
                            card.tint
                          )}
                        >
                          <Icon className={cn("size-5", card.iconClassName)} />
                        </div>
                        <div className="space-y-2">
                          <CardTitle className="text-[1.75rem] leading-10">{card.title}</CardTitle>
                          <CardDescription className="text-base leading-8">
                            {card.description}
                          </CardDescription>
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
              </section>
            </div>
          </ScrollArea>

          <div className="border-t border-border bg-background/80 px-4 py-4 backdrop-blur lg:px-6">
            <div className="mx-auto w-full max-w-[1080px]">
              <Card className="overflow-hidden rounded-[28px] border-primary/90 shadow-[0_18px_60px_rgba(34,197,94,0.06)]">
                <CardContent className="p-0">
                  <div className="relative">
                    <Textarea
                      placeholder="Ask me anything..."
                      className="min-h-[122px] resize-none border-0 bg-transparent px-5 py-5 pr-16 text-lg shadow-none focus-visible:ring-0"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-4 top-4 rounded-full text-muted-foreground"
                    >
                      <SendHorizonal className="size-5" />
                      <span className="sr-only">Send prompt</span>
                    </Button>
                  </div>

                  <Separator />

                  <div className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button variant="ghost" className="rounded-2xl text-muted-foreground">
                        <Paperclip className="size-4" />
                        Attach
                      </Button>
                      <Button variant="ghost" className="rounded-2xl text-muted-foreground">
                        <Mic className="size-4" />
                        Voice Message
                      </Button>
                      <Button variant="ghost" className="rounded-2xl text-muted-foreground">
                        <Sparkles className="size-4" />
                        Browse Prompts
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">0/1500</p>
                  </div>
                </CardContent>
              </Card>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                GitChat may display inaccurate info, so double check important responses.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
