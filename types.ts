export interface CompanyProfile {
  name: string;
  domain: string;
  description: string;
  industry: {
    sub_industry: string;
    sector: string;
    sic_code: string;
    sic_description: string;
  };
  contact: {
    email: string | null;
    phone: string | null;
    address: string | null;
  };
  keyPeople: Person[];
  techStack: string[];
  locations: string[];
  confidenceScore: number; // 0-100
}

export interface Person {
  name: string;
  role: string;
}

export interface IndustryRecord {
  sub_industry: string;
  industry: string;
  sector: string;
  sic_code: string;
  sic_description: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING', // Simulating parsing HTML files
  ANALYZING = 'ANALYZING', // Calling LLM
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface GraphNode {
  id: string;
  group: 'company' | 'person' | 'tech' | 'location' | 'industry';
  val: number; // radius
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}