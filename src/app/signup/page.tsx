import { Suspense } from "react";
import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import AuthForm from "@/components/account/AuthForm";
export const metadata:Metadata={title:"Create account"};
export default function SignUpPage(){return <AppShell><main className="px-6 py-16"><Suspense fallback={<p className="text-center">Loading signup…</p>}><AuthForm mode="signup"/></Suspense></main></AppShell>}
