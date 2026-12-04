// Sample practice questions for the nurseprep guide pages, copied from the app's bank
// (~/Desktop/scfhs-prep-app/SNLE_questions_master.json, 2026-12-02). Written for study, never real exam items.
// Open RN textbooks are CC BY 4.0 (WisTech Open), so each question credits and links its source.
export type SampleQ = { id: string; section: string; stem: string; options: Record<string, string>; key: string; rationale: string; source_title: string; source_url: string; arabic: string };

export const SAMPLE_QUESTIONS: SampleQ[] = [
 {
  "id": "SNLE-B4-003",
  "section": "Nursing Fundamentals",
  "stem": "A pressure injury has full-thickness tissue loss with visible fat, but no muscle, tendon or bone is exposed. Which stage is it?",
  "options": {
   "A": "Stage 2 pressure injury",
   "B": "Stage 4 pressure injury",
   "C": "Unstageable pressure injury",
   "D": "Stage 3 pressure injury"
  },
  "key": "D",
  "rationale": "Stage 3 is full-thickness loss in which fat is visible, but cartilage, tendon, ligament, muscle and bone are not exposed. Stage 4 has such structures exposed.",
  "source_title": "Open RN Nursing Fundamentals 2e, ch. 10.4 Pressure Injuries (WisTech Open, CC BY 4.0)",
  "source_url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/10-4-pressure-injuries/",
  "arabic": "فقدان كامل للسماكة مع ظهور الدهون دون عضلة أو عظم = المرحلة 3."
 },
 {
  "id": "SNLE-B10-005",
  "section": "Adult Nursing",
  "stem": "A client taking warfarin asks whether to change eating habits. Which instruction is correct?",
  "options": {
   "A": "Keep a consistent intake of vitamin K foods such as green leafy vegetables",
   "B": "Eliminate green leafy vegetables and other vitamin K foods from the diet completely",
   "C": "Eat large amounts of green vegetables on weekends and none during the week",
   "D": "Take a vitamin K supplement each morning to keep the blood test results stable"
  },
  "key": "A",
  "rationale": "Clients should eat a normal, balanced diet and keep vitamin K intake consistent. Alcohol, cranberries and grapefruit increase warfarin effect and bleeding risk.",
  "source_title": "Open RN Nursing Pharmacology, ch. 6.12 Blood Coagulation Modifiers (CVTC, CC BY 4.0; derived from DailyMed)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/6-12-blood-coagulation-modifiers/",
  "arabic": "حافظ على كمية ثابتة من فيتامين ك في الغذاء."
 },
 {
  "id": "SNLE-B3-019",
  "section": "Maternal-Child Nursing",
  "stem": "During home treatment with ORS, a child vomits. What should the mother be advised to do?",
  "options": {
   "A": "Stop all fluids for 24 hours and let the stomach rest completely",
   "B": "Wait 10 minutes, then continue giving the fluid more slowly",
   "C": "Give the fluid faster to replace the losses from the vomiting",
   "D": "Give intravenous fluids at home using a caregiver-placed line"
  },
  "key": "B",
  "rationale": "WHO advises frequent small sips from a cup; if the child vomits, wait 10 minutes, then continue but more slowly, and keep giving extra fluid until the diarrhoea stops.",
  "source_title": "WHO Diarrhoea Treatment Guidelines (ORS and zinc)",
  "source_url": "https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf",
  "arabic": "عند القيء: انتظر 10 دقائق ثم تابع إعطاء السوائل ببطء."
 },
 {
  "id": "SNLE-B18-005",
  "section": "Management & Leadership",
  "stem": "According to Maslow's hierarchy, which need does the nurse address first for a client who is bleeding heavily and also worried about family?",
  "options": {
   "A": "The physiological need, by stopping the bleeding",
   "B": "The need to contact the family and reassure them first",
   "C": "The need for self-esteem and recognition from the team",
   "D": "The need for stable housing after the hospital stay"
  },
  "key": "A",
  "rationale": "Physiological needs form the base of Maslow's hierarchy and are addressed before safety, love and belonging, esteem and self-actualization.",
  "source_title": "Open RN Nursing Management and Professional Concepts 2e, ch. 2.3 Tools for Prioritizing (WisTech Open, CC BY 4.0)",
  "source_url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
  "arabic": "الحاجات الفسيولوجية أولاً: أوقف النزف."
 },
 {
  "id": "SNLE-B7-008",
  "section": "Nursing Fundamentals",
  "stem": "A client with a recent fall history is about to ambulate with a walker. Which action is most appropriate?",
  "options": {
   "A": "Let the client walk alone since a walker is in use",
   "B": "Use a gait belt and assist the client per agency policy",
   "C": "Remove the walker to prevent tripping",
   "D": "Ask the client to wait until a family member visits"
  },
  "key": "B",
  "rationale": "Even with assistive devices, clients with impaired gait often need staff assistance when transferring or walking. A gait belt is used per agency policy.",
  "source_title": "Open RN Nursing Fundamentals 2e, ch. 5.6 Preventing Falls (WisTech Open, CC BY 4.0; cites CDC STEADI and AHRQ)",
  "source_url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/5-6-preventing-falls/",
  "arabic": "استخدم حزام المشي ومساعدة الطاقم حتى مع المشاية."
 },
 {
  "id": "SNLE-B17M-004",
  "section": "Management & Leadership",
  "stem": "A nurse is concerned that a medication order may be unsafe because of an unclear abbreviation. What is the best approach?",
  "options": {
   "A": "Administer the medication as written on schedule and raise the concern with the prescriber at the end of the shift",
   "B": "Leave the concern to the pharmacist, because questioning a medication order is outside the scope of nursing",
   "C": "Speak up and clarify the order with the prescriber, using the chain of command if needed",
   "D": "Rewrite the order using the most likely meaning of the abbreviation so that the dose is not delayed"
  },
  "key": "C",
  "rationale": "The nurse follows Joint Commission SPEAK UP guidelines for any safety concern, such as unclear abbreviations or look-alike medications, and uses the chain of command for ethical concerns.",
  "source_title": "Open RN Nursing Pharmacology, ch. 2.5 Preventing Medication Errors (CVTC, CC BY 4.0; summarises IOM, ISMP, QSEN; WHO ideas used as facts only)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/2-5-preventing-medication-errors/",
  "arabic": "تحدث وتحقق من الأمر مع الطبيب عند أي قلق في السلامة."
 },
 {
  "id": "SNLE-P002",
  "section": "Nursing Fundamentals",
  "stem": "A nurse has just measured a patient's blood pressure and will now insert an indwelling urinary catheter for the same patient. What is the correct hand hygiene action?",
  "options": {
   "A": "No further hand hygiene is needed because hands were cleaned before touching the patient",
   "B": "Perform hand hygiene immediately before the procedure, then apply sterile gloves",
   "C": "Perform hand hygiene only after the catheter is inserted",
   "D": "Hand hygiene is unnecessary if gloves will be worn"
  },
  "key": "B",
  "rationale": "Moment 2 (before a clean/aseptic procedure) is separate from moment 1. Hand hygiene must be performed right before the procedure, and gloves do not replace it.",
  "source_title": "Open RN Nursing Fundamentals 2e, ch. 9.6 Preventing Infection (CC BY 4.0; cites CDC and WHO)",
  "source_url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/9-6-preventing-infection/",
  "arabic": "قبل إدخال القسطرة يجب غسل اليدين مباشرة ثم لبس القفازات المعقّمة؛ القفازات لا تغني عن النظافة اليدوية."
 },
 {
  "id": "SNLE-B17F-003",
  "section": "Nursing Fundamentals",
  "stem": "A prescription reads \"qd\" for the frequency of a medication. What should the nurse do?",
  "options": {
   "A": "Interpret it as every other day and give the first dose now, then document the interpretation used",
   "B": "Clarify with the provider and have the order rewritten without the abbreviation",
   "C": "Interpret it as four times a day and schedule equal intervals",
   "D": "Give the dose once as a daily order and ask the provider to clarify the abbreviation the next day"
  },
  "key": "B",
  "rationale": "Error-prone abbreviations (qd, qod, qhs, BID, QID, D/C, subq, APAP) should not be used. If one appears, clarify with the provider and have the order rewritten.",
  "source_title": "Open RN Nursing Pharmacology, ch. 2.5 Preventing Medication Errors (CVTC, CC BY 4.0; summarises IOM, ISMP, QSEN; WHO ideas used as facts only)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/2-5-preventing-medication-errors/",
  "arabic": "عند اختصار خطير: وضّح مع الطبيب وأعد كتابة الأمر."
 },
 {
  "id": "SNLE-B17F-004",
  "section": "Nursing Fundamentals",
  "stem": "A client cannot swallow an extended-release tablet. What is the best action?",
  "options": {
   "A": "Request an order for a liquid form or a different route, rather than crushing it",
   "B": "Crush the tablet finely and mix it with applesauce so that the full dose is easier to swallow",
   "C": "Split the tablet into quarters and give all the pieces together",
   "D": "Omit the dose, document that the client refused the medication and try again the following day"
  },
  "key": "A",
  "rationale": "Extended-release products are on the ISMP Do Not Crush list. Strategies include requesting a liquid form or a different route.",
  "source_title": "Open RN Nursing Pharmacology, ch. 2.5 Preventing Medication Errors (CVTC, CC BY 4.0; summarises IOM, ISMP, QSEN; WHO ideas used as facts only)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/2-5-preventing-medication-errors/",
  "arabic": "لا يُسحق الدواء ممتد المفعول بل يُطلب شكل سائل."
 },
 {
  "id": "SNLE-P015",
  "section": "Adult Nursing",
  "stem": "A patient with diabetes is unresponsive and cannot swallow. There is no IV access. Which treatment is most appropriate?",
  "options": {
   "A": "Oral juice",
   "B": "A second dose of insulin",
   "C": "Glucagon",
   "D": "Wait and recheck in 15 minutes"
  },
  "key": "C",
  "rationale": "When a client cannot take oral treatment, dextrose 50% IV or glucagon IM or subcutaneously is given. With no IV access, glucagon IM/SC is the option.",
  "source_title": "Open RN Nursing Pharmacology, ch. 9.4 Antidiabetics (CC BY 4.0; cites ADA)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/9-4-antidiabetics/",
  "arabic": "عند فقدان الوعي وعدم القدرة على البلع: غلوكاغون."
 },
 {
  "id": "SNLE-B10-007",
  "section": "Adult Nursing",
  "stem": "A client on IV heparin therapy has a platelet count that has dropped by 35% from baseline. Which action is most appropriate?",
  "options": {
   "A": "Increase the heparin infusion rate to the next step and recheck the platelet count tomorrow",
   "B": "Give protamine sulfate and then restart the heparin infusion at the same rate",
   "C": "Notify the provider and stop the heparin, as heparin-induced thrombocytopenia is suspected",
   "D": "Continue the infusion as ordered and repeat the platelet count at the end of the week"
  },
  "key": "C",
  "rationale": "HIT is a platelet drop of 30% or more after heparin. It can lead to thrombosis (HITT), and heparin should be discontinued immediately.",
  "source_title": "Open RN Nursing Pharmacology, ch. 6.12 Blood Coagulation Modifiers (CVTC, CC BY 4.0; derived from DailyMed)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/6-12-blood-coagulation-modifiers/",
  "arabic": "هبوط الصفائح 30% أو أكثر يعني احتمال HIT فيُوقف الهيبارين."
 },
 {
  "id": "SNLE-B10-008",
  "section": "Adult Nursing",
  "stem": "A client is receiving heparin and the nurse notes a falling blood pressure with a rising heart rate. What is the priority concern?",
  "options": {
   "A": "Dehydration, so oral fluids should be encouraged and vital signs rechecked",
   "B": "Internal bleeding, so the provider must be notified immediately",
   "C": "An allergic reaction to the flush solution, which needs no follow-up",
   "D": "A normal response to heparin, so vital signs are rechecked tomorrow"
  },
  "key": "B",
  "rationale": "These changes can indicate internal hemorrhage. The provider is notified immediately of new bleeding or bruising or sudden vital sign changes.",
  "source_title": "Open RN Nursing Pharmacology, ch. 6.12 Blood Coagulation Modifiers (CVTC, CC BY 4.0; derived from DailyMed)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/6-12-blood-coagulation-modifiers/",
  "arabic": "انخفاض الضغط وارتفاع النبض قد يعني نزفاً داخلياً."
 },
 {
  "id": "SNLE-P023",
  "section": "Maternal-Child Nursing",
  "stem": "A woman with severe preeclampsia is receiving magnesium sulfate. Before the next dose the nurse finds a respiratory rate of 10 breaths/min. What should the nurse do first?",
  "options": {
   "A": "Give the dose and recheck in 1 hour",
   "B": "Increase the infusion rate",
   "C": "Withhold the dose and notify the provider",
   "D": "Place the patient supine and continue"
  },
  "key": "C",
  "rationale": "Before each dose the respiratory rate should be at least 16/min, patellar reflexes present, and urine output at least 30 mL/h over the previous 4 hours (WHO product labeling). Signs of toxicity mean the dose is withheld.",
  "source_title": "WHO prequalification label, magnesium sulfate 500 mg/mL",
  "source_url": "https://extranet.who.int/prequal/sites/default/files/whopar_files/RH086part4.pdf",
  "arabic": "معدل تنفس 10 في الدقيقة يعني احتمال سمّية المغنيسيوم: يُوقف الدواء ويُبلَّغ الطبيب."
 },
 {
  "id": "SNLE-P027",
  "section": "Maternal-Child Nursing",
  "stem": "A child with diarrhoea is restless and irritable, has sunken eyes, drinks eagerly and has a skin pinch that goes back slowly. According to WHO, which classification and plan apply?",
  "options": {
   "A": "No dehydration: Treatment Plan A",
   "B": "Severe dehydration: Treatment Plan A",
   "C": "Some dehydration: Treatment Plan B",
   "D": "Some dehydration: Treatment Plan C"
  },
  "key": "C",
  "rationale": "Two or more of restlessness/irritability, sunken eyes, drinking eagerly and slow skin pinch indicate some dehydration, treated with Plan B (ORS under observation, zinc, continued feeding). Plan C is IV rehydration for severe dehydration.",
  "source_title": "WHO diarrhoea treatment guidelines (Plans A/B/C)",
  "source_url": "https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf",
  "arabic": "عدة علامات جفاف متوسط (هيجان، عيون غائرة، عطش، عودة بطيئة للجلد): الخطة B."
 },
 {
  "id": "SNLE-B2-016",
  "section": "Maternal-Child Nursing",
  "stem": "A child with severe dehydration needs IV fluids, but the nearest facility with IV capability is more than 30 minutes away. Which action is consistent with WHO diarrhoea guidance?",
  "options": {
   "A": "Wait at home and give sips of water only until transfer",
   "B": "Use a nasogastric tube to give rehydration fluid",
   "C": "Give an antidiarrhoeal drug and reassess in the morning",
   "D": "Give zinc alone and reassess at home in 24 hours"
  },
  "key": "B",
  "rationale": "Children with severe dehydration should be treated by IV drip and admitted. If a facility with an IV is not within 30 minutes, the use of a nasogastric tube is recommended.",
  "source_title": "WHO Diarrhoea Treatment Guidelines (ORS and zinc)",
  "source_url": "https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf",
  "arabic": "إذا لم يتوفر وريد خلال 30 دقيقة يُستخدم أنبوب أنفي معدي لإعطاء السوائل."
 },
 {
  "id": "SNLE-B17M-002",
  "section": "Management & Leadership",
  "stem": "A nurse realises that a wrong dose of a medication was given. Which action is correct?",
  "options": {
   "A": "File an incident report and participate in root cause analysis",
   "B": "Quietly correct the dose and say nothing to anyone about it",
   "C": "Ask a colleague to remove the error from the client's chart",
   "D": "Wait for the client or family to report any harm before acting"
  },
  "key": "A",
  "rationale": "After an error, the nurse files an incident report and takes part in root cause analysis to prevent recurrence. Supporting accurate reporting is part of a safety culture.",
  "source_title": "Open RN Nursing Pharmacology, ch. 2.5 Preventing Medication Errors (CVTC, CC BY 4.0; summarises IOM, ISMP, QSEN; WHO ideas used as facts only)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/2-5-preventing-medication-errors/",
  "arabic": "عند الخطأ: قدّم بلاغ حادث وشارك في تحليل السبب الجذري."
 },
 {
  "id": "SNLE-B18-007",
  "section": "Management & Leadership",
  "stem": "Two clients ring the call light at the same time. Client 1 is an older man who needs help to the bathroom after a diuretic. Client 2 is a woman with chest pain and breathlessness after cardioversion. Which should the nurse see first?",
  "options": {
   "A": "Client 1, because the bladder need is urgent",
   "B": "Neither, until the shift report is done",
   "C": "Client 2, and ask a team member to help Client 1",
   "D": "Client 1, then Client 2 after one hour"
  },
  "key": "C",
  "rationale": "Chest pain with breathlessness is a critical need affecting breathing and circulation. The nurse assesses Client 2 and calls for help for Client 1.",
  "source_title": "Open RN Nursing Management and Professional Concepts 2e, ch. 2.3 Tools for Prioritizing (WisTech Open, CC BY 4.0)",
  "source_url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
  "arabic": "ألم الصدر مع ضيق النفس حاجة حرجة تُعالج أولاً."
 },
 {
  "id": "SNLE-B18-010",
  "section": "Management & Leadership",
  "stem": "Two clients report pain. One has acute appendicitis. The other has chronic osteoarthritis pain. Which should be assessed first when no other information is available?",
  "options": {
   "A": "The client with chronic osteoarthritis pain",
   "B": "Both clients wait until the end of rounds",
   "C": "Whichever client rang first",
   "D": "The client with acute appendicitis"
  },
  "key": "D",
  "rationale": "Acute conditions have a sudden severe onset and can indicate a change in condition, so they usually receive priority over chronic conditions.",
  "source_title": "Open RN Nursing Management and Professional Concepts 2e, ch. 2.3 Tools for Prioritizing (WisTech Open, CC BY 4.0)",
  "source_url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
  "arabic": "الحالة الحادة أولى من المزمنة."
 },
 {
  "id": "SNLE-B10-009",
  "section": "Adult Nursing",
  "stem": "Which teaching is appropriate for a client who is taking an anticoagulant at home?",
  "options": {
   "A": "Use an electric razor and a soft toothbrush, and avoid aspirin and NSAIDs",
   "B": "Use a straight razor for a closer shave and a firm toothbrush to keep the gums healthy",
   "C": "Take ibuprofen for muscle pain, as it does not affect bleeding",
   "D": "Delay telling the dentist about the medication until after the procedure is complete"
  },
  "key": "A",
  "rationale": "Bleeding precautions include soft toothbrush, electric razor, avoiding aspirin or NSAIDs and avoiding IM injections, and telling health care staff and dentists about the medication.",
  "source_title": "Open RN Nursing Pharmacology, ch. 6.12 Blood Coagulation Modifiers (CVTC, CC BY 4.0; derived from DailyMed)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/6-12-blood-coagulation-modifiers/",
  "arabic": "احتياطات النزف: فرشاة ناعمة وماكينة حلاقة كهربائية وتجنب الأسبرين."
 },
 {
  "id": "SNLE-B10-013",
  "section": "Adult Nursing",
  "stem": "A client takes aspirin 81 mg daily and is scheduled for elective surgery. What is the nursing consideration?",
  "options": {
   "A": "Aspirin effects last 7 to 10 days, so it may be withheld for several days before surgery",
   "B": "Aspirin wears off within 2 hours, so it may be taken on the day of surgery",
   "C": "Aspirin can be reversed rapidly with vitamin K, so it may be continued until the time of surgery",
   "D": "Aspirin at this low dose has no effect on platelets, so it does not need to be reported to the surgeon"
  },
  "key": "A",
  "rationale": "Antiplatelet effects last the life of the platelet (7-10 days), so aspirin is withheld several days before surgery to prevent excessive bleeding.",
  "source_title": "Open RN Nursing Pharmacology, ch. 6.12 Blood Coagulation Modifiers (CVTC, CC BY 4.0; derived from DailyMed)",
  "source_url": "https://wtcs.pressbooks.pub/pharmacology/chapter/6-12-blood-coagulation-modifiers/",
  "arabic": "تأثير الأسبرين يدوم 7–10 أيام لذا يُوقف قبل الجراحة."
 },
 {
  "id": "SNLE-B2-018",
  "section": "Maternal-Child Nursing",
  "stem": "A child has diarrhoea with visible blood in the stools. Which management is consistent with WHO guidance?",
  "options": {
   "A": "Give only an antidiarrhoeal medicine to slow the stools",
   "B": "Withhold ORS until the bleeding in the stools stops",
   "C": "Wait for the stool culture result before giving any treatment",
   "D": "Treat dehydration and give an antibiotic effective against Shigella"
  },
  "key": "D",
  "rationale": "A child with blood in the stools is treated for dehydration and Shigella infection. Antibiotics effective against Shigella are prescribed because culture results take at least 2 days, and zinc is still given.",
  "source_title": "WHO Diarrhoea Treatment Guidelines (ORS and zinc)",
  "source_url": "https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf",
  "arabic": "الإسهال الدموي: معالجة الجفاف وإعطاء مضاد حيوي فعّال ضد الشيغيلا."
 }
];

export const sampleById = (id: string) => SAMPLE_QUESTIONS.find((q) => q.id === id)!;
