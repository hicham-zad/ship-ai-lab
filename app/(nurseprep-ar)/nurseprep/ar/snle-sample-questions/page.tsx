// SEO (KP Saudi Arabia, Arabic, 2026-12-02): "نماذج اختبار الهيئة السعودية للتخصصات الصحية" 320/mo, "نماذج اختبارات الهيئة ..." 90,
// "أسئلة اختبار الهيئة السعودية للتخصصات الصحية" 20, "اختبار الهيئة للتمريض" 50.
// SERP read 2026-12-02: almaal.org / mhtwyat.com list "نماذج" with no sources and no explanations, PDFs of recalled items, an SCFHS blueprint PDF,
// Lecturio. Gap: practice questions with the answer hidden, an Arabic explanation, and a linked open source for each, clearly NOT real exam items.
// Questions: data/nurseprep/sample-questions.ts (from the SNLE Prep bank, VERIFIED against Open RN CC BY 4.0 / WHO). No English twin.
import Link from 'next/link';
import type { Metadata } from 'next';
import { SampleQuestions } from '@/components/nurseprep/SampleQuestions';
import { NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';

const path = '/ar/snle-sample-questions';
const title = 'نماذج اختبار الهيئة السعودية للتخصصات الصحية تمريض مع الحل';
const description =
  '12 سؤالاً تدريبياً بنمط اختبار الهيئة للتمريض (SNLE) مع الإجابة وشرح بالعربية ومصدر لكل سؤال، موزعة على الأقسام الأربعة. ليست أسئلة مسربة.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  lang: 'ar',
  image: '/nurseprep/guides/snle-scenario-question-steps-ar.webp',
  keywords: ['نماذج اختبار الهيئة السعودية للتخصصات الصحية', 'نماذج اختبار الهيئة تمريض', 'أسئلة اختبار الهيئة السعودية للتخصصات الصحية', 'اختبار الهيئة للتمريض', 'أسئلة SNLE'],
});

const FAQ: QA[] = [
  {
    q: 'هل هذه أسئلة اختبار الهيئة الحقيقية؟',
    a: 'لا. هي أسئلة كُتبت للتدريب من كتب تمريض مفتوحة ومن إرشادات منظمة الصحة العالمية، ولكل سؤال مصدر مذكور. أسئلة الاختبار الحقيقية سرية، وقواعد الهيئة تمنع نشرها.',
  },
  {
    q: 'لماذا الأسئلة بالإنجليزية؟',
    a: 'لأن اختبار الهيئة للتمريض (SNLE) نفسه بالإنجليزية. الأفضل أن تتعود على صيغة السؤال الإنجليزية من الآن، والشرح بالعربية يساعدك على الفهم.',
  },
  {
    q: 'كم سؤالاً في الاختبار الحقيقي؟',
    a: '200 سؤال اختيار من متعدد في جزأين، مدة كل جزء 120 دقيقة. نحو 80 سؤالاً من تمريض البالغين، و60 من الأم والطفل، و40 من الأساسيات، و20 من الإدارة والقيادة.',
  },
  {
    q: 'أين أجد نماذج أكثر؟',
    a: 'تقدم الهيئة اختباراً تجريبياً رسمياً مأخوذاً من بنك أسئلتها، ويمكن التقديم عليه من موقعها. وتطبيق SNLE Prep فيه أكثر من 1,500 سؤال تدريبي مع الشرح وثلاثة اختبارات تجريبية كاملة.',
  },
  {
    q: 'هل ملفات «1000 سؤال برومترك PDF» مفيدة؟',
    a: 'غالباً هي أسئلة متذكَّرة من الاختبار، ونشرها مخالف لقواعد الهيئة، وكثير من إجاباتها خاطئة ولا مصدر لها. الأفضل أن تتدرب على أسئلة لها شرح ومصدر واضح.',
  },
];

export default function Page() {
  return (
    <NpGuide
      lang="ar"
      path={path}
      crumb="نماذج أسئلة"
      h1="نماذج اختبار الهيئة السعودية للتخصصات الصحية تمريض: 12 سؤالاً مع الحل"
      title={title}
      description={description}
      lede="أسئلة تدريبية بنمط اختبار الرخصة السعودية للتمريض (SNLE)، بالإنجليزية مثل الاختبار، ومع كل سؤال الإجابة وشرح بالعربية ورابط المصدر. حاول الإجابة قبل أن تفتح الحل."
      faq={FAQ}
      sources={[
        { label: 'Open RN Nursing Fundamentals 2e (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingfundamentals/' },
        { label: 'Open RN Nursing Pharmacology (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/pharmacology/' },
        { label: 'Open RN Nursing Management and Professional Concepts 2e, ch. 2.3 Tools for Prioritizing (CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/' },
        { label: 'WHO: The treatment of diarrhoea, a manual for physicians and other senior health workers (PDF)', url: 'https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf' },
        { label: 'الهيئة السعودية للتخصصات الصحية: دليل محتوى اختبار SNLE، سبتمبر 2025 (PDF)', url: 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf' },
      ]}
    >
      <p className="np-answer">
        <strong>الجواب المختصر</strong>{' '}هذه 12 سؤالاً تدريبياً، ثلاثة من كل قسم من أقسام اختبار الهيئة للتمريض، مكتوبة للتدريب وليست من الاختبار الحقيقي. الإجابة
        والشرح بالعربية مخفيان تحت كل سؤال.
      </p>

      <h2>قبل أن تبدأ: كيف تُكتب أسئلة اختبار الهيئة؟</h2>
      <p>
        كل سؤال في SNLE اختيار من متعدد بأربعة خيارات وإجابة واحدة هي «الأفضل»، وأغلب الأسئلة سيناريو عن مريض: ماذا تفعل الممرضة أولاً؟ ما الإجراء الأنسب؟
        لذلك قد تجد خيارين صحيحين، والمطلوب الأولى منهما. هذه طريقة عملية للحل:
      </p>
      <NpFigure
        name="snle-scenario-question-steps-ar"
        alt="رسم يدوي لخمس خطوات لحل سؤال سيناريو في اختبار الهيئة: اقرأ المطلوب، حدد المريض والمشكلة، انتبه لكلمات الأولوية، استبعد الخطأ، اختر الإجراء الأكثر أماناً"
        title="خطوات حل سؤال سيناريو في اختبار الهيئة للتمريض"
      />
      <ol>
        <li>
          <strong>اقرأ المطلوب أولاً.</strong>{' '}آخر سطر في السؤال يقول لك ماذا يريد: أول إجراء؟ أفضل تعليم للمريض؟ أي عبارة تدل على أن المريض لم يفهم؟
        </li>
        <li>
          <strong>حدد المريض والمشكلة.</strong>{' '}العمر، التشخيص، العلامات الحيوية، والدواء الذي يأخذه.
        </li>
        <li>
          <strong>انتبه لكلمات الأولوية.</strong>{' '}first وpriority وmost appropriate وimmediately تعني أن عليك ترتيب الخيارات، لا البحث عن خيار صحيح فقط.
        </li>
        <li>
          <strong>استبعد الخطأ الواضح.</strong>{' '}الخيارات التي فيها «never» أو «always» أو تأجيل لإجراء عاجل غالباً خاطئة.
        </li>
        <li>
          <strong>اختر الإجراء الأكثر أماناً.</strong>{' '}عند الشك: مجرى الهواء ثم التنفس ثم الدورة الدموية، والحالة الحادة قبل المزمنة. هذه أدوات ترتيب الأولويات في{' '}
          <a href="https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/" target="_blank" rel="noopener noreferrer" title="Open RN: Tools for Prioritizing">
            كتاب Open RN
          </a>
          .
        </li>
      </ol>

      <h2>نماذج أسئلة أساسيات التمريض (<bdi>Nursing Fundamentals</bdi>)</h2>
      <p>20% من الاختبار. مكافحة العدوى وسلامة إعطاء الأدوية من أكثر المواضيع تكراراً في هذا القسم.</p>
      <SampleQuestions lang="ar" ids={['SNLE-P002', 'SNLE-B17F-003', 'SNLE-B17F-004']} />

      <h2>نماذج أسئلة تمريض البالغين (<bdi>Adult Nursing</bdi>)</h2>
      <p>40% من الاختبار، أكبر قسم. هنا أدوية السكري ومميعات الدم وعلامات النزف.</p>
      <SampleQuestions lang="ar" ids={['SNLE-P015', 'SNLE-B10-007', 'SNLE-B10-008']} />

      <h2>نماذج أسئلة تمريض الأم والطفل (Maternal-Child)</h2>
      <p>30% من الاختبار. من مواضيعه سُمّية المغنيسيوم في تسمم الحمل، وجفاف الأطفال بسبب الإسهال.</p>
      <SampleQuestions lang="ar" ids={['SNLE-P023', 'SNLE-P027', 'SNLE-B2-016']} />

      <h2>نماذج أسئلة الإدارة والقيادة (<bdi>Management &amp; Leadership</bdi>)</h2>
      <p>10% من الاختبار. أغلب أسئلته عن ترتيب الأولويات بين المرضى والإبلاغ عن الأخطاء.</p>
      <SampleQuestions lang="ar" ids={['SNLE-B17M-002', 'SNLE-B18-007', 'SNLE-B18-010']} />

      <h2>كلمات إنجليزية تتكرر في أسئلة الاختبار</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>في السؤال</th>
            <th>المعنى</th>
            <th>ماذا تفعل</th>
          </tr>
        </thead>
        <tbody>
          <tr><td dir="ltr">What is the priority / first action?</td><td>ما الأولوية / أول إجراء؟</td><td>رتب الخيارات، فقد يكون أكثر من خيار صحيحاً</td></tr>
          <tr><td dir="ltr">Most appropriate</td><td>الأنسب</td><td>اختر الأفضل في هذا الموقف بالذات</td></tr>
          <tr><td dir="ltr">Needs further teaching</td><td>يحتاج إلى تثقيف إضافي</td><td>ابحث عن العبارة الخاطئة التي قالها المريض</td></tr>
          <tr><td dir="ltr">Notify the provider</td><td>أبلغ الطبيب</td><td>غالباً بعد إجراء الأمان الفوري، لا بدلاً منه</td></tr>
          <tr><td dir="ltr">Contraindicated</td><td>ممنوع استعماله</td><td>ابحث عن السبب في حالة المريض</td></tr>
          <tr><td dir="ltr">Adverse effect</td><td>أثر ضار</td><td>فرّق بينه وبين الأثر الجانبي المتوقع</td></tr>
          <tr><td dir="ltr">Assess</td><td>قيّم</td><td>التقييم يأتي قبل التدخل غالباً، إلا في الطوارئ</td></tr>
        </tbody>
      </table>

      <h2>كيف تستفيد من هذه النماذج؟</h2>
      <ul>
        <li>أجب أولاً دون أن تفتح الحل، واكتب إجابتك.</li>
        <li>اقرأ الشرح حتى لو أجبت صحيحاً: اعرف لماذا الخيارات الأخرى خاطئة.</li>
        <li>افتح المصدر للموضوع الذي أخطأت فيه، واقرأ الفقرة كاملة.</li>
        <li>اجمع أخطاءك في قائمة واحدة، وراجعها كل أسبوع.</li>
        <li>
          اعرف شكل الاختبار وأقسامه ونسبها في{' '}
          <Link href="/ar/snle-exam" title="اختبار الهيئة السعودية للتخصصات الصحية للتمريض">
            دليل اختبار الهيئة للتمريض
          </Link>
          .
        </li>
      </ul>

      <h2>انتبه من «الأسئلة المسربة»</h2>
      <p>
        ستجد ملفات بعنوان «1000 سؤال برومترك» أو «أسئلة الهيئة المسربة». دليل الهيئة يمنع مشاركة محتوى الاختبار بعده، بما في ذلك على الإنترنت، وهذه القوائم
        غالباً بلا مصدر وإجابات بعضها خاطئة. الأسئلة في هذه الصفحة كُتبت للتدريب فقط، ولكل منها مصدر يمكنك مراجعته.
      </p>
    </NpGuide>
  );
}
