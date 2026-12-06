
import { useState } from "react";
import "./SaveButton.css";

export default function SaveButton() {
    const [saved, setSaved] = useState(false);

    return (
        <button
            type="button"
            className={`save-button ${saved ? "saved" : ""}`}
            onClick={() => setSaved(!saved)}
            aria-pressed={saved}
        >
            <svg
                width="31"
                height="35"
                viewBox="0 0 31 35"
                fill={saved ? "#6D94C5" : "none"}
                stroke="#6D94C5"
                strokeWidth="2"
            >
                <path d="M4 1 H27 Q30 1 30 4 V33 L15.5 26 L1 33 V4 Q1 1 4 1 Z" />
            </svg>

            <span>zapisz</span>
        </button>
    );
}
