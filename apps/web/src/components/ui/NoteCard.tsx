import Tag from "./Tag";
import "./NoteCard.css";

type NoteCardProps = {
    image: string;
    title: string;
    subject: string;
    author: string;
    likes: number;
    comments: number;
};

export default function NoteCard({
    image,
    title,
    subject,
    author,
    likes,
    comments
}: NoteCardProps) {
    return (
        <article className="note-card">
            <div className="note-image">
                <img src={image} alt={title} />
                <div className="note-card-tag">
                    <Tag label={subject} />
                </div>
            </div>

            <h2 className="note-title">{title}</h2>

            <div className="note-author">
                <svg width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor"
                    strokeWidth="1.5" aria-hidden="true">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M3 22v-2a9 9 0 0 1 18 0v2Z" />
                </svg>
                <span>• {author}</span>
            </div>

            <div className="note-stats">
                <span>
                    <svg width="20" height="20" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        strokeWidth="2" aria-hidden="true">
                        <path d="M12 21S2 14 2 7a5.5 5.5 0 0 1 10-3
                        5.5 5.5 0 0 1 10 3c0 7-10 14-10 14Z" />
                    </svg>
                    {likes}
                </span>

                <span>
                    <svg width="20" height="20" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        strokeWidth="2" aria-hidden="true">
                        <path d="M21 11.5a9 9 0 0 1-9 9
                        10 10 0 0 1-4-.8L3 21l1.3-5
                        A9 9 0 1 1 21 11.5Z" />
                    </svg>
                    {comments}
                </span>
            </div>
        </article>
    );
}