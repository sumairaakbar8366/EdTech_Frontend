import { useState } from 'react';
import { Alert, Badge, Card, Modal, Select, Spinner } from '@/components/ui';
import { type Granularity, type RangeParams, useStudentDetail, useTeacherDetail } from '@/features/monitoring/monitoring';
import { bucketLabel, rangeLabel } from '@/features/monitoring/periods';
import { LockedCard, Meter, ScoreBadge, TrendBars } from '@/features/monitoring/parts';

const GRAN: { id: Granularity | 'auto'; label: string }[] = [{ id: 'auto', label: 'Auto' }, { id: 'day', label: 'By day' }, { id: 'week', label: 'By week' }, { id: 'month', label: 'By month' }];

/** Small segmented control. */
function Segment<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { id: T; label: string }[]; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-500/10 p-1">
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)} className={`rounded-md px-3 py-1 text-sm font-semibold transition ${value === o.id ? 'bg-white text-slate-900 shadow-depth-1 dark:bg-white/15 dark:text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'}`}>{o.label}</button>
      ))}
    </div>
  );
}

const Kpi = ({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) => (
  <div className="surface rounded-xl p-3.5">
    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</div>
    <div className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">{value}</div>
    {sub && <div className="mt-0.5 text-xs text-slate-500">{sub}</div>}
  </div>
);

function Shell({ title, sub, score, gran, setGran, children, onClose }: { title: string; sub: string; score: React.ReactNode; gran: Granularity | 'auto'; setGran: (g: Granularity | 'auto') => void; children: React.ReactNode; onClose: () => void }) {
  return (
    <Modal open size="xl" title={title} onClose={onClose}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-500">{sub}</div>
        <div className="flex flex-wrap items-center gap-3">{score}<Select aria-label="Trend detail" className="w-32" value={gran} onChange={(e) => setGran(e.target.value as Granularity | 'auto')}>{GRAN.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}</Select></div>
      </div>
      {children}
    </Modal>
  );
}

export function StudentDetail({ id, range, onClose }: { id: string; range: { from: string; to: string }; onClose: () => void }) {
  const [gran, setGran] = useState<Granularity | 'auto'>('auto');
  const [metric, setMetric] = useState<'attendance' | 'homework' | 'results'>('attendance');
  const params: RangeParams = { ...range, granularity: gran === 'auto' ? undefined : gran };
  const q = useStudentDetail(id, params);
  const d = q.data;
  return (
    <Shell title={d && !d.locked ? d.student.name : 'Student performance'} sub={d && !d.locked ? `${d.student.className} ${d.student.sectionName} · ${d.student.admissionNo} · ${rangeLabel(range.from, range.to)}` : rangeLabel(range.from, range.to)} score={d && !d.locked ? <ScoreBadge score={d.metrics.score} level={d.metrics.level} /> : null} gran={gran} setGran={setGran} onClose={onClose}>
      {q.isLoading && <Spinner />}
      {q.error && <Alert>This student’s performance could not be loaded.</Alert>}
      {d?.locked && <LockedCard locked={d} title="Student performance is part of the paid plans" />}
      {d && !d.locked && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Kpi label="Attendance" value={<Meter value={d.metrics.attendance} wide />} sub={`${d.metrics.present} present · ${d.metrics.late} late · ${d.metrics.absent} absent · ${d.metrics.excused} excused`} />
            <Kpi label="Homework on time" value={<Meter value={d.metrics.homework} wide />} sub={`${d.metrics.homeworkOnTime} of ${d.metrics.homeworkDue} due · ${d.metrics.homeworkSubmitted} handed in`} />
            <Kpi label="Exam results" value={<Meter value={d.metrics.results} wide />} sub={d.recentResults.length ? `${d.recentResults.length} result${d.recentResults.length === 1 ? '' : 's'} in this period` : 'No exam in this period'} />
            <Kpi label="Classes recorded" value={d.metrics.sessions} sub="Attendance marks in the period" />
          </div>
          <Card title="Trend" padded>
            <div className="mb-3"><Segment label="Measure" value={metric} onChange={setMetric} options={[{ id: 'attendance', label: 'Attendance' }, { id: 'homework', label: 'Homework' }, { id: 'results', label: 'Results' }]} /></div>
            <TrendBars label={`${metric} over time`} points={d.trend.map((t) => ({ label: bucketLabel(t.bucket, d.granularity), value: t[metric], note: metric === 'attendance' ? `${t.sessions} classes` : undefined }))} />
          </Card>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Recent results">
              {d.recentResults.length === 0 ? <p className="text-sm text-slate-500">No published exam results in this period.</p> : (
                <ul className="divide-y divide-slate-200/70 text-sm dark:divide-white/5">{d.recentResults.map((r, i) => <li key={i} className="flex items-center justify-between gap-3 py-2"><span className="min-w-0 truncate"><b>{r.subject}</b> · {r.exam}<span className="block text-xs text-slate-500">{r.on}</span></span><Badge tone={r.marks / r.max >= 0.5 ? 'emerald' : 'rose'}>{r.marks}/{r.max}</Badge></li>)}</ul>
              )}
            </Card>
            <Card title="Homework not handed in">
              {d.missedHomework.length === 0 ? <p className="text-sm text-slate-500">Nothing missed in this period.</p> : (
                <ul className="divide-y divide-slate-200/70 text-sm dark:divide-white/5">{d.missedHomework.map((h, i) => <li key={i} className="flex items-center justify-between gap-3 py-2"><span className="min-w-0 truncate"><b>{h.title}</b><span className="block text-xs text-slate-500">{h.subject}</span></span><span className="shrink-0 text-xs text-slate-500">due {h.due}</span></li>)}</ul>
              )}
            </Card>
          </div>
        </div>
      )}
    </Shell>
  );
}

export function TeacherDetail({ id, range, onClose }: { id: string; range: { from: string; to: string }; onClose: () => void }) {
  const [gran, setGran] = useState<Granularity | 'auto'>('auto');
  const [metric, setMetric] = useState<'delivery' | 'presence' | 'marking'>('delivery');
  const params: RangeParams = { ...range, granularity: gran === 'auto' ? undefined : gran };
  const q = useTeacherDetail(id, params);
  const d = q.data;
  return (
    <Shell title={d && !d.locked ? d.teacher.name : 'Teacher performance'} sub={d && !d.locked ? `${d.teacher.designation} · ${d.teacher.campus} · ${rangeLabel(range.from, range.to)}` : rangeLabel(range.from, range.to)} score={d && !d.locked ? <ScoreBadge score={d.metrics.score} level={d.metrics.level} /> : null} gran={gran} setGran={setGran} onClose={onClose}>
      {q.isLoading && <Spinner />}
      {q.error && <Alert>This teacher’s performance could not be loaded.</Alert>}
      {d?.locked && <LockedCard locked={d} title="Teacher performance is part of the paid plans" />}
      {d && !d.locked && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Kpi label="Classes held" value={<Meter value={d.metrics.delivery} wide />} sub={`${d.metrics.classesHeld} of ${d.metrics.classesScheduled} on the timetable`} />
            <Kpi label="Attendance marked" value={<Meter value={d.metrics.marking} wide />} sub={`${d.metrics.attendanceMarked} of ${d.metrics.classesHeld} classes`} />
            <Kpi label="Own attendance" value={<Meter value={d.metrics.presence} wide />} sub={`${d.metrics.daysPresent} of ${d.metrics.workingDays} school days${d.metrics.leaveDays ? ` · ${d.metrics.leaveDays} leave days` : ''}`} />
            <Kpi label="Homework graded" value={<Meter value={d.metrics.grading} wide />} sub={`${d.metrics.graded} graded · ${d.metrics.pendingToGrade} waiting · ${d.metrics.assignmentsSet} set`} />
          </div>
          <Kpi label="Students’ results in their subjects" value={<Meter value={d.metrics.results} wide />} sub="Average of published exam marks in the classes and subjects they teach" />
          <Card title="Trend">
            <div className="mb-3"><Segment label="Measure" value={metric} onChange={setMetric} options={[{ id: 'delivery', label: 'Classes held' }, { id: 'presence', label: 'Own attendance' }, { id: 'marking', label: 'Attendance marked' }]} /></div>
            <TrendBars label={`${metric} over time`} points={d.trend.map((t) => ({ label: bucketLabel(t.bucket, d.granularity), value: t[metric], note: metric === 'delivery' ? `${t.held} of ${t.scheduled} classes` : undefined }))} />
          </Card>
          <Card title="Classes taught">
            {d.classes.length === 0 ? <p className="text-sm text-slate-500">No classes were held in this period.</p> : (
              <ul className="divide-y divide-slate-200/70 text-sm dark:divide-white/5">
                {d.classes.map((c, i) => (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                    <span className="min-w-0"><b>{c.class}</b> · {c.subject}<span className="block text-xs text-slate-500">{c.sessions} class{c.sessions === 1 ? '' : 'es'} held</span></span>
                    <span className="flex items-center gap-4 text-xs text-slate-500"><span>Students present <Meter value={c.studentAttendance} /></span><span>Results <Meter value={c.results} /></span></span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </Shell>
  );
}
