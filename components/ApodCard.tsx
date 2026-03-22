import Link from "next/link";

interface ApodCardProps {
    title: string;
    explanation: string;
    url: string;
    date: string;
    mediaType: string;
    showLink?: boolean;
}

export default function ApodCard(props: ApodCardProps) {
    return (
        <article className="apod-card">
            <h2>{props.title}</h2>

            <div className="apod-meta">
                <strong>Date:</strong> {props.date}
            </div>

            {props.mediaType === "image" ? (
                <img className="apod-image" src={props.url} alt={props.title} />
            ) : (
                <p>This APOD entry is not an image.</p>
            )}

            <p>{props.explanation}</p>

            {props.showLink !== false ? (
                <Link className="apod-link" href={`/date/${props.date}`}>
                    View This Date Page
                </Link>
            ) : null}
        </article>
    );
}