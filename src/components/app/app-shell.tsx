import type { ReactNode } from "react";

import { BottomNavigation } from "@/components/app/bottom-navigation";
import { MotionContainer } from "@/components/ui/motion-container";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-background">
      <main className="min-h-screen px-5 pb-32 pt-6 sm:px-6">
        <MotionContainer>{children}</MotionContainer>
      </main>
      <BottomNavigation />
    </div>
  );
}
