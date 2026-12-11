import { hobbies as fallbackHobbies, profile as fallbackProfile, projects as fallbackProjects, skills as fallbackSkills } from "../data/portfolio";
import { isSupabaseConfigured, STORAGE_BUCKET, supabase } from "./supabase";

export type PortfolioProfile = typeof fallbackProfile & { avatar?: string };
export type PortfolioProject = (typeof fallbackProjects)[number];
export type PortfolioSkill = (typeof fallbackSkills)[number];
export type PortfolioHobby = (typeof fallbackHobbies)[number] & { description?: string };
export type PortfolioExperience = {
  id: number;
  position: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
};

type Row = Record<string, unknown>;

const text = (row: Row, ...keys: string[]) => {
  for (const key of keys) {
    if (typeof row[key] === "string") return row[key] as string;
  }
  return undefined;
};

const list = (value: unknown, fallback: string[] = []) => {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      if (Array.isArray(parsed)) return parsed.filter((item): item is string => typeof item === "string");
    } catch { /* Keep the fallback when a text column is not JSON. */ }
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return fallback;
};

const bool = (value: unknown, fallback: boolean) => typeof value === "boolean" ? value : fallback;

async function selectRows(table: string): Promise<Row[]> {
  if (!supabase || !isSupabaseConfigured) return [];
  const { data, error } = await supabase.from(table).select("*");
  if (error || !data) return [];
  return data as Row[];
}

export async function loadProfile(): Promise<PortfolioProfile> {
  const rows = await selectRows("profile");
  const row = rows[0];
  if (!row) return fallbackProfile;
  return {
    ...fallbackProfile,
    ...row,
    name: text(row, "name") ?? fallbackProfile.name,
    firstName: text(row, "first_name", "firstName") ?? fallbackProfile.firstName,
    lastName: text(row, "last_name", "lastName") ?? fallbackProfile.lastName,
    role: text(row, "role") ?? fallbackProfile.role,
    school: text(row, "school") ?? fallbackProfile.school,
    class: text(row, "class") ?? fallbackProfile.class,
    major: text(row, "major") ?? fallbackProfile.major,
    location: text(row, "location") ?? fallbackProfile.location,
    shortLocation: text(row, "short_location", "shortLocation") ?? fallbackProfile.shortLocation,
    locationUrl: text(row, "location_url", "locationUrl") ?? fallbackProfile.locationUrl,
    birthDate: text(row, "birth_date", "birthDate") ?? fallbackProfile.birthDate,
    email: text(row, "email") ?? fallbackProfile.email,
    phone: text(row, "phone") ?? fallbackProfile.phone,
    github: text(row, "github") ?? fallbackProfile.github,
    instagram: text(row, "instagram") ?? fallbackProfile.instagram,
    tiktok: text(row, "tiktok") ?? fallbackProfile.tiktok,
    description: text(row, "description") ?? fallbackProfile.description,
    about: list(row.about, fallbackProfile.about),
    avatar: text(row, "avatar_url", "avatar")
  };
}

export async function loadProjects(): Promise<PortfolioProject[]> {
  const rows = await selectRows("projects");
  if (!rows.length) return fallbackProjects;
  return rows.map((row, index) => ({
    id: Number(row.id ?? index + 1),
    title: text(row, "title") ?? "Untitled project",
    description: text(row, "description") ?? "",
    detail: text(row, "detail") ?? text(row, "description") ?? "",
    features: list(row.features),
    image: text(row, "image_url", "image") ?? "",
    tech: list(row.tech ?? row.technologies),
    status: text(row, "status") ?? "Project",
    repo: text(row, "repo", "repository_url") ?? "",
    demo: text(row, "demo", "demo_url") ?? "",
    featured: bool(row.featured, false)
  }));
}

export async function loadSkills(): Promise<PortfolioSkill[]> {
  const rows = await selectRows("skills");
  if (!rows.length) return fallbackSkills;
  return rows.map((row) => ({
    name: text(row, "name") ?? "Skill",
    category: text(row, "category") ?? "Tools",
    level: text(row, "level") ?? "Currently Learning",
    icon: text(row, "icon", "icon_url") ?? ""
  }));
}

export async function loadHobbies(): Promise<PortfolioHobby[]> {
  const rows = await selectRows("hobbies");
  if (!rows.length) return fallbackHobbies;
  return rows.map((row) => ({
    title: text(row, "title", "name") ?? "Hobi",
    image: text(row, "image_url", "image") ?? "",
    description: text(row, "description") ?? ""
  }));
}

export async function loadExperiences(): Promise<PortfolioExperience[]> {
  const rows = await selectRows("experiences");
  return rows
    .filter((row) => row.published !== false)
    .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
    .map((row, index) => ({
      id: Number(row.id ?? index + 1),
      position: text(row, "position") ?? "Pengalaman",
      organization: text(row, "organization") ?? "",
      location: text(row, "location") ?? "",
      startDate: text(row, "start_date", "startDate") ?? "",
      endDate: text(row, "end_date", "endDate") ?? "",
      description: text(row, "description") ?? ""
    }));
}

export async function uploadPortfolioImage(file: File) {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
  const extension = file.name.split(".").pop() || "webp";
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, { upsert: false });
  if (error) throw error;
  return supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}
