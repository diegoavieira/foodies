import Link from 'next/link';

export default function MealsPage() {
  return (
    <main>
      <h1 style={{ color: 'white', textAlign: 'center' }}>Welcome to the Meals Page!</h1>
      <p style={{ color: 'white', textAlign: 'center' }}>
        <Link href="/meals/share">Go to Share Meal Page</Link>
      </p>
      <p style={{ color: 'white', textAlign: 'center' }}>
        <Link href="/meals/meal-1">Go to Meal 1 Detail Page</Link>
      </p>
    </main>
  );
}
