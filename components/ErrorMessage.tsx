interface ErrorMessageProps {
    message: string;
}

export default function ErrorMessage(props: ErrorMessageProps) {
    return <div className="error-box">{props.message}</div>;
}