import { COMPANY_PHONE, PRODUCT_NAME } from '@/config/brand';

export interface FaqItem { q: string; a: string; group: 'start' | 'product' | 'safety' | 'pricing' }

/** Frequently asked questions. Only what the product really does. */
export const FAQ: FaqItem[] = [
  { group: 'start', q: `What is ${PRODUCT_NAME}?`, a: `${PRODUCT_NAME} is a cloud-based school management system. It runs admissions, student and staff records, attendance, timetable, fees, payroll, exams and results, learning, messages and reports from one login, with a dashboard for every role: owner, administrator, principal, accountant, teacher, staff, student and parent.` },
  { group: 'start', q: 'How do we get started?', a: 'Register your school on the website. Our team checks your details by hand (the owner’s identity and the school’s NTN), and when the school is approved you get an email. Then you sign in, set up your classes and subjects, and start. A guided Quick setup adds your classes, sections, subjects and rooms in one go.' },
  { group: 'start', q: 'Is there a free trial?', a: 'Yes. Once your school is verified you get a free trial with every module and every role, sized to your school. No card is needed to start.' },
  { group: 'start', q: 'Can we bring our existing data?', a: 'Yes. Students, staff, classes, subjects and rooms can be imported from Excel files, and any list can be exported back to Excel.' },
  { group: 'product', q: 'Do parents and students get their own logins?', a: 'Yes. Every family gets guardian logins, and students get their own. Each person sees only what their role allows: a parent sees their own children, a teacher sees their own classes.' },
  { group: 'product', q: 'Is there a mobile app?', a: 'Yes. An Android app can be installed from our install page, and on iPhone you can add the website to your Home Screen so it opens like an app. The app adds fingerprint or face unlock, location check-in for staff, and offline use.' },
  { group: 'product', q: 'How does staff attendance work, and can someone mark it for a friend?', a: 'Teachers check in on their own approved phone with a fingerprint or a face scan, and only from inside the school’s campus area. The check is done on the phone and your fingerprint never reaches our servers. A check-in from another phone, another person or the wrong place does not go through.' },
  { group: 'product', q: 'Does it work for more than one campus?', a: 'Yes. A school can have several campuses with their own sections, rooms and staff, and the same setup can be repeated for each campus in one step.' },
  { group: 'safety', q: 'Can another school see our data?', a: 'No. Each school’s data is kept separate, and the separation is enforced by the database itself, not only by the application. Our own support team can enter a school only in a clearly marked support session, and that is recorded. See the Security page for the details.' },
  { group: 'safety', q: 'Who can see what inside our school?', a: 'The school’s administrator decides who gets an account and what each role can do. Every sensitive action, such as a deleted record, a password reset, a voided fee or a salary change, is recorded and flagged for the principal.' },
  { group: 'safety', q: 'What happens to our data if we stop using the service?', a: 'The school owns its data. You can export it, and ask us to delete it when you leave. See our Privacy Policy and Terms for how this works.' },
  { group: 'pricing', q: 'How much does it cost?', a: 'Plans are priced in Pakistani Rupees, monthly or yearly, and are shown on the Plans page. The price depends on the size of the school.' },
  { group: 'pricing', q: 'How do we pay, and can we get a refund?', a: `We are connecting online payment now. Until it is switched on, contact us and we will activate your plan. Refunds and cancellations are explained in our Refund and Cancellation Policy. You can also call us on ${COMPANY_PHONE}.` },
  { group: 'pricing', q: 'Does the plan renew automatically?', a: 'No. A plan lasts for the period you paid for, we remind you before it ends, and you pay again to continue. We never charge you without you paying.' },
];

export const FAQ_GROUPS: { id: FaqItem['group']; label: string }[] = [
  { id: 'start', label: 'Getting started' }, { id: 'product', label: 'Using the product' }, { id: 'safety', label: 'Safety and data' }, { id: 'pricing', label: 'Plans and payment' },
];
