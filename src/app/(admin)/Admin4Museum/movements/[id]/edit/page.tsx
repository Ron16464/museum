import EditMovementPage from "./form";

export const dynamic = 'force-dynamic';

// Disable static generation for admin pages in export
// Disable static generation for admin pages in export
export async function generateStaticParams() {
  return [];
}
export const dynamicParams = false;

export default function Page() {
  return <EditMovementPage />;
}
