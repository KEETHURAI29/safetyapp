"use client";

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  LayoutGrid,
  LogOut,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  const handleLogout = () => {
    // In a real app, handle logout logic here
    router.push("/");
  };

  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="flex items-center gap-2 text-primary font-headline">
            <ShieldCheck className="h-7 w-7" />
            <span className="text-xl font-semibold">Sentinel</span>
          </Link>
          <div className="flex-1" />
          <SidebarTrigger className="ml-auto md:hidden" />
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname === "/dashboard"}
                tooltip="Dashboard"
              >
                <LayoutGrid />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/dashboard/contacts" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname === "/dashboard/contacts"}
                tooltip="Contacts"
              >
                <Users />
                <span>Emergency Contacts</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/dashboard/safe-places" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname === "/dashboard/safe-places"}
                tooltip="Safe Places"
              >
                <MapPin />
                <span>Nearby Safe Places</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/fake-call" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname === "/fake-call"}
                tooltip="Fake Call"
              >
                <Phone />
                <span>Simulate Call</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={userAvatar?.imageUrl} alt="User avatar" data-ai-hint={userAvatar?.imageHint} />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-foreground">Jane Doe</span>
            <span className="text-xs text-muted-foreground">jane.doe@example.com</span>
          </div>
          <SidebarMenuButton variant="ghost" size="icon" className="ml-auto" onClick={handleLogout} tooltip="Log Out">
            <LogOut />
          </SidebarMenuButton>
        </div>
      </SidebarFooter>
    </>
  );
}
