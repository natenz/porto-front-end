import { Profile, Experience, Skills, Education, Certification } from "@/types/portofolio";
import { ApiResponse } from "@/types/api";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL as string;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined");
}

async function fetcher<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }

  return res.json() as Promise<T>;
}

export const getProfile = async () => {
  const res = await fetcher<ApiResponse<Profile>>("/profile");
  return res.data;
};

export const getExperience = async () => {
  const res = await fetcher<ApiResponse<Experience[]>>("/experience");
  return res.data;
};

export const getSkills = async () => {
  const res = await fetcher<ApiResponse<Skills>>("/skills");
  return res.data;
};

export const getEducation = async () => {
  const res = await fetcher<ApiResponse<Education>>("/education");
  return res.data;
};

export const getCertifications = async () => {
  const res = await fetcher<ApiResponse<Certification[]>>("/certifications");
  return res.data;
};
