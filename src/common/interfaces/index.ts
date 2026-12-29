export type TechCategory = 'FRONTEND' | 'BACKEND' | 'DATABASE' | 'TOOLS' | 'OTHERS';
export type MediaType = 'IMAGE' | 'VIDEO';

export interface TechStackRequest {
  name: string;
  iconUrl: string | null;
  proficiency: string | null;
  category: TechCategory;
}

export interface TechStack extends TechStackRequest {
  id: number;
}

export interface ProjectMedia {
  id?: number;
  mediaUrl: string;
  mediaType: MediaType;
  thumbnail: boolean;
}

export interface ProjectRequest {
  title: string;
  slug: string;
  shortDescription: string;
  /** Markdown */
  content: string;
  thumbnail: string;
  githubUrl: string;
  demoUrl: string;
  hasMobileApp: boolean;
  appStoreUrl: string;
  googlePlayUrl: string;
  published: boolean;
  sortOrder: number;
  techStackIds: number[];
  mediaList: ProjectMedia[];
}

export interface Project
  extends Omit<
    ProjectRequest,
    'techStackIds' | 'githubUrl' | 'demoUrl' | 'appStoreUrl' | 'googlePlayUrl'
  > {
  id: number;
  githubUrl: string | null;
  demoUrl: string | null;
  appStoreUrl: string | null;
  googlePlayUrl: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  techStacks: TechStack[];
}

export interface CertificateRequest {
  name: string;
  organization: string;
  issueDate: string | null;
  expirationDate: string | null;
  credentialUrl: string | null;
  imageUrl: string | null;
}

export interface Certificate extends CertificateRequest {
  id: number;
}

export interface SeoMetadata {
  pageUrl: string;
  title: string | null;
  description: string | null;
  keywords: string | null;
  ogImage: string | null;
  canonicalUrl: string | null;
  h1Override: string | null;
}

export interface SiteProfile {
  portraitUrl: string | null;
}

export interface ContactRequest {
  fullName: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactMessage {
  id: number;
  fullName: string;
  email: string;
  subject: string | null;
  message: string;
  createdAt: string | null;
}

export interface DashboardSummary {
  stats: { totalProjects: number; totalCertificates: number; totalViews: number };
  chartData: { date: string; views: number }[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface CurrentUser {
  id: number;
  username: string;
  email: string;
  fullName: string | null;
  role: string;
}

export interface LoginResponse {
  accessToken: string;
  user: CurrentUser;
}

export interface UploadedMedia {
  url: string;
  resource_type: string;
}
