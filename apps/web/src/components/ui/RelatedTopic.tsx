
import "./RelatedTopic.css";

type RelatedTopicProps = {
    label: string;
    selected?: boolean;
    onClick?: () => void;
};

export default function RelatedTopic({
    label,
    selected = false,
    onClick
}: RelatedTopicProps) {
    return (
        <button
            type="button"
            className={`related-topic ${selected ? "selected" : ""}`}
            onClick={onClick}
            aria-pressed={selected}
        >
            {label}
        </button>
    );
}
