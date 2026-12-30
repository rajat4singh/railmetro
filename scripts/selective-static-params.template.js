
export async function generateStaticParams() {
  // Only pre-generate priority metros to prevent size bloat
  const PRIORITY_METROS = ["delhi","mumbai","bangalore","chennai","kolkata"];
  
  return metros
    .filter(metro => PRIORITY_METROS.includes(metro.id))
    .map((metro) => ({
      metro: metro.id,
    }));
}

// Enable ISR for non-priority pages
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour
