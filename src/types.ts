export interface ServiceType {
  id: string;
  title: string;
  description: string;
  extendedDetails: string[];
  icon: string; // lucide icon name
  imageUrl?: string;
  siteProcess?: string[];
}

export interface ProjectType {
  id: string;
  title: string;
  location: string;
  description: string;
  imageUrl: string;
  equipmentUsed: string[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Super Admin" | "Employee";
  addedBy: string;
  createdAt: any;
  photoURL?: string;
}

export interface dbProjectType {
  id: string;
  name: string;
  clientName: string;
  location: string;
  description: string;
  surveyType: string;
  status: "Active" | "Completed" | "Pending";
  startDate: string;
  completionDate?: string;
  coverImage: string;
  gallery: string[];
  internalNotes: string;
  createdAt: any;
  updatedAt: any;
  updatedBy: string;
  
  // Method Location & Coordinates
  latitude?: number;
  longitude?: number;
  googleMapsLink?: string;
  address?: string;
  village?: string;
  taluk?: string;
  district?: string;
  state?: string;
  pinCode?: string;
  
  // Field Operations Team
  operatorName?: string;
  assistantSurveyors?: string[];
  siteSupervisor?: string;
  equipmentUsed?: string;
  workDate?: string;
  shift?: "Morning" | "Afternoon" | "Night" | "Full Day";

  // Chronological Daily Site Logs
  dailyLogs?: DailySiteLog[];
}

export interface DailySiteLog {
  id: string;
  date: string;
  operator: string;
  assistants: string[];
  workPerformed: string;
  benchmarksCreated?: string;
  remarks?: string;
  photos?: string[];
  uploadedFiles?: { name: string; url: string; size?: number }[];
  createdAt: string;
}

export interface BookmarkRecord {
  id: string;
  projectId: string;
  benchmarkId: string;
  easting: string;
  northing: string;
  elevation: string;
  latitude: string;
  longitude: string;
  description: string;
  photograph: string;
  createdAt: any;
}

export interface ProjectDocument {
  id: string;
  projectId: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: any;
  isAdminOnly?: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  action: string;
  timestamp: any;
}

