export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Skills {
  hardSkills: string[];
  technologies: string[];
  tools: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}
