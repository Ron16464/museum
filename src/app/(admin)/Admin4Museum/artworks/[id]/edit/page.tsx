
import EditArtworkPage from "./form";

// Disable static generation for admin pages in export
// Disable static generation for admin pages in export
export async function generateStaticParams() {
  return [];
}
export const dynamicParams = true; // Allow dynamic IDs not returned by generateStaticParams
export const dynamic = 'force-dynamic';

export default function Page() {
  return <EditArtworkPage />;
}
