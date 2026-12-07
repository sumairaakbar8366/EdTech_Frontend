import { COMPANY_EMAIL, COMPANY_PHONE, PRODUCT_NAME } from '@/config/brand';
import { FAQ } from '@/features/marketing/content/faq.content';

export interface Topic { id: string; label: string }
export interface Answer {
  /** What the question is called in the list of suggestions. */
  q: string;
  a: string;
  topic: string;
  /** Words (and a few Roman Urdu ones) that point to this answer. */
  keys: string[];
  link?: { to: string; label: string };
}

export const TOPICS: Topic[] = [
  { id: 'start', label: 'Getting started' },
  { id: 'daily', label: 'Daily school work' },
  { id: 'money', label: 'Fees and payroll' },
  { id: 'app', label: 'Mobile app' },
  { id: 'safe', label: 'Safety' },
  { id: 'plans', label: 'Plans' },
  { id: 'help', label: 'Help' },
];

/**
 * What the on-site helper can answer. It is a fixed list written from what the product really does
 * (the same facts as the guide and the FAQ), not a language model: it never makes an answer up.
 */
const OWN: Answer[] = [
  // --- getting started
  { topic: 'start', q: 'How do I register my school?', keys: ['register', 'registration', 'sign up', 'signup', 'apply', 'join', 'open account', 'start', 'new school', 'account banana'], a: 'Click Register at the top right. First verify your email (with Google or a 6-digit code), then your mobile number with a WhatsApp code. Then enter your details and the school’s (CNIC, NTN, registration number, city and the number of students and staff). Our team checks them by hand and emails you when the school is approved.', link: { to: '/register', label: 'Register your school' } },
  { topic: 'start', q: 'How long does approval take, and what do you check?', keys: ['approval', 'approve', 'approved', 'verify', 'verification', 'how long', 'wait', 'ntn', 'cnic', 'check'], a: 'Our team checks the owner’s CNIC, the school’s NTN and the school itself by hand, and may contact you. Only genuine, registered schools are approved. When it is approved, your User ID and password are emailed to you. We do not promise an exact time here, so for a status call or write to us.', link: { to: '/contact', label: 'Ask about my application' } },
  { topic: 'start', q: 'What should I set up first?', keys: ['setup', 'set up', 'first', 'begin', 'order', 'steps', 'quick setup', 'configure'], a: 'A new school starts empty. Go in this order: school settings and campuses, academic year and terms, classes and sections, subjects and rooms, staff, then students. Each step uses the one before. A guided Quick setup adds classes, sections, subjects and rooms in one go.', link: { to: '/guide', label: 'Open the user guide' } },
  { topic: 'start', q: 'Can we bring our existing data from Excel?', keys: ['import', 'excel', 'csv', 'existing data', 'migrate', 'migration', 'upload data', 'old data', 'sheet', 'export'], a: 'Yes. Students, staff, classes, subjects and rooms can be imported from Excel or CSV files using a template, and any list can be exported back to Excel or CSV.', link: { to: '/guide', label: 'See the import chapter' } },
  { topic: 'start', q: 'Is there a free trial?', keys: ['trial', 'free', 'demo', 'try', 'test', 'muft', 'free trial'], a: 'Yes. Once your school is verified you get a free trial with every module and every role. Its length is set for your school’s size and no card is needed to start. To see a demo first, write to us and we will arrange it.', link: { to: '/register', label: 'Start a free trial' } },
  { topic: 'start', q: 'Who can use it: owner, teachers, parents, students?', keys: ['role', 'roles', 'login', 'logins', 'parent', 'student', 'teacher', 'accountant', 'principal', 'staff', 'users', 'access', 'permission'], a: `Every role has its own dashboard: owner, administrator, principal, accountant, teacher, staff, student and parent. Every family gets guardian logins and students get their own. Each person sees only what their role allows: a parent sees their own children, a teacher sees their own classes.` },
  { topic: 'start', q: 'More than one campus?', keys: ['campus', 'branch', 'branches', 'multiple', 'multi', 'many schools', 'several'], a: 'Yes. A school can have several campuses with their own sections, rooms and staff, and the same setup can be repeated for each campus in one step.' },

  // --- scholarships
  { topic: 'start', q: 'Can my school apply for a scholarship for its students?', keys: ['scholarship', 'scholarships', 'apply scholarship', 'sponsor student', 'financial aid', 'needy', 'fees support', 'wazifa', 'test', 'screening'], a: 'Yes. Any school in Pakistan, registered with us or not, can apply from the Scholarships page. The school administrator verifies their email and WhatsApp number, answers a few questions and puts forward their students. We then invite the students to a screening test (at their school or at a venue near them) and the sponsor’s scholarships go to those who do best.', link: { to: '/scholarships', label: 'See open scholarships' } },
  { topic: 'start', q: 'Can we sponsor a scholarship, a course or books?', keys: ['sponsor', 'sponsorship', 'donate', 'donation', 'fund', 'csr', 'give scholarship', 'advertise', 'advertisement', 'logo'], a: 'Yes. A company, foundation or person can fund a scholarship, or give a course, books or devices. Your name and logo appear on the Scholarships page, larger the more you give, and you receive a report of the schools and students you reached. Write to us to start.', link: { to: '/contact', label: 'Talk to us' } },

  // --- daily work
  { topic: 'daily', q: 'How does student admission work?', keys: ['admission', 'admissions', 'enrol', 'enroll', 'enrolment', 'application', 'form', 'apply online', 'dakhla'], a: 'Parents open your school’s website and click Apply now. Your own admission form opens, and every field is checked before it is sent. The application arrives in Admissions, and you move it through: documents verified, interview or test, review, approved, enrolled. Enrolling creates the student, the parent and their logins in one click.', link: { to: '/features', label: 'See the features' } },
  { topic: 'daily', q: 'Student attendance', keys: ['attendance', 'present', 'absent', 'roll call', 'register', 'hazri', 'leave'], a: 'Teachers mark attendance for each class session. Parents can see it for their own children, and leave requests are approved inside the system.' },
  { topic: 'daily', q: 'Timetable', keys: ['timetable', 'time table', 'schedule', 'period', 'periods', 'clash', 'class monitor'], a: 'You build each section’s weekly timetable from subjects, teachers and rooms. A teacher or room booked twice is refused. Teachers, students and parents see it on their dashboards, and a class monitor shows which classes are running now and whether the teacher has started them.' },
  { topic: 'daily', q: 'Exams, marksheets and report cards', keys: ['exam', 'exams', 'result', 'results', 'marks', 'marksheet', 'report card', 'grade', 'grading', 'rank', 'publish', 'paper'], a: 'Create exams, enter marks in marksheets, and the system makes ranked report cards with your grading scale. Results are published in one click, and parents and students see them on their own logins.' },
  { topic: 'daily', q: 'Online learning: material and assignments', keys: ['lms', 'learning', 'assignment', 'assignments', 'homework', 'material', 'course', 'notes', 'video lesson', 'submit'], a: 'Teachers share course material (PDF, video and links) with discussion, and set assignments that students submit online. Late submissions are tracked and teachers grade them in the system.' },
  { topic: 'daily', q: 'Messages and notifications', keys: ['message', 'messages', 'notification', 'notifications', 'sms', 'email', 'announcement', 'communicate', 'communication', 'notice'], a: 'There is a messaging module for the school community, and you choose which events send email notifications (Settings → Notifications). Important events such as new applications also notify the school’s staff.' },
  { topic: 'daily', q: 'Reports and exports', keys: ['report', 'reports', 'analytics', 'dashboard', 'statistics', 'download'], a: 'Every role has a dashboard with the key numbers. Lists can be searched, filtered and exported to Excel or CSV, and the Reports module collects the school’s numbers in one place.' },
  { topic: 'daily', q: 'School website and online admission form', keys: ['website', 'site', 'domain', 'own domain', 'web page', 'careers', 'jobs', 'hiring', 'vacancy', 'logo', 'branding'], a: 'Every school gets a public website built from its own data: tagline, about text, photos, fees (if you choose to show them), online admission form and careers page. You can add your logo and colours, and connect your own domain if your plan includes it.' },
  { topic: 'daily', q: 'Hiring staff', keys: ['hire', 'hiring', 'job post', 'candidate', 'recruit', 'interview', 'vacancy'], a: 'Post a vacancy and it appears on your website. Candidates apply online, you shortlist, schedule the interview and hire. Hiring adds them to your staff list with a teacher login.' },

  // --- money
  { topic: 'money', q: 'How are school fees managed?', keys: ['fee', 'fees', 'invoice', 'invoices', 'receipt', 'receipts', 'overdue', 'scholarship', 'discount', 'voucher', 'challan', 'payment of fees', 'fees kaise'], a: 'You set fee structures per class, then the system makes invoices, takes payments, prints receipts and tracks overdue fees. Discounts and scholarships are supported, and a voided fee is recorded and flagged for the principal.' },
  { topic: 'money', q: 'How does payroll work?', keys: ['payroll', 'salary', 'salaries', 'payslip', 'wages', 'tankhah'], a: 'Payroll is calculated from attendance and leave, then reviewed and approved before it is paid. A salary change is recorded in the audit trail and flagged for the principal.' },

  // --- app
  { topic: 'app', q: 'Is there a mobile app?', keys: ['app', 'mobile', 'android', 'iphone', 'ios', 'apk', 'phone', 'install', 'download app'], a: 'Yes. On Android, download the app from our install page and install it. On iPhone, open the site in Safari and use Add to Home Screen, and it opens like an app. The app adds fingerprint or face unlock, location check-in for staff and offline use.', link: { to: '/install.html', label: 'Install the app' } },
  { topic: 'app', q: 'Can someone mark staff attendance for a friend?', keys: ['proxy', 'fake attendance', 'friend', 'geofence', 'location', 'gps', 'fingerprint', 'face', 'biometric', 'check in', 'check-in', 'staff attendance'], a: 'No. Teachers check in on their own approved phone with a fingerprint or a face scan, and only from inside the school’s campus area. The check happens on the phone, and the fingerprint never reaches our servers. A check-in from another phone, another person or the wrong place does not go through.' },
  { topic: 'app', q: 'Does it work without internet?', keys: ['offline', 'internet', 'no internet', 'connection', 'slow', 'network'], a: 'The mobile app supports offline use, so it keeps working when the connection drops.' },

  // --- safety
  { topic: 'safe', q: 'Can another school see our data?', keys: ['data', 'privacy', 'private', 'other school', 'another school', 'separate', 'isolation', 'tenant', 'see our data', 'confidential'], a: 'No. Each school’s data is kept separate, and the database itself enforces that separation, not only the application. Our own support team can enter a school only in a clearly marked support session, and that is recorded.', link: { to: '/security', label: 'Read about security' } },
  { topic: 'safe', q: 'How is the system kept secure?', keys: ['security', 'secure', 'safe', 'safety', 'hack', 'encrypt', 'encryption', 'password', 'passwords', '2fa', 'two step', 'breach', 'audit'], a: 'Passwords are stored hashed (never in plain text), connections use HTTPS, the owner’s sign-in needs an emailed code, and every sensitive action (a deleted record, a password reset, a voided fee, a salary change) is recorded and flagged for the principal. The Security page explains each part.', link: { to: '/security', label: 'Security page' } },
  { topic: 'safe', q: 'Who can see what inside our school?', keys: ['who can see', 'permissions', 'rights', 'restrict', 'admin rights', 'control access'], a: 'The school’s administrator decides who gets an account and what each role can do. Each person sees only what their role allows.' },
  { topic: 'safe', q: 'Who owns our data if we leave?', keys: ['own data', 'leave', 'stop', 'cancel', 'delete data', 'delete', 'backup', 'back up', 'ownership'], a: 'The school owns its data. You can export it, and ask us to delete it when you leave. Our Privacy Policy and Terms explain how this works.', link: { to: '/privacy', label: 'Privacy Policy' } },
  { topic: 'safe', q: 'I forgot my password or User ID', keys: ['forgot', 'forget', 'password reset', 'reset password', 'cannot login', 'cant login', 'can’t login', 'locked', 'user id', 'userid', 'sign in problem', 'login problem'], a: 'Use “Forgot password” or “Forgot User ID” on the sign-in page. We never ask for your password or a code by phone, WhatsApp or email, so never share them with anyone who asks.', link: { to: '/login', label: 'Go to sign in' } },

  // --- plans
  { topic: 'plans', q: 'How much does it cost?', keys: ['price', 'cost', 'how much', 'pricing', 'charges', 'rupees', 'pkr', 'rs', 'qeemat', 'kitna', 'monthly', 'yearly', 'annual', 'offer', 'discount'], a: 'Plans are priced in Pakistani Rupees, monthly or yearly, and depend on the size of the school. Any running offer is shown on the Plans page with its end date.', link: { to: '/plans', label: 'See the plans' } },
  { topic: 'plans', q: 'How do we pay and can we get a refund?', keys: ['pay', 'payment', 'refund', 'cancellation', 'jazzcash', 'easypaisa', 'bank', 'card', 'renew', 'renewal', 'auto'], a: `We are connecting online payment now. Until then, contact us and we will activate your plan. A plan lasts for the period you paid for, we remind you before it ends, and it does not renew by itself. Refunds and cancellations are in our Refund and Cancellation Policy.`, link: { to: '/refund', label: 'Refund policy' } },

  // --- help
  { topic: 'help', q: 'Where is the user guide and videos?', keys: ['guide', 'user guide', 'manual', 'tutorial', 'video', 'videos', 'learn', 'how to use', 'training', 'pdf', 'help'], a: 'The step by step user guide (also as a PDF) and the short videos for each role are on the Help page, and a five-minute film shows how the whole system works.', link: { to: '/help#videos', label: 'Guide and videos' } },
  { topic: 'help', q: 'How can I talk to someone?', keys: ['contact', 'call', 'phone', 'email', 'talk', 'human', 'support', 'person', 'address', 'office', 'karachi', 'whatsapp', 'reach', 'number'], a: `You can write to us from the Contact page and a real person will reply, email ${COMPANY_EMAIL}, or call ${COMPANY_PHONE}.`, link: { to: '/contact', label: 'Contact us' } },
  { topic: 'help', q: 'Who makes this?', keys: ['company', 'who', 'made', 'developer', 'a net', 'anet', 'sponsor', 'powered', 'about'], a: `${PRODUCT_NAME} is powered by A Net Cyber Solutions, a company based in Karachi.` },
];

// The FAQ answers are also asked here, so the helper and the Help page never disagree.
const FROM_FAQ: Answer[] = FAQ.map((f) => ({
  q: f.q,
  a: f.a,
  topic: f.group === 'start' ? 'start' : f.group === 'product' ? 'daily' : f.group === 'safety' ? 'safe' : 'plans',
  keys: f.q.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((w) => w.length > 3),
}));

export const ANSWERS: Answer[] = [...OWN, ...FROM_FAQ.filter((f) => !OWN.some((o) => o.q === f.q))];

/** A few opening questions to tap. */
export const STARTERS = ['How do I register my school?', 'How much does it cost?', 'Can another school see our data?', 'Is there a mobile app?', 'Where is the user guide and videos?'];

const STOP = new Set(['the', 'and', 'for', 'you', 'are', 'can', 'how', 'what', 'does', 'with', 'this', 'that', 'our', 'your', 'have', 'from', 'about', 'there', 'will', 'was', 'please', 'tell', 'need', 'want', 'know', 'any', 'get', 'do', 'is', 'it', 'in', 'on', 'to', 'of', 'a', 'i', 'we', 'my', 'me']);
const words = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter((w) => w && !STOP.has(w));

/** The best answers for what was typed, strongest first; empty when nothing fits. */
export function findAnswers(text: string, max = 3): Answer[] {
  const typed = ` ${words(text).join(' ')} `;
  const tokens = words(text);
  if (!tokens.length) return [];
  const scored = ANSWERS.map((a) => {
    let score = 0;
    for (const k of a.keys) {
      const key = words(k).join(' ');
      if (!key) continue;
      if (typed.includes(` ${key} `)) score += key.includes(' ') ? 3 : 2;
      // A near match ("registering" for "register"): only for longer single words.
      else if (!key.includes(' ') && key.length >= 5 && tokens.some((t) => t.length >= 5 && (t.startsWith(key.slice(0, 5)) || key.startsWith(t.slice(0, 5))))) score += 1;
    }
    const q = words(a.q);
    for (const t of tokens) if (q.includes(t)) score += 1;
    return { a, score };
  }).filter((x) => x.score >= 2).sort((x, y) => y.score - x.score);
  return scored.slice(0, max).map((x) => x.a);
}
