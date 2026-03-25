import { Sidebar } from "@/components/layout/sidebar";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="page-grid min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:gap-6 lg:px-8">
        <Sidebar />
        <main className="flex-1 rounded-[2rem] border border-white/70 bg-white/50 p-5 shadow-panel backdrop-blur sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
