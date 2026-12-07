import { AlertTriangle, CalendarCheck, GraduationCap, Info, Presentation, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Alert, Card, DataTable, EmptyState, Input, Pagination, SearchInput, Select, Spinner, StatCard, Tabs, type Column } from '@/components/ui';
import { useClasses } from '@/features/academics/hooks/useAcademics';
import { useActiveCampuses } from '@/features/campuses/hooks/useCampuses';
import { StudentDetail, TeacherDetail } from '@/features/monitoring/Details';
import { LEVELS, LockedCard, Meter, METRIC_NOTE, ScoreBadge } from '@/features/monitoring/parts';
import { type List, type StudentRow, type Summary, type TeacherRow, useStudents, useTeachers } from '@/features/monitoring/monitoring';
import { localDate, PRESETS, rangeFor, rangeLabel, type PresetId } from '@/features/monitoring/periods';
import { useDebouncedValue } from '@/lib/hooks/useDebouncedValue';

type Who = 'students' | 'teachers';

const STUDENT_SORTS = [
  { v: 'score:asc', label: 'Needs attention first' }, { v: 'score:desc', label: 'Best score first' }, { v: 'name:asc', label: 'Name A to Z' },
  { v: 'attendance:asc', label: 'Lowest attendance' }, { v: 'homework:asc', label: 'Lowest homework' }, { v: 'results:asc', label: 'Lowest results' },
];
const TEACHER_SORTS = [
  { v: 'score:asc', label: 'Needs attention first' }, { v: 'score:desc', label: 'Best score first' }, { v: 'name:asc', label: 'Name A to Z' },
  { v: 'delivery:asc', label: 'Fewest classes held' }, { v: 'presence:asc', label: 'Lowest own attendance' }, { v: 'results:asc', label: 'Lowest student results' },
];

function Distribution({ s }: { s: Summary }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(LEVELS) as (keyof typeof LEVELS)[]).map((k) => (
        <span key={k} className="inline-flex items-center gap-2 rounded-lg bg-slate-500/8 px-3 py-1.5 text-sm"><span className={`h-2.5 w-2.5 rounded-full ${LEVELS[k].bar}`} /><b className="tabular-nums">{s.byLevel[k]}</b> {LEVELS[k].label}</span>
      ))}
      {s.byLevel.none > 0 && <span className="inline-flex items-center gap-2 rounded-lg bg-slate-500/8 px-3 py-1.5 text-sm text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><b className="tabular-nums">{s.byLevel.none}</b> No data yet</span>}
    </div>
  );
}

/**
 * Performance monitor (Reports → People): every student's and teacher's performance over any period.
 * Pick Today, This week, Last 30 days, a month, a year or your own dates; filter by class, section or
 * campus; sort to see who needs support first; open anyone for the trend by day, week or month.
 */
export function MonitoringTab() {
  const today = localDate();
  const [who, setWho] = useState<Who>('students');
  const [preset, setPreset] = useState<PresetId>('last30');
  const [custom, setCustom] = useState(() => rangeFor('last30', today));
  const [classId, setClassId] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [campusId, setCampusId] = useState('');
  const [text, setText] = useState('');
  const [sort, setSort] = useState('score:asc');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<string | null>(null);
  const q = useDebouncedValue(text.trim(), 300);

  const range = useMemo(() => (preset === 'custom' ? custom : rangeFor(preset, today)), [preset, custom, today]);
  const badRange = range.from > range.to;
  const [key, order] = sort.split(':') as [string, 'asc' | 'desc'];
  const common = { from: range.from, to: range.to, q: q || undefined, sort: key, order, page };

  const students = useStudents({ ...common, classId: classId || undefined, sectionId: sectionId || undefined });
  const teachers = useTeachers({ ...common, campusId: campusId || undefined });
  const classes = useClasses();
  const campuses = useActiveCampuses();
  const active = who === 'students' ? students : teachers;
  const data = active.data;
  const sections = classes.data?.find((c) => c.id === classId)?.sections ?? [];
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1); };

  const studentCols: Column<StudentRow>[] = [
    { header: '', cell: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.name}</div><div className="text-xs text-slate-500">{r.className} {r.sectionName} · {r.admissionNo}</div></div> },
    { header: 'Attendance', cell: (r) => <Meter value={r.attendance} /> },
    { header: 'Homework', cell: (r) => <Meter value={r.homework} /> },
    { header: 'Results', cell: (r) => <Meter value={r.results} /> },
    { header: 'Score', cell: (r) => <ScoreBadge score={r.score} level={r.level} />, align: 'right' },
  ];
  const teacherCols: Column<TeacherRow>[] = [
    { header: '', cell: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.name}</div><div className="text-xs text-slate-500">{r.designation} · {r.campus}</div></div> },
    { header: 'Classes held', cell: (r) => <Meter value={r.delivery} /> },
    { header: 'Own attendance', cell: (r) => <Meter value={r.presence} /> },
    { header: 'Attendance marked', cell: (r) => <Meter value={r.marking} /> },
    { header: 'Student results', cell: (r) => <Meter value={r.results} /> },
    { header: 'Score', cell: (r) => <ScoreBadge score={r.score} level={r.level} />, align: 'right' },
  ];

  const list = data && !data.locked ? (data as List<StudentRow | TeacherRow>) : null;
  const attention = list ? list.summary.byLevel.support + list.summary.byLevel.risk : 0;

  return (
    <div className="space-y-4" data-tour="monitoring">
      <Tabs tabs={[{ id: 'students' as const, label: 'Students', icon: GraduationCap }, { id: 'teachers' as const, label: 'Teachers', icon: Presentation }]} value={who} onChange={(v) => { setWho(v); setPage(1); setText(''); setSort('score:asc'); }} />

      {/* filters */}
      <Card padded>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">Period</span>
            <Select aria-label="Period" value={preset} onChange={(e) => reset(setPreset)(e.target.value as PresetId)}>{PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</Select>
          </label>
          {preset === 'custom' && (
            <>
              <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">From</span><Input type="date" max={today} value={custom.from} onChange={(e) => reset(setCustom)({ ...custom, from: e.target.value })} /></label>
              <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">To</span><Input type="date" max={today} value={custom.to} onChange={(e) => reset(setCustom)({ ...custom, to: e.target.value })} /></label>
            </>
          )}
          {who === 'students' ? (
            <>
              <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">Class</span>
                <Select aria-label="Class" value={classId} onChange={(e) => { reset(setClassId)(e.target.value); setSectionId(''); }}><option value="">All classes</option>{classes.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
              </label>
              <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">Section</span>
                <Select aria-label="Section" value={sectionId} disabled={!classId} onChange={(e) => reset(setSectionId)(e.target.value)}><option value="">All sections</option>{sections.map((s) => <option key={s.id} value={s.id}>{s.name}{s.campus ? ` (${s.campus.code})` : ''}</option>)}</Select>
              </label>
            </>
          ) : (
            (campuses.data?.length ?? 0) > 1 && (
              <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">Campus</span>
                <Select aria-label="Campus" value={campusId} onChange={(e) => reset(setCampusId)(e.target.value)}><option value="">All campuses</option>{campuses.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
              </label>
            )
          )}
          <label className="block"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">Sort</span>
            <Select aria-label="Sort" value={sort} onChange={(e) => reset(setSort)(e.target.value)}>{(who === 'students' ? STUDENT_SORTS : TEACHER_SORTS).map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}</Select>
          </label>
        </div>
        <div className="mt-3"><SearchInput label={`Search ${who}`} value={text} onChange={reset(setText)} placeholder={who === 'students' ? 'Search by student name or admission number…' : 'Search by teacher name or staff number…'} /></div>
        <p className="mt-3 flex items-start gap-2 text-xs text-slate-500"><Info size={14} className="mt-0.5 shrink-0" />{rangeLabel(range.from, range.to)}. {METRIC_NOTE}</p>
      </Card>

      {badRange && <Alert>The start date is after the end date.</Alert>}
      {!badRange && active.isLoading && <Spinner />}
      {!badRange && active.error && <Alert>The performance report could not be loaded.</Alert>}
      {!badRange && data?.locked && <LockedCard locked={data} title={who === 'students' ? 'Know how every student is doing' : 'Know how every teacher is doing'} />}

      {!badRange && list && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <StatCard label={who === 'students' ? 'Students shown' : 'Teachers shown'} value={list.summary.count} icon={Users} tone="primary" hint={`${list.range.days} day${list.range.days === 1 ? '' : 's'} measured`} />
            <StatCard label="Average score" value={list.summary.avgScore === null ? '—' : `${list.summary.avgScore}%`} icon={GraduationCap} tone="emerald" hint="Out of 100" />
            <StatCard label={who === 'students' ? 'Average attendance' : 'Average own attendance'} value={list.summary.avgAttendance === null ? '—' : `${list.summary.avgAttendance}%`} icon={CalendarCheck} tone="sky" />
            <StatCard label="Need support or at risk" value={attention} icon={AlertTriangle} tone={attention ? 'rose' : 'slate'} hint="Score below 65" />
          </div>
          <Distribution s={list.summary} />
          <Card padded={false}>
            {list.rows.length === 0 ? (
              <EmptyState icon={who === 'students' ? GraduationCap : Presentation} title={q ? 'Nobody matches this search' : `No ${who} to show`} tone="slate">{q ? 'Try a different name or clear the filters.' : 'Try a different class or period.'}</EmptyState>
            ) : who === 'students' ? (
              <DataTable columns={studentCols} rows={list.rows as StudentRow[]} rowKey={(r) => r.id} onRowClick={(r) => setOpen(r.id)} />
            ) : (
              <DataTable columns={teacherCols} rows={list.rows as TeacherRow[]} rowKey={(r) => r.id} onRowClick={(r) => setOpen(r.id)} />
            )}
            {list.total > list.pageSize && <div className="border-t border-slate-200 p-3 dark:border-white/5"><Pagination page={list.page} pageSize={list.pageSize} total={list.total} onChange={setPage} /></div>}
          </Card>
        </>
      )}

      {open && who === 'students' && <StudentDetail id={open} range={range} onClose={() => setOpen(null)} />}
      {open && who === 'teachers' && <TeacherDetail id={open} range={range} onClose={() => setOpen(null)} />}
    </div>
  );
}
