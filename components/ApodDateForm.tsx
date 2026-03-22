"use client";

import { FormEvent, useState } from "react";

interface ApodDateFormProps {
    onSearch: (date: string) => void;
}

export default function ApodDateForm(props: ApodDateFormProps) {
    const [date, setDate] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        props.onSearch(date);
    }

    return (
        <section className="form-card">
            <form onSubmit={handleSubmit}>
                <label htmlFor="date">Choose a date</label>
                <input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                />
                <button type="submit">Search</button>
            </form>
        </section>
    );
}