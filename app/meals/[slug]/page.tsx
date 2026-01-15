export default async function MealsDetail({params: paramsPromise}: {params: Promise<{slug: string}>}) {
    const params = await paramsPromise;
  return (
    <main>
      <h1 style={{ color: 'white', textAlign: 'center' }}>
        Welcome to the Meals Detail Page!
      </h1>
      <p style={{ color: 'white', textAlign: 'center' }}>
        You are viewing the meal with slug: {params.slug}
      </p>
    </main>
  );
}