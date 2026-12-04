// Official SCFHS fees for nursing, used on every nurseprep page that mentions money. One place, one source.
// 1) Classification + registration: SCFHS fee schedule PDF (https://scfhs.org.sa/sites/default/files/2024-01/alrswm.pdf, linked from the
//    Professional Registration service guide node/1985). Read 2026-12-02 from the rendered table (pages 3 and 9). Columns: admin fee,
//    classification fee, registration fee, total, in SAR. Same amounts for all three routes (direct decision, assessment, exam).
//    Page 3 shows 1430 for "Nurse Specialist / exam"; its parts add to 1340 and page 9 says 1340, so 1340 is used.
// 2) Exam eligibility: "Professional Practice Licensure Exams Eligibility" service guide (node/1991): SAR 120, 5 business days, covers SNLE.
// 3) Certificate recognition (node/2010): SAR 600. Refund (node/2030): 50% if cancelled within one month of payment and before the assessment.
export const FEE_SOURCE = { label: 'SCFHS fee schedule (PDF, published January 2024)', url: 'https://scfhs.org.sa/sites/default/files/2024-01/alrswm.pdf' };
export const ELIGIBILITY = { label: 'SCFHS: Professional Practice Licensure Exams Eligibility, service guide', url: 'https://scfhs.org.sa/en/node/1991', fee: 120, days: 5 };
export const REGISTRATION_GUIDE = { label: 'SCFHS: Professional Registration, service guide', url: 'https://scfhs.org.sa/en/node/1985' };
export const STATUS_GUIDE = { label: 'SCFHS: Checking request status in Mumaris+', url: 'https://scfhs.org.sa/en/node/2033' };
export const RECOGNITION_GUIDE = { label: 'SCFHS: Professional Certificate Recognition, service guide', url: 'https://scfhs.org.sa/en/node/2010', fee: 600 };
export const REFUND_GUIDE = { label: 'SCFHS: Professional Registration and Classification Fees Refund, service guide', url: 'https://scfhs.org.sa/en/node/2030' };

export type NurseFeeRow = { en: string; ar: string; admin: number; classification: number; registration: number; total: number };
export const NURSE_FEES: NurseFeeRow[] = [
  { en: 'Nurse Specialist (BSN)', ar: 'أخصائي تمريض', admin: 200, classification: 900, registration: 240, total: 1340 },
  { en: 'Senior Nurse Specialist', ar: 'أخصائي تمريض أول', admin: 200, classification: 900, registration: 320, total: 1420 },
  { en: 'Nurse Trainee', ar: 'ممرض متدرب', admin: 200, classification: 900, registration: 240, total: 1340 },
  { en: 'Nursing Technician', ar: 'فني تمريض', admin: 200, classification: 400, registration: 160, total: 760 },
  { en: 'Health Assistant', ar: 'مساعد صحي', admin: 200, classification: 400, registration: 160, total: 760 },
];
