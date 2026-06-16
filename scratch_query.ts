import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://walckzifjeuxxjvohdop.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_na55-cDFOFoPBcezW7eYiw_AiSQWlEJ";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function main() {
  console.log("Querying Supabase...");

  // Let's query distinct categories
  const { data: jobs, error } = await supabase.from("jobs").select("category");
  if (error) {
    console.error("Error:", error);
    return;
  }
  const categories = new Set(jobs.map((j) => j.category));
  console.log("Distinct Categories in DB:", Array.from(categories));

  const govtJobs = jobs.filter((j) => j.category === "Government-jobs");
  console.log("Government-jobs count in DB:", govtJobs.length);
  const govtJobsSpace = jobs.filter((j) => j.category === "Government Jobs");
  console.log("Government Jobs count in DB:", govtJobsSpace.length);
}

main().catch(console.error);
