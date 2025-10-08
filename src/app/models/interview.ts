export interface Interview {
  id: number;
  applicationId: number;
  interviewDate: string; // ISO string
  interviewer?: string;
  notes?: string;
  status: string;
}
