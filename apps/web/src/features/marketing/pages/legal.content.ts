import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE, PRODUCT_NAME } from '@/config/brand';

/** A numbered clause: plain text, or text followed by a lettered list. */
export type Clause = string | { text: string; list: string[] };
export interface LegalSection { title: string; clauses: Clause[] }
export interface LegalDoc { title: string; intro: string; sections: LegalSection[] }

export const LEGAL_EFFECTIVE = '9 December 2026';
export const LEGAL_VERSION = '1.1';

const P = PRODUCT_NAME;
const REACH = COMPANY_EMAIL ? `${COMPANY_EMAIL} or ${COMPANY_PHONE}` : COMPANY_PHONE;

// ------------------------------------------------------------------------------------------------
// Terms and Conditions
// ------------------------------------------------------------------------------------------------

const TERMS: LegalDoc = {
  title: 'Terms and Conditions',
  intro: `These Terms and Conditions govern access to and use of ${P}, a school management service. Please read them carefully. The service is for approved schools and the people those schools authorise; use by anyone else is not permitted.`,
  sections: [
    {
      title: 'Definitions and interpretation',
      clauses: [
        {
          text: 'In these Terms:',
          list: [
            `“Company”, “we”, “us” and “our” mean ${P}, ${COMPANY_ADDRESS}.`,
            `“Service” means the ${P} website, web application, mobile application, application programming interfaces and related services we provide.`,
            '“School” means the educational institution that has applied to use the Service and been approved by us.',
            '“Authorised User” means a person to whom a School has given an account, such as an administrator, principal, accountant, teacher, staff member, student or parent, acting within the role the School has given them.',
            '“School Data” means all information that a School or its Authorised Users enter into, or generate through, the Service, including records of students, staff, attendance, fees, results and communications.',
            '“Plan” means a subscription tier of the Service, with its price, limits and features as shown on our Plans page.',
            '“Terms” means these Terms and Conditions together with our Privacy Policy, Refund and Cancellation Policy and Service Delivery Policy.',
          ],
        },
        'Headings are for convenience only. “Including” means “including without limitation”. A reference to a law includes that law as amended or replaced.',
      ],
    },
    {
      title: 'Acceptance of these Terms',
      clauses: [
        'By registering a School, signing in, or otherwise using the Service, you confirm that you have read, understood and agree to be bound by these Terms. If you do not agree, you must not use the Service.',
        'If you accept these Terms on behalf of a School, you confirm that you are authorised to bind that School, and the School is bound by these Terms.',
        'Administrators who register or manage a School must be at least eighteen (18) years of age. Students and parents use the Service only through the account their School provides.',
      ],
    },
    {
      title: 'Registration, verification and approval',
      clauses: [
        `A School must apply through the registration process on our website and give true, complete and current information, including the owner’s identity (CNIC) and the School’s National Tax Number (NTN) where requested.`,
        'Our team verifies each application, which may include manual checks. We may approve, reject, or ask for more information about any application at our discretion, and we are not obliged to give reasons.',
        'You must keep your registration details up to date and tell us promptly of any change of ownership, name, or authorised contact.',
        'Providing false, misleading or another person’s identity details is a breach of these Terms and may be reported to the relevant authorities.',
      ],
    },
    {
      title: 'Accounts and credentials',
      clauses: [
        'Each Authorised User is given an account with a role that determines what they can see and do. Accounts are personal and may not be shared, lent, sold or transferred.',
        'You are responsible for keeping your credentials, one-time codes, devices and any approved phone confidential and secure, and for all activity carried out under your account.',
        'You must tell the School administrator and us immediately if you believe your account has been accessed without permission or your credentials have been lost or disclosed.',
        'We may suspend or disable any account that we reasonably believe has been compromised, is being misused, or is being used in breach of these Terms.',
      ],
    },
    {
      title: 'Authorised use and unauthorised access',
      clauses: [
        'The Service may be accessed and used only by an approved School and its Authorised Users, only through their own accounts, and only within the permissions of their role. Any other access is unauthorised.',
        {
          text: 'You must not, and must not attempt to or allow anyone else to:',
          list: [
            'access the Service, any account, or any data without authorisation, or go beyond the access your role gives you;',
            'use another person’s credentials, phone, fingerprint or face, or let another person use yours;',
            'mark, change or approve attendance, results, fees or any other record for someone else, or falsify any record, including by manipulating a device, location or time;',
            'access, view, copy or interfere with another School’s data, or bypass or test the separation between Schools;',
            'probe, scan, test the vulnerability of, or overload the Service, or bypass authentication, rate limits or other security measures, without our prior written permission;',
            'copy, scrape, harvest, reverse engineer, decompile or extract the source code of the Service, or use automated means to access it except through interfaces we provide;',
            'upload or transmit malicious code, unlawful, defamatory, obscene or infringing material, or content that you have no right to share;',
            'impersonate any person or misrepresent your relationship with a School or with us;',
            'resell, sublicense or provide the Service to a third party, or use it to build a competing product; or',
            'use the Service in any way that breaches applicable law, including the laws of Pakistan.',
          ],
        },
        'Unauthorised access to an information system or data may be a criminal offence under the laws of Pakistan, including the Prevention of Electronic Crimes Act, 2016. We log activity on the Service and may preserve and disclose those records to law enforcement and other authorities.',
        'If we find or reasonably suspect a breach of this clause we may, without notice and without liability, suspend or terminate access, remove content, take technical measures, notify the School concerned, and take legal action. A School is responsible for the acts and omissions of its Authorised Users.',
      ],
    },
    {
      title: 'Attendance verification features',
      clauses: [
        'The mobile application can confirm staff attendance using a fingerprint or face check on the user’s own phone and the phone’s location. The fingerprint or face check is carried out by the phone and is not sent to us; we hold only a public key that identifies the approved phone.',
        'Each phone used for attendance must be registered and approved by the School before it can be used. A check-in is accepted only from an approved phone, after a successful check by the person who owns that phone, and, where the School has configured it, from within the School’s campus area.',
        'The School is responsible for deciding which staff use these features, for approving only the correct phone for each person, and for informing and, where required by law, obtaining the agreement of its staff.',
      ],
    },
    {
      title: 'School Data and the School’s responsibilities',
      clauses: [
        'As between the School and us, the School owns its School Data. We process School Data only to provide the Service to the School, on its behalf and in line with these Terms and the School’s instructions given through the Service.',
        'The School is responsible for the School Data it enters, including that it is accurate, lawfully obtained, and entered with any consent or notice that the law or its own policies require from students, parents, guardians and staff. The School decides who receives accounts and what each role may do.',
        'The School must handle personal data about children with particular care and must not enter more information than it needs.',
        'The School may export its data using the tools in the Service, and may ask us to delete its data when it stops using the Service, subject to clause 12.',
      ],
    },
    {
      title: 'Intellectual property',
      clauses: [
        `The Service, including its software, design, text, graphics, logos and the name “${P}”, is owned by the Company or its licensors and is protected by copyright and other laws. No right is given to you except the licence in this clause.`,
        'Subject to these Terms and payment of any fees due, we grant the School and its Authorised Users a limited, non-exclusive, non-transferable, revocable licence to use the Service for the School’s internal educational and administrative purposes.',
        'If you give us feedback or suggestions, we may use them without restriction or payment. School Data remains the property of the School and is not transferred to us by these Terms.',
      ],
    },
    {
      title: 'Plans, trials, fees and payment',
      clauses: [
        'A School may receive a free trial for a period we set when we approve its application. A trial is provided for evaluation only and may be ended or limited if it is misused.',
        'Plans, prices and limits are shown on our Plans page. Prices are in Pakistani Rupees (PKR). Any applicable taxes are shown before you pay.',
        'Online payments are processed by an authorised payment partner. Card, bank account and wallet details are entered only on the payment partner’s secure pages and are not received or stored by us. We receive confirmation of the outcome of the payment.',
        'A Plan is active for the period paid for. It does not renew automatically. To continue after the period ends, the School must pay again.',
        'We may change prices or Plans. A change applies from the next payment and does not affect a period already paid for.',
        'Refunds and cancellations are governed by our Refund and Cancellation Policy. We may restrict or suspend access to a Plan whose payment has failed, been reversed, or is overdue.',
      ],
    },
    {
      title: 'Privacy and security',
      clauses: [
        'Our Privacy Policy explains how personal information is collected and used, and forms part of these Terms.',
        'We use reasonable technical and organisational measures to protect the Service and School Data, including encrypted connections, role-based access and separation between Schools. No system can be guaranteed to be completely secure.',
        'Each party must keep confidential any non-public information of the other that it receives in connection with the Service, and use it only for the purposes of these Terms, except where disclosure is required by law.',
      ],
    },
    {
      title: 'Availability, support and changes to the Service',
      clauses: [
        'We work to keep the Service available and to keep data safe, but we do not promise that it will be uninterrupted or free of errors. We may suspend the Service for maintenance, security or reasons beyond our control.',
        'The mobile application can work offline. Changes made while offline are sent when the connection returns, and the School is responsible for checking that its records are complete.',
        'We may add, change or remove features. Where a change materially reduces what a paying School has paid for, we will give reasonable notice or an appropriate remedy.',
        'Support is provided as described in our Service Delivery Policy.',
      ],
    },
    {
      title: 'Suspension and termination',
      clauses: [
        'A School may stop using the Service at any time. Its access continues until the end of the period it has paid for, subject to the Refund and Cancellation Policy.',
        'We may suspend or terminate access to the Service, to a School or to any account, immediately and without liability if: (a) these Terms are breached, including by unauthorised access or use; (b) we are required to do so by law or by a competent authority; (c) fees are overdue; or (d) continuing would put the Service, other Schools or any person at risk.',
        'On termination the right to use the Service ends. We keep a School’s data for a reasonable period so that it can request an export, and then delete or anonymise it, unless the law requires us to keep it. Clauses that by their nature should continue (including those on intellectual property, liability, indemnity and governing law) continue after termination.',
      ],
    },
    {
      title: 'Disclaimer of warranties',
      clauses: [
        'To the fullest extent permitted by law, the Service is provided “as is” and “as available”, and we give no warranty, express or implied, of merchantability, fitness for a particular purpose, accuracy, or non-infringement.',
        'Results, grades, fee calculations and other outputs depend on the data and settings entered by the School. The School is responsible for checking them before relying on them.',
      ],
    },
    {
      title: 'Limitation of liability',
      clauses: [
        'To the fullest extent permitted by law, we are not liable for any indirect, incidental, special or consequential loss, or for loss of profit, revenue, goodwill or data, arising out of or in connection with the Service.',
        'Subject to the next clause, our total liability to a School for all claims arising in connection with the Service is limited to the fees that School paid us for the Service in the twelve (12) months before the event giving rise to the claim.',
        'Nothing in these Terms excludes or limits any liability that cannot lawfully be excluded or limited, including liability for fraud.',
      ],
    },
    {
      title: 'Indemnity',
      clauses: [
        'The School shall indemnify and hold harmless the Company and its officers and employees against claims, losses and reasonable costs arising from: (a) the School Data or its use of the Service in breach of law or of a third party’s rights; (b) a breach of these Terms by the School or its Authorised Users; or (c) unauthorised use of the Service by anyone who obtained access through the School’s accounts or devices.',
      ],
    },
    {
      title: 'Events beyond our control',
      clauses: [
        'We are not liable for any failure or delay caused by events beyond our reasonable control, including power or internet failure, failure of third-party services, natural disaster, strike, war, government action, or a cyber attack despite reasonable precautions.',
      ],
    },
    {
      title: 'Notices and communications',
      clauses: [
        'We may give notices to a School by email to the address on its account, by a message in the Service, or by posting on our website. A notice takes effect when sent or posted.',
        `A School may contact us at ${REACH}, or at ${COMPANY_ADDRESS}.`,
      ],
    },
    {
      title: 'Changes to these Terms',
      clauses: [
        'We may update these Terms from time to time. The date at the top of this page shows when they were last changed. Where a change is significant we will tell Schools through the Service or by email. Continued use of the Service after a change takes effect means you accept the updated Terms.',
      ],
    },
    {
      title: 'Governing law and disputes',
      clauses: [
        'These Terms and any dispute arising out of or in connection with them or the Service are governed by the laws of the Islamic Republic of Pakistan.',
        'The parties shall first try in good faith to resolve any dispute by discussion. If it is not resolved within thirty (30) days, the courts at Karachi, Pakistan have exclusive jurisdiction, and each party submits to them.',
      ],
    },
    {
      title: 'General',
      clauses: [
        'These Terms are the entire agreement between us and the School about the Service and replace earlier understandings about it. If any provision is found unenforceable, the rest remains in force. A failure to enforce a right is not a waiver of it.',
        'A School may not assign or transfer its rights under these Terms without our written consent. We may assign ours to a successor to our business.',
      ],
    },
  ],
};

// ------------------------------------------------------------------------------------------------
// Privacy Policy
// ------------------------------------------------------------------------------------------------

const PRIVACY: LegalDoc = {
  title: 'Privacy Policy',
  intro: `This Privacy Policy explains what personal information ${P} collects, why, how it is protected, and the choices you have.`,
  sections: [
    {
      title: 'Who we are and our role',
      clauses: [
        `${P} (“we”, “us”) is a school management service. Our address is ${COMPANY_ADDRESS}.`,
        'For information about Schools and their owners that we use to register, verify, bill and secure the Service, we decide how and why it is used. For School Data (the records a School keeps about its students, parents and staff), the School decides how it is used and we process it on the School’s behalf to provide the Service.',
        'If you are a student, parent or staff member, your School is your first point of contact for your information.',
      ],
    },
    {
      title: 'Information we collect',
      clauses: [
        {
          text: 'We collect the following kinds of information:',
          list: [
            'Account details: name, email address, mobile number and role (administrator, principal, teacher, staff, accountant, parent or student).',
            'School records entered by Schools: students, staff, classes, attendance, timetables, fees, invoices, results, complaints, documents and messages. The School decides what it enters and is responsible for it.',
            'Registration details: when a School applies to join, the owner’s name and contact details, the School’s details and NTN, and the owner’s CNIC, used only to verify the application. The CNIC is erased once the application is decided; we keep only a one-way fingerprint of it and its last four digits to detect duplicate applications.',
            'Attendance location: when staff check in, the phone’s position is compared with the School’s campus area. It is used for that check-in.',
            'Approved device information: a public key that identifies the phone approved for attendance, and a device name.',
            'Payment information: the status, amount, date and reference of a payment, and the method type and, for cards, the card brand and last four digits, received from our payment partner. We do not receive or store full card numbers, security codes or bank passwords.',
            'Technical and security data: IP address, device and browser type, sign-in times, and a record of changes made in the Service (who changed what, and when).',
            'Communications: messages you send us and our replies.',
          ],
        },
        'If you choose “Continue with Google”, we receive your name and email address from Google to confirm that the mailbox is yours. We do not receive your Google password and we do not read your Google data.',
      ],
    },
    {
      title: 'Fingerprint, face and location',
      clauses: [
        'Fingerprint and face checks are carried out by the phone’s own security system. Your fingerprint or face data is not sent to us and is not stored by us. We store only a public key, which proves that the approved phone made the check.',
        'Location is read only when you check in for attendance, to confirm that you are at the School. We use it for that purpose and do not track your location at other times.',
        'The School decides whether to use these features and is responsible for informing its staff.',
      ],
    },
    {
      title: 'How we use information',
      clauses: [
        {
          text: 'We use personal information to:',
          list: [
            'provide, operate and support the Service for Schools and their Authorised Users;',
            'verify School applications and prevent fraud and duplicate or false registrations;',
            'send sign-in codes, receipts, notices and notifications by email, SMS, WhatsApp, push notification or in the app;',
            'process and record payments and issue receipts;',
            'keep the Service secure, investigate misuse and unauthorised access, and keep an audit trail;',
            'fix problems, improve the Service, and meet our legal obligations.',
          ],
        },
        'We do not sell personal information and we do not show advertising.',
      ],
    },
    {
      title: 'Why we may use your information',
      clauses: [
        'We use personal information where it is necessary to provide the Service under our agreement with the School, where you have given your agreement, where we are required to by law, or where it is in our legitimate interest to keep the Service secure and working. Where the law requires your agreement, you may withdraw it, which may limit what the Service can do for you.',
      ],
    },
    {
      title: 'Children and students',
      clauses: [
        'Student information is entered and controlled by the School. We process it only to provide the Service to the School. We do not contact students for marketing and we do not use their information for advertising.',
        'Parents and guardians who want to see, correct or delete a child’s information should contact the School first.',
      ],
    },
    {
      title: 'Who sees your information',
      clauses: [
        'Each School’s data is kept separate from every other School’s. Only people in that School, with the permission their role gives, can see it.',
        'Our staff can access it only when needed to run, secure and support the Service, and are bound by confidentiality.',
        {
          text: 'We share information only with:',
          list: [
            'service providers that help us run the Service, under agreements that limit their use of it: hosting and infrastructure, email delivery, SMS and WhatsApp messaging, push notifications and sign-in providers;',
            'our payment partner, to process payments;',
            'authorities, courts or other parties where we are required to by law or to protect rights, safety and the security of the Service; and',
            'a successor to our business, if the business is transferred, on the same terms as this policy.',
          ],
        },
      ],
    },
    {
      title: 'Cookies and similar technologies',
      clauses: [
        'We use a secure session cookie to keep you signed in, and your browser’s local storage for settings such as theme and layout. These are needed for the Service to work.',
        'We do not use advertising cookies or third-party analytics trackers on the Service.',
      ],
    },
    {
      title: 'Transfers outside Pakistan',
      clauses: [
        'Some of our service providers may process information on servers outside Pakistan. Where that happens we take reasonable steps to make sure the information remains protected.',
      ],
    },
    {
      title: 'How long we keep information',
      clauses: [
        'We keep a School’s data while it uses the Service. When a School leaves, it can ask us to export or delete its data, and we delete or anonymise it after a reasonable period, unless the law requires us to keep it.',
        'We keep payment records and security and audit records for as long as we need them for accounting, legal and security purposes.',
      ],
    },
    {
      title: 'Security',
      clauses: [
        'We protect information with encrypted connections, hashed passwords, short-lived sign-in tokens, role-based access, separation between Schools, and a record of changes. We limit access to those who need it.',
        'No system is perfectly secure. If we become aware of a breach that affects a School’s data we will tell that School without undue delay. Please keep your password and your phone private.',
      ],
    },
    {
      title: 'Your rights and choices',
      clauses: [
        `You may ask to see, correct or delete personal information we hold about you, and to object to or restrict some uses. Students’ and parents’ requests go through their School first. To contact us, write to ${REACH}. We may need to confirm who you are before we act, and we will reply within a reasonable time.`,
      ],
    },
    {
      title: 'Deleting your account and data',
      clauses: [
        'You can ask us to delete your account and the personal information we hold about you at any time. This applies to everyone who has an account: school staff, teachers, students, parents and guardians, school owners and administrators. It applies in the same way on the website and in the mobile app.',
        {
          text: 'How to ask:',
          list: [
            'open the page “Delete your account and data” on our website (skooledtech.com/delete-account), also reachable from “My profile” in the app and the website, and send the short form; or',
            `write to ${REACH}, with your name, your school, and the email address or User ID of your account; or`,
            'ask your School’s administrator, who can deactivate your account and remove your personal records at the School.',
          ],
        },
        'We may need to confirm that the request really comes from you before we act on it. We aim to answer within 7 days and to complete the request within 30 days, unless the law, or a School’s own records, require us to take longer.',
        {
          text: 'What we delete: your profile and contact details, your photo, your sign-in and the devices linked to it, and the personal information held in your account. Fingerprint and face data are checked on your own phone and are not stored on our servers, so there is nothing of that kind to delete from us.',
          list: [
            'Records that belong to the School, such as fees paid, attendance, results and school accounts, are the School’s records. The School decides how long they are kept; where we delete them on its instruction, or where they must remain, we remove or anonymise your name from them as far as the law and the School’s needs allow.',
            'We keep payment records and security and audit records for as long as we need them for accounting, legal and security purposes, as described in “How long we keep information”.',
          ],
        },
        'A School that wants to stop using the Service can ask us to export or delete all of its data. The School’s owner should write to us from the email address on the School’s account. Removing the app from your phone does not delete your account; please use the steps above.',
      ],
    },
    {
      title: 'Links to other sites',
      clauses: [
        'The Service may link to other websites. We are not responsible for their content or privacy practices.',
      ],
    },
    {
      title: 'Changes to this policy',
      clauses: [
        'We may update this policy. The date at the top of this page shows when it was last changed, and where a change is significant we will tell Schools through the Service or by email.',
      ],
    },
    {
      title: 'Contact us',
      clauses: [
        `${P}, ${COMPANY_ADDRESS}. ${COMPANY_EMAIL ? `Email: ${COMPANY_EMAIL}. ` : ''}Phone: ${COMPANY_PHONE}.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------------------------------------
// Refund and Cancellation Policy
// ------------------------------------------------------------------------------------------------

const REFUND: LegalDoc = {
  title: 'Refund and Cancellation Policy',
  intro: `This policy explains how cancellations and refunds work for the Plans and add-ons that a School buys for ${P}.`,
  sections: [
    {
      title: 'Try before you pay',
      clauses: ['A School can start with a free trial, so the Service can be seen working before any payment. Nothing is charged during a trial.'],
    },
    {
      title: 'How payment works',
      clauses: [
        'Plans are paid online in Pakistani Rupees (PKR) through our payment partner, using a card, bank account, mobile wallet or Raast. Card and account details are entered only on the payment partner’s secure page; we never see or store them.',
        'When the payment is confirmed, the Plan is activated and a receipt is available.',
      ],
    },
    {
      title: 'Renewal and cancellation',
      clauses: [
        'A Plan lasts for the period paid for (one month or one year). It does not renew automatically and we never charge a School without the School paying. We remind the School before the period ends so it can pay again to continue.',
        'A School may stop using the Service at any time and keeps full access until the end of the period it has paid for.',
      ],
    },
    {
      title: 'When we refund',
      clauses: [
        {
          text: 'We refund in the following cases:',
          list: [
            'First purchase: if the School asks within seven (7) days of its first payment for a Plan, we refund it in full.',
            'Duplicate or incorrect charge: if a School is charged twice, or the wrong amount, we refund the extra amount in full.',
            'Payment received but Plan not activated: if a payment went through but the Plan was not activated and we cannot fix it within three (3) working days, we refund it in full.',
            'Own-domain add-on: refunded in full within seven (7) days of payment if the domain has not yet been connected.',
          ],
        },
      ],
    },
    {
      title: 'When we do not refund',
      clauses: [
        'After the first seven (7) days, a Plan that has been paid for and used is not refunded for the period already paid, because the Service has been provided. Stopping early does not create a refund for the remaining days, but the School keeps access until the period ends.',
      ],
    },
    {
      title: 'How to request a refund',
      clauses: [
        `Contact us at ${REACH} with the School’s name, the date and amount of the payment, and the payment reference shown on the receipt. We reply within two (2) working days.`,
      ],
    },
    {
      title: 'How refunds are paid',
      clauses: [
        'An approved refund is returned to the same card, account or wallet used for the payment. It normally reaches the School within seven (7) to ten (10) working days after approval, depending on the bank or wallet provider.',
      ],
    },
    {
      title: 'Fees paid to a school',
      clauses: [
        'When a School collects fees online through its own account, that money belongs to the School. Questions about a school fee, a discount or a refund of a school fee must be taken up with that School.',
      ],
    },
    {
      title: 'Disputes',
      clauses: [
        'If a School believes a charge is wrong, it should contact us first so that we can resolve it quickly. These terms form part of our Terms and Conditions.',
      ],
    },
  ],
};

// ------------------------------------------------------------------------------------------------
// Service Delivery Policy
// ------------------------------------------------------------------------------------------------

const SERVICE: LegalDoc = {
  title: 'Service Delivery Policy',
  intro: `${P} is a digital service. This policy explains how it is delivered, when a Plan starts, and how to get help.`,
  sections: [
    {
      title: 'A digital service',
      clauses: [`${P} is software used online. No physical goods are supplied, so there is no shipping and no delivery charge.`],
    },
    {
      title: 'Getting started',
      clauses: [
        'A School registers on our website. Our team checks the details and tells the School by email when it is approved.',
        'After approval, the School signs in at skooledtech.com and its own address is ready to use.',
      ],
    },
    {
      title: 'When a paid Plan starts',
      clauses: [
        'A paid Plan is activated automatically as soon as the payment is confirmed, normally within a few minutes. A receipt is issued, and the Plan shows under Plans and billing.',
        'If the Plan has not appeared within one (1) hour of a confirmed payment, the School should contact us and we will correct it.',
      ],
    },
    {
      title: 'Where the Service can be used',
      clauses: [
        'The Service works in any modern web browser on a computer, tablet or phone. An Android application can be installed from our install page, and on iPhone the website can be added to the Home Screen.',
      ],
    },
    {
      title: 'Prices',
      clauses: ['All prices are in Pakistani Rupees (PKR) and are shown on the Plans page before payment.'],
    },
    {
      title: 'Support',
      clauses: [
        COMPANY_EMAIL ? `Support is available by email at ${COMPANY_EMAIL} and by phone at ${COMPANY_PHONE}. We reply to emails within two (2) working days.` : `Support is available by phone at ${COMPANY_PHONE}, or in person at ${COMPANY_ADDRESS}.`,
      ],
    },
    {
      title: 'Service availability',
      clauses: [
        'We work to keep the Service available at all times. Planned maintenance is carried out, where possible, at times of low use. See the Terms and Conditions for the limits of our responsibility.',
      ],
    },
    {
      title: 'If something goes wrong',
      clauses: [
        'If the Service is unavailable or a payment is not applied, tell us and we will put it right. Our Refund and Cancellation Policy explains when money is returned.',
      ],
    },
  ],
};

export const LEGAL_DOCS = { terms: TERMS, privacy: PRIVACY, refund: REFUND, service: SERVICE } as const;
export type LegalKind = keyof typeof LEGAL_DOCS;
