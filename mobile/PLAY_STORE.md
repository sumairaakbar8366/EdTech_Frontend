# Google Play: what to enter

Everything the Play Console asks for, written from what the app really does. Package name: `com.skooledtech.app`.
Check each answer once against the app before you submit: a wrong answer in the Data safety form is a bigger risk than a missing one.

Files in `play-store/`: `icon-512.png` (store icon) and `feature-graphic-1024x500.png` (the banner). Phone screenshots must be taken from the real app (see the end).

## Links to enter

| Field | Value |
|---|---|
| Privacy policy | https://skooledtech.com/privacy |
| Account deletion request page (Data safety) | https://skooledtech.com/delete-account |
| Contact email | info@skooledtech.com |
| Contact phone | +92 314 7087874 |
| Website | https://skooledtech.com |

## Store listing (English, en-US)

**App name** (max 30): `Skool EdTech`

**Short description** (max 80):
`School app: attendance, fees, results, timetable and much more in one place.`

**Full description** (max 4000):

```
Your whole school, in your pocket.

Skool EdTech brings principals, teachers, accountants, parents and students together in one app. Attendance, fees, results, timetable and messages are a tap away, so nobody has to phone the school or wait for a paper slip.

You need an account from your school to use the app. A school registers for its own account at skooledtech.com.

FOR PARENTS AND STUDENTS
• See attendance, timetable, results and fee status whenever you need them.
• Read messages from your school's teachers and office.
• One login for every family member.

FOR TEACHERS
• Mark attendance for each class in a few taps.
• See your timetable and classes, enter marks, and share material and assignments.
• Check in to school with your fingerprint or face, on your own approved phone and only when you are at school.

FOR PRINCIPALS AND ADMINISTRATORS
• See the whole school at a glance: admissions, students, staff, attendance, fees and results.

FOR ACCOUNTANTS
• Fees, invoices, receipts and payroll in one place.

BUILT FOR REAL SCHOOLS
• Attendance that cannot be marked for a friend: only the approved phone, and only from inside the school.
• Fingerprint or face check, done on your own phone: your fingerprint never leaves it.
• Works when the internet is slow or gone: your school's recent data is kept on the phone and changes are sent when you are back online.
• Every person sees only what their role allows. Each school's data is kept separate from every other school's.
• Available on Android, and on iPhone by adding the website to the Home Screen.

SAFE AND PRIVATE
Your school owns its data. We use encrypted connections, hashed passwords and a record of every sensitive change. You can ask us to delete your account at any time: skooledtech.com/delete-account.

Skool EdTech is powered by A Net Cyber Solutions, Karachi, Pakistan. Questions? info@skooledtech.com
```

**Short description and full description in Urdu (ur), optional.** Have a native speaker read it before you publish:

`اسکول کی ایپ: حاضری، فیس، نتائج، ٹائم ٹیبل اور پیغامات ایک جگہ۔`

```
اسکول ایڈ ٹیک ان اسکولوں کی ایپ ہے جو اسکول ایڈ ٹیک سسٹم استعمال کرتے ہیں۔ اپنے اسکول کے دیے ہوئے اکاؤنٹ سے لاگ ان کریں اور اپنے کردار کے مطابق سب کچھ دیکھیں: پرنسپل، استاد، اکاؤنٹنٹ، والدین یا طالب علم۔

ایپ استعمال کرنے کے لیے اسکول کی طرف سے اکاؤنٹ ضروری ہے۔

• اساتذہ: کلاس کی حاضری، ٹائم ٹیبل، نمبر اور اسائنمنٹ۔
• عملہ: اپنے منظور شدہ فون سے انگلی کے نشان یا چہرے کے ذریعے اسکول پہنچنے کی حاضری۔
• والدین اور طلبہ: حاضری، ٹائم ٹیبل، نتائج، فیس اور اسکول کے پیغامات۔
• انٹرنیٹ سست یا بند ہو تو بھی ایپ کام کرتی ہے۔
• آپ کی انگلی کا نشان آپ کے فون سے باہر نہیں جاتا۔
```

## App access (reviewers must be able to sign in)

Choose **"All or some functionality is restricted"** and add instructions. Create the accounts first in the `demo` school (Users & Access), with strong passwords, and fill in the real values:

```
Open the app, choose Login. Enter the details below.

Administrator:  User ID: <ID>    Password: <PASSWORD>
Teacher:        User ID: <ID>    Password: <PASSWORD>
Parent:         User ID: <ID>    Password: <PASSWORD>

Signing in needs only the username and password: no 2-step verification, no one-time code, no QR code, and no payment.

Staff attendance check-in uses the teacher's fingerprint or face on the teacher's own approved phone, and only works from inside the school campus. This is to stop anyone marking attendance for someone else. A reviewer cannot complete this check outside the school, so please skip it. Every other feature works without it, for example students' class attendance, timetable and exams.

The demo school is filled with sample data (students, classes, fees, results).
```

Do not use real people's data in the demo school, and keep these accounts for Google only.

## Data safety form

Does the app collect or share data? **Yes.** Is all data encrypted in transit? **Yes** (HTTPS). Can users request that data is deleted? **Yes**, with the page above.

Answer "collected" for each of these. "Shared" is **No** for all of them: the companies that host the service, send email and WhatsApp messages, or provide Google sign-in work for us as service providers, which Google does not count as sharing.

| Data type | Collected | Why (purposes) | Required |
|---|---|---|---|
| Name, email address, user IDs, phone number, address | Yes | App functionality, account management | Required |
| Other info: date of birth, emergency contact, national ID number (only when a school owner registers; erased after the application is decided) | Yes | App functionality, account management, fraud prevention and security | Required |
| Precise location | Yes, only when staff check in at school | App functionality (attendance), fraud prevention and security | Optional (only if a school uses location check-in) |
| Photos | Yes (profile pictures and uploads) | App functionality | Optional |
| Files and docs | Yes (documents a school or family uploads) | App functionality | Optional |
| Other in-app messages | Yes (messages between school users) | App functionality, communications | Optional |
| Other financial info: fee and salary records | Yes | App functionality | Required for schools that use fees and payroll |
| Device or other IDs: a key that marks a phone as the approved one for attendance | Yes | Fraud prevention and security | Optional |

Answer **No** for: health and fitness, contacts, calendar, web browsing history, audio, SMS or call logs, installed apps, crash logs and diagnostics (the app has no analytics, advertising or crash-reporting library: confirm with the developer if one is added later).

Fingerprint and face: the app only asks the phone to unlock; no biometric data is collected or sent. Say this in "Biometric" if asked: not collected.

Security practices to tick: data is encrypted in transit; you provide a way to request deletion; follows the Families policy: see below.

## Permissions (all are asked only when the feature is used)

| Permission | Used for |
|---|---|
| Fingerprint / face (USE_BIOMETRIC, USE_FINGERPRINT) | Unlock the app and confirm staff attendance on the phone |
| Precise and approximate location (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION) | Confirm a staff member is at school when they check in. Only while the app is open; never in the background |
| Camera (CAMERA) | Take a photo to upload, such as a profile picture |

The app does not ask for background location, SMS, call logs, contacts or storage access.

## Content rating, target audience, ads

* **Ads:** No, the app contains no ads.
* **App category:** Education (or Productivity). Type: App. Free.
* **Content rating (IARC questionnaire):** no violence, no sexual content, no gambling, no drugs. Say **yes** to "users can communicate with each other" (school messages) and **no** to "shares location with other users". Result is normally "Everyone" or "3+".
* **Target audience:** decide this with the company. Students under 13 have logins. If the app is "for children under 13", Google's Families policy applies, with extra rules. The safer choice is to select **13 and over** (and 18+), and describe the app as for school staff, parents and older students.
* **News app, health app, government app, financial features, COVID:** No.

## Payments

The app does not sell anything and has no purchase screens. A school's plan is paid to the company directly (invoice, JazzCash) and is not offered, priced or linked inside the app. Parents' school fees are payments for a real-world service.

## Screenshots (take them from the real app)

At least 2 phone screenshots, 16:9 or 9:16, each side between 320 and 3840 px. Suggested six, in this order, from the demo school:

1. The welcome screen / sign-in.
2. The dashboard of an administrator.
3. A teacher marking class attendance.
4. The timetable.
5. A parent seeing results and fees.
6. The fingerprint check-in screen.

On a phone, take a normal screenshot of each screen. Do not show real students' names.

## Before you press "Send for review"

- [ ] Privacy policy opens at skooledtech.com/privacy and mentions the app, location and deleting your account.
- [ ] skooledtech.com/delete-account opens and the form works.
- [ ] The demo accounts sign in on a clean phone.
- [ ] Data safety form matches the table above.
- [ ] Release first to **Internal testing**, install it from the Play link, and try sign-in, attendance, and the offline mode.
- [ ] Production access: an organization account does not need the 12-tester closed test that new personal accounts need. Check the Console message for your account.
