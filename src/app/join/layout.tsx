import { Suspense } from "react";

export default function JoinLayout({
  children,
  auth,
}: Readonly<{
  children: React.ReactNode;
  auth: React.ReactNode;
}>) {
  return <Suspense>{children}{auth}</Suspense>;
}