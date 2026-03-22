"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ApodCard from "../../../components/ApodCard";
import ErrorMessage from "../../../components/ErrorMessage";

interface ApodData {
    title: string;
    explanation: string;
    url: string;
    date: string;
    media_type: string;
}

export default function DatePage() {
    const params = useParams();
    const date = params.date as string;

    const [apod, setApod] = useState<ApodData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadApodByDate() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(`/api/apod/${date}`);
                const data = await response.json();

                if (!response.ok) {
                    setApod(null);
                    setError(data.error ?? "Something went wrong.");
                    setLoading(false);
                    return;
                }

                setApod(data.apod);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setApod(null);
                setError("Network error. Please try again later.");
                setLoading(false);
            }
        }

        if (date) {
            loadApodByDate();
        }
    }, [date]);

    return (
        <section className="page-section">
            <h1>NASA APOD for {date}</h1>
            <p className="subtitle">Here is the Astronomy Picture of the Day for the selected date.</p>

            {loading && <p className="status-message">Loading...</p>}
            {!loading && error && <ErrorMessage message={error} />}
            {!loading && !error && apod && (
                <ApodCard
                    title={apod.title}
                    explanation={apod.explanation}
                    url={apod.url}
                    date={apod.date}
                    mediaType={apod.media_type}
                    showLink={false}
                />
            )}
        </section>
    );
}