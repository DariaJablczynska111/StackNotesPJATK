import { useState } from "react";
import "./Tag.css";

type TagProps = {
    label: string;
};

export default function Tag({ label }: TagProps) {
    const [selected, setSelected] = useState(false);

    return (
        <button
            type="button"
            className={`note-tag ${selected ? "selected" : ""}`}
            aria-pressed={selected}
            onClick={() => setSelected(!selected)}
        >
            {label}
        </button>
    );
}