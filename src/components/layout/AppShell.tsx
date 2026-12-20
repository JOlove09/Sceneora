import Navbar from "./Navbar";
import Footer from "./Footer";
export default function AppShell({children}: {children: React.ReactNode}) { return <div className="min-h-screen bg-[#0B0B0F]"><Navbar/>{children}<Footer/></div>; }
