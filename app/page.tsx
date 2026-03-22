"use client";

import { useEffect, useState } from "react";
import ApodDateForm from "../components/ApodDateForm";
import ApodCard from "../components/ApodCard";
import ErrorMessage from "../components/ErrorMessage";

interface ApodData {
  title: string;
  explanation: string;
  url: string;
  date: string;
  media_type: string;
}

export default function Home() {
  const [apod, setApod] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadApod(date?: string) {
    setLoading(true);
    setError("");

    try {
      const url = date ? `/api/apod?date=${encodeURIComponent(date)}` : "/api/apod";
      const response = await fetch(url);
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

  useEffect(() => {
    loadApod();
  }, []);

  return (
      <section className="page-section">
        <h1>NASA APOD Explorer</h1>
        <p className="subtitle">
          Explore NASA&apos;s Astronomy Picture of the Day and search by date.
        </p>

        <ApodDateForm onSearch={loadApod} />

        {loading && <p className="status-message">Loading...</p>}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && apod && (
            <ApodCard
                title={apod.title}
                explanation={apod.explanation}
                url={apod.url}
                date={apod.date}
                mediaType={apod.media_type}
            />
        )}
      </section>
  );
}