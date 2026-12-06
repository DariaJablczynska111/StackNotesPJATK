import type { ReactNode } from "react";
import "./Sidebar.css";

type SidebarProps = {
    children: ReactNode;
};

export default function Sidebar({ children }: SidebarProps) {
    return (
        <aside className="sidebar">
           <div className="sidebar-logo">
    <img src="/logo.svg" alt="" className="logo-icon" />
    <img src="/StackNotesPJATK.svg" alt="StackNotesPJATK" className="logo-name" />
</div>

            <nav className="sidebar-navigation">
                {children}
            </nav>
        </aside>
    );
}