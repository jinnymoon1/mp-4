import Link from "next/link";

export default function Nav() {
    return (
        <nav>
            <ul>
                <li>
                    <Link href="/">NASA APOD Explorer</Link>
                </li>
            </ul>
        </nav>
    );
}