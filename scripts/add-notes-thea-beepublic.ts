// npx tsx --env-file=.env.local scripts/add-notes-thea-beepublic.ts
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const updates = [
  {
    name: "Thea",
    notes: "Fort Greene bakery from a Sullivan Street and Milk Bar alumna. Classic American roll with a buttermilk glaze — $6, simple and well-executed.",
  },
  {
    name: "BEEpublic",
    notes: "Fully vegan café in DUMBO. The cinnamon roll is $6, chewy, and plant-based without tasting like it — one of the better vegan rolls in the city.",
  },
];

async function main() {
  for (const { name, notes } of updates) {
    const { error } = await supabase.from("locations").update({ notes }).eq("name", name);
    if (error) console.error(`Failed to update ${name}:`, error.message);
    else console.log(`✓ Notes set for ${name}`);
  }
}

main();
