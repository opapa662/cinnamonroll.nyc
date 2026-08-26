// npx tsx --env-file=.env.local scripts/clear-bad-place-ids.ts
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const { data, error } = await supabase
    .from("locations")
    .update({ google_place_id: null, google_rating: null, google_hours: null, google_photos: null })
    .in("name", ["Cinnamania!", "NYC Cinnamon Rolls"])
    .select("name");

  if (error) console.error(error.message);
  else console.log("Cleared:", data.map((r) => r.name).join(", "));
}

main();
