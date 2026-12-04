// DataFlow (primary source verification for SCFHS). Only from DataFlow's own documents, read 2026-12-02:
// 1) SCFHS page: https://dataflowgroup.com/verification-services/healthcare/saudi-commission-for-health-specialties
//    (SCFHS verification partner since 2008 in KSA; Riyadh office temporarily closed, support online; report transfer: new SCFHS report within 5 days
//    if no extra documents; support WhatsApp +966 114869142).
// 2) FAQ for SCFHS applications (PDF, uploaded 2026-12): 15-25 working days standard; passport + documents to verify (+ name change certificate);
//    no attestation/apostille, no translations, no physical copies; LOA mandatory, signed digitally; everything at submission (later = extra fee + delay);
//    confirmation email from notifications@dataflowgroup.com with Case Number; reports: before 10 March 2026 at dataflowstatus.com (case + passport),
//    on/after that date in your account; refund request within 48 hours of payment; one free appeal for Discrepancy/Unable to Verify within 180 days;
//    support scfhssupport@dataflowgroup.com, +966 114 869 142, WhatsApp +971 50 349 4337.
// 3) Customer Reference Kit for SCFHS (PDF, uploaded 2024-09, footer © 2026): fees below; average 25 working days; express ~14 working days;
//    "review your classification by registering on Mumaris+" before starting; 9-step application guide; no health licence -> endorsement letter + experience certificate.
// The 2017 Arabic FAQ (dfscfhs.com) is outdated: that site no longer loads. Not used.
export const DF_PAGE = { label: 'DataFlow Group: Saudi Commission for Health Specialties (SCFHS)', url: 'https://dataflowgroup.com/verification-services/healthcare/saudi-commission-for-health-specialties' };
export const DF_FAQ = { label: 'DataFlow Group: FAQs for SCFHS applications (PDF)', url: 'https://dataflowgroup.com/wp-content/uploads/2026/12/FAQ_SCFHS.pdf' };
export const DF_KIT = { label: 'DataFlow Group: Customer Reference Kit for SCFHS, fees and step-by-step guide (PDF)', url: 'https://dataflowgroup.com/wp-content/uploads/2024/09/Customer-Reference-Kit-for-SCFHS-EN-Current-Contract-2.pdf' };
export const DF_STATUS = 'https://www.dataflowstatus.com/';
export const DF_CLASSIFICATION_REQS = { label: 'SCFHS: Professional classification requirements', url: 'https://scfhs.org.sa/en/professional-classification-requirements' };

export type DfFee = { en: string; ar: string; sar: number; noteEn: string; noteAr: string };
export const DF_NURSE_FEES: DfFee[] = [
  { en: 'New licence (nurse, non-physician)', ar: 'ترخيص جديد (تمريض وغير الأطباء)', sar: 500, noteEn: '1 qualification + 1 health licence + CrossCheck', noteAr: 'مؤهل واحد + رخصة مهنية واحدة + CrossCheck' },
  { en: 'Fresh graduate (new licence)', ar: 'حديث التخرج (ترخيص جديد)', sar: 600, noteEn: '1 qualification + CrossCheck', noteAr: 'مؤهل واحد + CrossCheck' },
  { en: 'Renewal (nurse, non-physician)', ar: 'تجديد (تمريض وغير الأطباء)', sar: 350, noteEn: '1 document + CrossCheck', noteAr: 'وثيقة واحدة + CrossCheck' },
  { en: 'Each additional document', ar: 'كل وثيقة إضافية', sar: 300, noteEn: 'add-on to a package only', noteAr: 'إضافة على باقة فقط' },
  { en: 'Express service (optional)', ar: 'الخدمة السريعة (اختيارية)', sar: 500, noteEn: 'average about 14 working days', noteAr: 'متوسط نحو 14 يوم عمل' },
  { en: 'Applicant Assist (optional)', ar: 'المساعدة في التقديم (اختيارية)', sar: 150, noteEn: 'DataFlow fills the form within 2 working days', noteAr: 'تعبئة الطلب نيابة عنك خلال يومي عمل' },
  { en: 'SMS updates (optional)', ar: 'رسائل نصية بالحالة (اختيارية)', sar: 9.75, noteEn: 'status messages', noteAr: 'رسائل بتقدم الطلب' },
  { en: 'Report transfer to SCFHS', ar: 'نقل تقرير سابق إلى الهيئة', sar: 200, noteEn: 'reuse a previous DataFlow report', noteAr: 'إعادة استخدام تقرير داتا فلو سابق' },
];
