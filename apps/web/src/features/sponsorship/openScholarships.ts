import type { CustomForm } from '@/features/forms/forms';
import { api, download, upload } from '@/services/api/http';

const B = '/platform/scholarships';

export type TierKey = 'platinum' | 'gold' | 'silver' | 'supporter';
export const TIER_LABEL: Record<TierKey, string> = { platinum: 'Platinum', gold: 'Gold', silver: 'Silver', supporter: 'Supporter' };

export interface ApplicationRow { id: string; programId: string; schoolName: string; city: string; province: string; address: string | null; registrationNo: string | null; contactName: string; contactEmail: string; contactPhone: string; answers: Record<string, unknown>; studentCount: number; status: 'submitted' | 'approved' | 'rejected'; reviewNote: string | null; createdAt: string; program: { id: string; title: string } }
export interface ApplicantRow { id: string; applicationId: string; programId: string; studentName: string; fatherName: string | null; gender: string | null; className: string; level: number; city: string; province: string; answers: Record<string, unknown>; status: string; score: number | null; createdAt: string; application: { id: string; schoolName: string; status: string } }
export interface ApplicationDetail extends ApplicationRow { applicants: ApplicantRow[]; schoolForm: CustomForm; studentForm: CustomForm }
export interface Place { province: string; city: string; count: number }
export interface ApplicantList { total: number; shown: number; rows: ApplicantRow[]; places: Place[] }
export type ApplicantFilter = { programId?: string; province?: string; city?: string; level?: string; gender?: string; status?: string; q?: string };

export interface LedgerSponsor { id: string; name: string; kind: string; contactName: string | null; email: string | null; phone: string | null; notes: string | null; isActive: boolean; websiteUrl: string | null; tagline: string | null; showOnSite: boolean; hasLogo: boolean; programs: number; gifts: number; total: number; tier: TierKey | null }
export interface Gift { id: string; kind: 'cash' | 'in_kind'; description: string | null; amount: number; contributedOn: string; sponsor: { id: string; name: string }; program: { id: string; title: string } | null }
export interface GiftInput { programId?: string | null; kind: 'cash' | 'in_kind'; description?: string; amount: number; contributedOn: string }
export interface Tier { key: TierKey; label: string; from: number }

export interface ProgramHistory { id: string; title: string; sponsor: string | null; status: string; kind: string; createdAt: string; deadline: string | null; period: string | null; schoolsApplied: number; schoolsAccepted: number; studentsApplied: number; studentsSelected: number; winners: number; committed: number; disbursed: number; given: number; feedbackCount: number; rating: number | null }
export interface SponsorHistory { id: string; name: string; kind: string; total: number; gifts: number; lastGift: string | null; programs: number; schools: number; students: number; winners: number; rating: number | null }
export interface SchoolHistory { schoolName: string; city: string; province: string; applications: number; students: number; won: number; lastApplied: string }
export interface Feedback { id: string; programId: string | null; sponsorId: string | null; fromKind: 'school' | 'student' | 'sponsor' | 'team'; fromName: string | null; rating: number | null; comment: string; createdAt: string; program: { id: string; title: string } | null }
export interface FeedbackInput { programId?: string; sponsorId?: string; fromKind: Feedback['fromKind']; fromName?: string; rating?: number; comment: string }

// --- The screening test ---
export interface TestSession { id: string; programId: string; mode: 'centre' | 'school_visit'; title: string; province: string; city: string; venueName: string; venueAddress: string | null; applicationId: string | null; startsAt: string; durationMinutes: number; capacity: number | null; notes: string | null; status: 'planned' | 'confirmed' | 'done' | 'cancelled'; invitedAt: string | null; seated: number; marked: number }
export interface SessionList { testTotalMarks: number; resultsAnnouncedAt: string | null; sessions: TestSession[] }
export interface SessionInput { mode: 'centre' | 'school_visit'; title: string; province?: string; city: string; venueName: string; venueAddress?: string; applicationId?: string | null; startsAt: string; durationMinutes?: number; capacity?: number | null; notes?: string; status?: TestSession['status'] }
export interface SeatingPreview { waiting: number; willSeat: number; unplaced: number; cities: { province: string; city: string; waiting: number; unplaced: number }[] }
export interface RosterRow { id: string; studentName: string; fatherName: string | null; className: string; rollNo: string | null; attended: boolean | null; score: number | null; status: string; application: { schoolName: string; contactName: string; contactPhone: string } }
export interface Roster { session: TestSession & { program: { title: string; testTotalMarks: number } }; totalMarks: number; rows: RosterRow[] }
export interface SeatCandidate { id: string; studentName: string; className: string; city: string; application: { schoolName: string } }
export interface MeritRow { id: string; rank: number; studentName: string; fatherName: string | null; className: string; city: string; province: string; school: string; rollNo: string | null; score: number; status: string }
export interface Merit { totalMarks: number; slots: number; announcedAt: string | null; shown: number; total: number; statuses: Record<string, number>; rows: MeritRow[] }
export interface ImpactReport {
  sponsor: { id: string; name: string; tagline: string | null; hasLogo: boolean };
  totals: { given: number; tier: TierKey | null; programs: number; schools: number; schoolsAccepted: number; students: number; sat: number; winners: number; disbursed: number; rating: number | null; feedbackCount: number };
  gifts: { kind: 'cash' | 'in_kind'; description: string | null; amount: number; contributedOn: string; program: string | null }[];
  programs: { title: string; status: string; awardAmount: number | null; slots: number; schools: number; students: number; winners: number }[];
  provinces: { province: string; schools: number; students: number; won: number }[];
  quotes: { text: string; from: string }[];
  generatedAt: string;
}
export interface PortalPage {
  schoolName: string; contactName: string; city: string;
  program: { title: string; sponsor: string | null; announced: boolean };
  students: { studentName: string; fatherName: string | null; className: string; rollNo: string | null; outcome: 'selected' | 'not_selected' | null; sitting: { title: string; startsAt: string; durationMinutes: number; venueName: string; venueAddress: string | null; city: string; notes: string | null } | null }[];
}

const qs = (o: Record<string, string | undefined>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) if (v) p.set(k, v);
  const s = p.toString();
  return s ? `?${s}` : '';
};

export const openScholarshipService = {
  counts: () => api<{ applications: number; students: number; waiting: number }>(`${B}/open/counts`),
  form: (programId: string, part: 'school' | 'student') => api<CustomForm>(`${B}/programs/${programId}/forms/${part}`),
  saveForm: (programId: string, part: 'school' | 'student', form: CustomForm) => api<CustomForm>(`${B}/programs/${programId}/forms/${part}`, { method: 'PUT', body: { form } }),
  applications: (f: { programId?: string; province?: string; city?: string; status?: string }) => api<ApplicationRow[]>(`${B}/applications${qs(f)}`),
  application: (id: string) => api<ApplicationDetail>(`${B}/applications/${id}`),
  decide: (id: string, status: 'approved' | 'rejected', note?: string) => api(`${B}/applications/${id}/decision`, { method: 'POST', body: { status, note: note || undefined } }),
  applicants: (f: ApplicantFilter) => api<ApplicantList>(`${B}/applicants${qs(f)}`),
  downloadCsv: (f: ApplicantFilter) => download(`${B}/applicants.csv${qs(f)}`, 'scholarship-students.csv'),
  setApplicantStatus: (ids: string[], status: string) => api<{ updated: number }>(`${B}/applicants/status`, { method: 'POST', body: { ids, status } }),
  ledger: () => api<LedgerSponsor[]>(`${B}/sponsor-ledger`),
  tiers: () => api<Tier[]>(`${B}/sponsor-tiers`),
  gifts: (sponsorId?: string) => api<Gift[]>(`${B}/contributions${qs({ sponsorId })}`),
  addGift: (sponsorId: string, b: GiftInput) => api(`${B}/sponsors/${sponsorId}/contributions`, { method: 'POST', body: b }),
  removeGift: (id: string) => api(`${B}/contributions/${id}`, { method: 'DELETE' }),
  setLogo: (sponsorId: string, file: File) => { const fd = new FormData(); fd.append('file', file); return upload<{ hasLogo: boolean }>(`${B}/sponsors/${sponsorId}/logo`, fd); },
  removeLogo: (sponsorId: string) => api(`${B}/sponsors/${sponsorId}/logo`, { method: 'DELETE' }),
  testSessions: (programId: string) => api<SessionList>(`${B}/programs/${programId}/test-sessions`),
  createSession: (programId: string, b: SessionInput) => api<TestSession>(`${B}/programs/${programId}/test-sessions`, { method: 'POST', body: b }),
  updateSession: (id: string, b: SessionInput) => api<TestSession>(`${B}/test-sessions/${id}`, { method: 'PUT', body: b }),
  removeSession: (id: string) => api(`${B}/test-sessions/${id}`, { method: 'DELETE' }),
  seatingPreview: (programId: string) => api<SeatingPreview>(`${B}/programs/${programId}/seating`),
  autoSeat: (programId: string) => api<{ seated: number; unplaced: number }>(`${B}/programs/${programId}/seating`, { method: 'POST' }),
  roster: (id: string) => api<Roster>(`${B}/test-sessions/${id}/roster`),
  seatCandidates: (id: string) => api<SeatCandidate[]>(`${B}/test-sessions/${id}/candidates`),
  assign: (id: string, applicantIds: string[]) => api<{ seated: number }>(`${B}/test-sessions/${id}/assign`, { method: 'POST', body: { applicantIds } }),
  unassign: (id: string, applicantIds: string[]) => api<{ removed: number }>(`${B}/test-sessions/${id}/unassign`, { method: 'POST', body: { applicantIds } }),
  invite: (id: string) => api<{ schools: number; students: number }>(`${B}/test-sessions/${id}/invite`, { method: 'POST' }),
  saveScores: (id: string, rows: { applicantId: string; attended: boolean; score?: number | string | null }[]) => api<{ saved: number }>(`${B}/test-sessions/${id}/scores`, { method: 'POST', body: { rows } }),
  completeSession: (id: string) => api(`${B}/test-sessions/${id}/complete`, { method: 'POST' }),
  merit: (programId: string, f: { province?: string; city?: string; level?: string }) => api<Merit>(`${B}/programs/${programId}/merit${qs(f)}`),
  selectTop: (programId: string, count: number, keepTies: boolean) => api<{ selected: number; tested: number }>(`${B}/programs/${programId}/select`, { method: 'POST', body: { count, keepTies } }),
  announce: (programId: string) => api<{ schools: number }>(`${B}/programs/${programId}/announce`, { method: 'POST' }),
  report: (sponsorId: string) => api<ImpactReport>(`${B}/sponsors/${sponsorId}/report`),
  reportLink: (sponsorId: string, rotate = false) => api<{ token: string; url: string }>(`${B}/sponsors/${sponsorId}/report-link${rotate ? '?rotate=1' : ''}`, { method: 'POST' }),
  historyPrograms: () => api<ProgramHistory[]>(`${B}/history/programs`),
  historySponsors: () => api<SponsorHistory[]>(`${B}/history/sponsors`),
  historySchools: () => api<SchoolHistory[]>(`${B}/history/schools`),
  feedback: () => api<Feedback[]>(`${B}/feedback`),
  addFeedback: (b: FeedbackInput) => api(`${B}/feedback`, { method: 'POST', body: b }),
  removeFeedback: (id: string) => api(`${B}/feedback/${id}`, { method: 'DELETE' }),
};

// --- The public site ---

export interface PublicProgram { id: string; title: string; kind: string; description: string | null; criteria: string | null; awardAmount: number | null; currency: string; slots: number; deadline: string | null; targetLevels: number[]; maxPerSchool: number; sponsor: { id: string; name: string; hasLogo: boolean } | null; open: boolean; closedReason: string | null }
export interface PublicProgramDetail extends PublicProgram { schoolForm: CustomForm; studentForm: CustomForm; provinces: string[]; cities: Record<string, string[]>; phoneRequired: boolean }
export interface WallSponsor { id: string; name: string; tagline: string | null; websiteUrl: string | null; hasLogo: boolean }
export interface Wall { tiers: { key: TierKey; label: string; sponsors: WallSponsor[] }[] }
export interface ApplyStudent { studentName: string; fatherName?: string; gender?: 'male' | 'female' | 'other'; level: number; answers: Record<string, unknown> }
export interface ApplyBody { schoolName: string; province?: string; city: string; address?: string; registrationNo?: string; contactName: string; contactEmail: string; contactPhone: string; emailProof: string; phoneProof?: string; answers: Record<string, unknown>; students: ApplyStudent[]; declaration: boolean }

export const publicScholarshipService = {
  list: () => api<PublicProgram[]>('/public/scholarships'),
  get: (id: string) => api<PublicProgramDetail>(`/public/scholarships/${id}`),
  portal: (token: string) => api<PortalPage>(`/public/scholarships/portal/${encodeURIComponent(token)}`),
  portalFeedback: (token: string, b: { rating?: number; comment: string }) => api<{ message: string }>(`/public/scholarships/portal/${encodeURIComponent(token)}/feedback`, { method: 'POST', body: b }),
  report: (token: string) => api<ImpactReport>(`/public/sponsor-reports/${encodeURIComponent(token)}`),
  wall: () => api<Wall>('/public/sponsors'),
  logoUrl: (sponsorId: string) => `/api/public/sponsors/${sponsorId}/logo`,
  apply: (id: string, b: ApplyBody) => api<{ id: string; reference: string; students: number; message: string }>(`/public/scholarships/${id}/apply`, { method: 'POST', body: b }),
  // The same verification a new school registration uses: a code to the email, a code on WhatsApp, a receipt for each.
  emailCode: (email: string) => api<{ verificationId: string }>('/public/registration/email-code', { method: 'POST', body: { email } }),
  emailVerify: (email: string, verificationId: string, code: string) => api<{ email: string; proof: string }>('/public/registration/email-verify', { method: 'POST', body: { email, verificationId, code } }),
  phoneCode: (phone: string) => api<{ verificationId: string }>('/public/registration/phone-code', { method: 'POST', body: { phone, channel: 'whatsapp' } }),
  phoneVerify: (phone: string, verificationId: string, code: string) => api<{ phone: string; proof: string }>('/public/registration/phone-verify', { method: 'POST', body: { phone, verificationId, code } }),
};
