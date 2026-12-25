import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost-mail">
      <div className="postcard">
        <p className="kicker">404 / Return to sender</p>
        <h1>This postcard got lost.</h1>
        <Link href="/">Back to Ismail&apos;s portfolio &rarr;</Link>
      </div>
    </main>
  );
}
