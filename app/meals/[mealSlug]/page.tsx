export default async function MealDetailsPage({params: paramsPromise}: {params: Promise<{mealSlug: string}>}) {
    const params = await paramsPromise;
  return (
    <main>
      <h1 style={{ color: 'white', textAlign: 'center' }}>
        Welcome to the Meal Details Page!
      </h1>
      <p style={{ color: 'white', textAlign: 'center' }}>
        You are viewing the meal with mealSlug: {params.mealSlug}
      </p>
    </main>
  );
}