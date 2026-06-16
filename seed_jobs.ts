import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://walckzifjeuxxjvohdop.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_na55-cDFOFoPBcezW7eYiw_AiSQWlEJ";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const MOCK_JOBS = [
  {
    id: "e5792994-0cb8-48b7-ad02-3c8c679a0b12",
    title: "NML Recruitment 2026 – 22 MTS Vacancies | Apply Online",
    company: "Government Jobs",
    location: "Jamshedpur, Chennai, Digha",
    job_type: "Full Time",
    category: "Government-jobs",
    created_at: "2026-01-05T00:00:00.000Z",
    description:
      "National Metallurgical Laboratory (NML) Jamshedpur invites applications for Multi-Tasking Staff vacancies.",
    requirements: "Candidates must have passed 10th standard or equivalent.",
    apply_link: "https://nmlindia.org",
  },
  {
    id: "1098b1b2-132d-45bf-9bd4-e53b47c0ea41",
    title: "Data Analyst",
    company: "Euromonitor International",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-08-01T00:00:00.000Z",
    description: "We are seeking a Data Analyst to join our team in Bengaluru.",
    requirements: "Experience with SQL, Python, and data visualization tools.",
    apply_link: "https://euromonitor.com",
  },
  {
    id: "b59a6ea7-e1ad-4672-9bd8-47c0a87612c6",
    title: "Junior Data Analyst",
    company: "Winfrox",
    location: "Remote",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-08-01T00:00:00.000Z",
    description: "Junior Data Analyst opportunity with Winfrox. Remote location.",
    requirements: "Basic data analysis knowledge, Excel, SQL.",
    apply_link: "https://winfrox.com",
  },
  {
    id: "d412e87c-33b8-4c8d-9a0d-27b2a95c4793",
    title: "Analyst 2",
    company: "JCPenney",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-07-31T00:00:00.000Z",
    description: "Analyst 2 opening at JCPenney, Bengaluru.",
    requirements: "Data reporting, visualization, dashboards.",
    apply_link: "https://jcpenney.com",
  },
  {
    id: "f81c96da-ea22-4ccb-9b41-9a72df29c32b",
    title: "Data Analyst(VBA and Advanced Excel)",
    company: "Cognizant",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-07-31T00:00:00.000Z",
    description: "Cognizant is hiring Data Analysts with expertise in VBA and Advanced Excel.",
    requirements: "Expert VBA, Excel macros, analytical capabilities.",
    apply_link: "https://cognizant.com",
  },
  {
    id: "a7593c20-b883-49a0-9ad4-2f22b7a9505f",
    title: "Analyst, LMN Insights",
    company: "Lowes",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-07-31T00:00:00.000Z",
    description: "Lowe's India is hiring an Analyst for LMN Insights team in Bengaluru.",
    requirements: "PowerBI, SQL, insights generation.",
    apply_link: "https://lowes.com",
  },
  {
    id: "e829ca1d-72aa-4ff6-993d-3b8e76c12bda",
    title: "Data Operations Analyst",
    company: "ebay",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-07-29T00:00:00.000Z",
    description: "eBay is hiring a Data Operations Analyst to manage ecommerce data systems.",
    requirements: "Data quality, tracking, database querying.",
    apply_link: "https://ebay.com",
  },
  {
    id: "c76a14cd-9da8-4ffc-99d8-2b87612f0a82",
    title: "Analyst, Forecasting",
    company: "Concentrix",
    location: "Bengaluru",
    job_type: "Full Time",
    category: "Data Analyst/Data Scientist",
    created_at: "2025-07-28T00:00:00.000Z",
    description: "Concentrix is hiring a Forecasting Analyst for customer experience operations.",
    requirements: "Forecasting models, stats, queue analytics.",
    apply_link: "https://concentrix.com",
  },
];

async function seed() {
  console.log("Seeding jobs into Supabase...");

  // First clear any existing mock jobs to prevent duplication
  const ids = MOCK_JOBS.map((j) => j.id);
  await supabase.from("jobs").delete().in("id", ids);

  const { data, error } = await supabase.from("jobs").insert(MOCK_JOBS);
  if (error) {
    console.error("Error seeding jobs:", error);
  } else {
    console.log("Successfully seeded 8 jobs!");
  }
}

seed().catch(console.error);
