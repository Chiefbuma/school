import PublicLayout from "@/components/layouts/PublicLayout";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}
