import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found · Onkey', alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main className="container">
      <h1>There is nothing at this address.</h1>
      <p><a href="/">Go to the Onkey home page</a></p>
    </main>
  );
}
