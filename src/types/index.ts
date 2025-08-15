export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: "New" | "Contacted" | "Qualified" | "Lost";
}

export interface Opportunity {
  id: string;
  name: string;
  stage: "Prospect" | "Proposal" | "Closed-Won" | "Closed-Lost";
  amount?: number;
  accountName: string;
  leadId?: string;
}

export interface FilterState {
  search: string;
  status: string;
  sortBy: "score" | "name";
  sortOrder: "asc" | "desc";
}