import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
    title: "NASA APOD Explorer",
    description: "CS391 MP-4 NASA API project",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body>
                <Nav />
                    <main>{children}</main>
            </body>
        </html>
    );
}