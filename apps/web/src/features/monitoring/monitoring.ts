import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/services/api/http';

export type Granularity = 'day' | 'week' | 'month';
export type Level = 'excellent' | 'good' | 'support' | 'risk';
export interface Range { from: string; to: string; days: number }
export interface Locked { locked: true; reason: 'trial'; daysLeft: number | null; covers: string[] }
export interface Summary { count: number; avgScore: number | null; avgAttendance: number | null; byLevel: Record<Level | 'none', number> }

export interface StudentRow { id: string; name: string; admissionNo: string; className: string; sectionName: string; sectionId: string; attendance: number | null; homework: number | null; results: number | null; score: number | null; level: Level | null; sessions: number }
export interface TeacherRow { id: string; name: string; employeeNo: string; designation: string; campus: string; delivery: number | null; marking: number | null; presence: number | null; grading: number | null; results: number | null; score: number | null; level: Level | null; classesHeld: number; classesScheduled: number; pendingToGrade: number; leaveDays: number }
export interface List<T> { locked: false; range: Range; summary: Summary; page: number; pageSize: number; total: number; rows: T[] }

export interface StudentDetail {
  locked: false; range: Range; granularity: Granularity;
  student: { id: string; name: string; admissionNo: string; className: string; sectionName: string };
  metrics: { attendance: number | null; homework: number | null; results: number | null; score: number | null; level: Level | null; sessions: number; present: number; late: number; absent: number; excused: number; homeworkDue: number; homeworkSubmitted: number; homeworkOnTime: number };
  trend: { bucket: string; attendance: number | null; homework: number | null; results: number | null; sessions: number }[];
  recentResults: { exam: string; subject: string; marks: number; max: number; on: string }[];
  missedHomework: { title: string; subject: string; due: string }[];
}
export interface TeacherDetail {
  locked: false; range: Range; granularity: Granularity;
  teacher: { id: string; name: string; employeeNo: string; designation: string; campus: string };
  metrics: { delivery: number | null; marking: number | null; presence: number | null; grading: number | null; results: number | null; score: number | null; level: Level | null; classesHeld: number; classesScheduled: number; attendanceMarked: number; daysPresent: number; workingDays: number; graded: number; pendingToGrade: number; assignmentsSet: number; leaveDays: number };
  trend: { bucket: string; delivery: number | null; held: number; scheduled: number; marking: number | null; presence: number | null }[];
  classes: { class: string; subject: string; sessions: number; studentAttendance: number | null; results: number | null }[];
}

export interface RangeParams { from: string; to: string; granularity?: Granularity }
export interface StudentParams extends RangeParams { classId?: string; sectionId?: string; q?: string; sort?: string; order?: 'asc' | 'desc'; page?: number }
export interface TeacherParams extends RangeParams { campusId?: string; q?: string; sort?: string; order?: 'asc' | 'desc'; page?: number }

const qs = (o: object) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => [k, String(v)])).toString();

export const useStudents = (p: StudentParams) => useQuery({ queryKey: ['monitoring', 'students', p], queryFn: () => api<List<StudentRow> | Locked>(`/monitoring/students?${qs(p)}`), placeholderData: keepPreviousData });
export const useTeachers = (p: TeacherParams) => useQuery({ queryKey: ['monitoring', 'teachers', p], queryFn: () => api<List<TeacherRow> | Locked>(`/monitoring/teachers?${qs(p)}`), placeholderData: keepPreviousData });
export const useStudentDetail = (id: string | null, p: RangeParams) => useQuery({ queryKey: ['monitoring', 'student', id, p], enabled: !!id, queryFn: () => api<StudentDetail | Locked>(`/monitoring/students/${id}?${qs(p)}`) });
export const useTeacherDetail = (id: string | null, p: RangeParams) => useQuery({ queryKey: ['monitoring', 'teacher', id, p], enabled: !!id, queryFn: () => api<TeacherDetail | Locked>(`/monitoring/teachers/${id}?${qs(p)}`) });
