import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1 style={{ color: 'white', textAlign: 'center' }}>Time to get started!</h1>
      <p style={{ color: 'white', textAlign: 'center' }}>
        <Link href="/meals">Go to Meals Page</Link>
      </p>
      <p style={{ color: 'white', textAlign: 'center' }}>
        <Link href="/meals/share">Go to Share Meal Page</Link>
      </p>
      <p style={{ color: 'white', textAlign: 'center' }}>
        <Link href="/community">Go to Community Page</Link>
      </p>
    </main>
  );
}
