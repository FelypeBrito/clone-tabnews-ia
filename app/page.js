import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <h1>
        <Link href="/amor">Click aqui</Link>
      </h1>
    </main>
  );
}
