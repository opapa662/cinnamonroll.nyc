// scripts/add-thea-beepublic.ts
// Usage: npx tsx --env-file=.env.local scripts/add-thea-beepublic.ts

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const spots = [
  {
    name: "Thea",
    display_name: "Thea",
    latitude: 40.6860452,
    longitude: -73.9726635,
    neighborhood: "Fort Greene",
    borough: "Brooklyn",
    location_type: "Bakery",
    formatted_address: "17 Greene Ave, Brooklyn, NY 11238",
    website: "https://www.theabakerynyc.com",
    instagram: "theabakerynyc",
    status: "open",
    visible: true,
  },
  {
    name: "BEEpublic",
    display_name: "BEEpublic",
    latitude: 40.7025544,
    longitude: -73.9859841,
    neighborhood: "DUMBO",
    borough: "Brooklyn",
    location_type: "Café",
    formatted_address: "181 Front St, Brooklyn, NY 11201",
    website: "https://beepublic.com",
    instagram: "beepubliccoffee",
    status: "open",
    visible: true,
  },
];

async function main() {
  for (const spot of spots) {
    const { error } = await supabase.from("locations").insert(spot);
    if (error) {
      console.error(`Failed to insert ${spot.name}:`, error.message);
    } else {
      console.log(`✓ Inserted ${spot.display_name} (${spot.neighborhood})`);
    }
  }
}

main();
