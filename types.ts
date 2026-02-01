
export enum PSStatus {
  DRAFT = 'Draft',
  SUBMITTED = 'Submitted',
  UNDER_REVIEW = 'Under Review',
  APPROVED = 'Approved',
  REVISION_NEEDED = 'Revision Needed'
}

export interface ProblemStatement {
  id: string;
  title: string;
  category: string;
  status: PSStatus;
  lastUpdated: string;
  facultyOwner: string;
  spoc: string;
  description: string;
  submissionDate?: string;
}

export interface Message {
  id: string;
  psId: string;
  psTitle: string;
  sender: 'Institution Admin' | 'Dept Admin';
  content: string;
  timestamp: string;
  unread: boolean;
}

export interface User {
  id: string;
  name: string;
  role: 'Department Admin';
  email: string;
  department: string;
  facultyId: string;
  institution: string;
}
