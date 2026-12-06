import type { ReactNode } from "react";
import "./NavigationItem.css";

type NavigationItemProps = {
    label: string;
    icon: ReactNode;
    active?: boolean;
    onClick?: () => void;
};

export default function NavigationItem({
    label,
    icon,
    active = false,
    onClick
}: NavigationItemProps) {
    return (
        <button
            type="button"
            className={`navigation-item ${active ? "active" : ""}`}
            onClick={onClick}
            aria-current={active ? "page" : undefined}
        >
            <span className="navigation-icon">
                {icon}
            </span>

            <span className="navigation-label">
                {label}
            </span>
        </button>
    );
}