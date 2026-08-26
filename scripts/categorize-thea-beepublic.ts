// npx tsx --env-file=.env.local scripts/categorize-thea-beepublic.ts
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const updates: Array<{ name: string; data: Record<string, unknown> }> = [
    {
      name: "Thea",
      data: {
        roll_style: "Classic American",
        frosting_types: ["buttermilk glaze"],
        gluten_free: false,
        dairy_free: false,
        vegan: false,
        price_approx: "$6",
      },
    },
    {
      name: "BEEpublic",
      data: {
        roll_style: "Classic American",
        frosting_types: ["vegan glaze"],
        gluten_free: false,
        dairy_free: true,
        vegan: true,
        price_approx: null,
      },
    },
  ];

  for (const { name, data } of updates) {
    const { error } = await supabase.from("locations").update(data).eq("name", name);
    if (error) console.error(`Failed to update ${name}:`, error.message);
    else console.log(`✓ Categorized ${name}`);
  }
}

main();
