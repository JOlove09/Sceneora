import { Suspense } from "react";
import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import AuthForm from "@/components/account/AuthForm";
export const metadata:Metadata={title:"Sign in"};
export default function LoginPage(){return <AppShell><main className="px-6 py-16"><Suspense fallback={<p className="text-center">Loading sign in…</p>}><AuthForm mode="login"/></Suspense></main></AppShell>}
