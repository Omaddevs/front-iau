// Content for /student-life/student-handbook (en / uz / ru).
// Source: IAU Student Handbook PDF (public/pdfs/student-handbook.pdf); page
// structure follows the RAU handbook page (intro, key callouts, policies by
// category). Only office addresses are listed — no personal phone numbers.

export const HANDBOOK_PDF = "/pdfs/student-handbook.pdf";
export const RAU_HANDBOOK_URL =
  "https://www.rau.ac.uk/student-life/new-students-guide/student-handbook-and-policies/handbook";

const en = {
  kicker: "IAU Student Handbook",
  introTitle: "Are you ready to explore all that university life has to offer?",
  intro:
    "The handbook is your guide to life at IAU — where to find help and support, the sport and social opportunities, accommodation and campus facilities, and the key regulations that apply to every student. Keep it close and come back to it throughout your studies.",
  ctaRead: "Read the handbook",
  ctaDownload: "Download PDF",
  stats: [
    { value: "6", label: "policy areas" },
    { value: "30+", label: "topics covered" },
    { value: "2", label: "semesters a year" },
    { value: "24/7", label: "emergency help" },
  ],
  callouts: [
    {
      icon: "conduct",
      title: "Student code of conduct",
      text: "The behaviours, attitudes and expectations that keep our learning community safe, respectful and successful.",
      cta: "Read the code of conduct",
      target: "conduct",
    },
    {
      icon: "regulations",
      title: "Academic regulations and quality",
      text: "Attendance, assessment, appeals and complaints — the rules that keep your degree recognised and fair.",
      cta: "View regulations",
      target: "attendance",
    },
    {
      icon: "partner",
      title: "Partner university policies",
      text: "IAU programmes are delivered in partnership with the Royal Agricultural University (UK). See RAU's handbook and policies.",
      cta: "Visit the RAU handbook",
      href: RAU_HANDBOOK_URL,
    },
  ],
  policiesKicker: "Policies and procedures",
  policiesTitle: "Everything you need, in one place",
  policiesSub: "Choose a category, then open a topic to read the details.",
  categories: [
    {
      id: "academic",
      icon: "academic",
      label: "Academic",
      items: [
        {
          id: "tutor",
          title: "Academic Support Tutor",
          text: "Every student is allocated an Academic Support Tutor (AST) for their whole time at IAU. Your tutor helps you progress, become an independent learner and develop as a person.",
          points: [
            "Stay with the same tutor for consistent, long-term support.",
            "Group and individual tutorials at key points of the year are compulsory.",
            "Your tutor is also available on request whenever you need extra support.",
          ],
        },
        {
          id: "teaching",
          title: "Teaching year and semesters",
          text: "Like our partner, the Royal Agricultural University, IAU teaches in two semesters. Most modules are taught and assessed within a semester, with an examination period at the end of each one.",
          points: [
            "Orientation and registration for first-year students at the start of September.",
            "Reading weeks in each semester for independent study.",
            "Results, appeals windows, referral and re-sit periods are published in the academic calendar.",
          ],
          link: { label: "Academic calendar", to: "/student-life/academic-calendar" },
        },
        {
          id: "attendance",
          title: "Attendance policy",
          text: "Students are partners in their learning: plan your time so you can attend teaching, take full part in course activities and sit every assessment as scheduled.",
          points: [
            "Engagement with all timetabled activities is expected; some sessions are compulsory because they form part of the assessment.",
            "Check your programme specification for its attendance requirements, study visits and dates.",
            "Be available for any re-sit examination that may be required.",
            "Changes in attendance can trigger early support from Student Services.",
            "Part-time work is fine, but work commitments are not normally accepted as a reason for missing academic commitments.",
          ],
        },
        {
          id: "appeals",
          title: "Academic appeals",
          text: "If you have concerns about a decision of the examination board, you may submit an academic appeal. An appeal is considered only if it meets all three criteria:",
          points: [
            "It is received within 10 working days of the notification of results.",
            "It includes relevant, timely evidence covering the assessment you are appealing against.",
            "It meets at least one of the published grounds for appeal.",
          ],
          note: "Independent advice is available from Student Support Services or the Students' Union.",
          contact: { email: "student.appeals@iau.uz" },
        },
        {
          id: "complaints",
          title: "Complaints",
          text: "If you are dissatisfied with a University service, raise it as early as possible. The University will resolve the matter quickly, investigate thoroughly and fairly, and keep the process unbiased.",
          points: [
            "Complaint details stay confidential to the parties concerned.",
            "Everyone involved may see the evidence and be heard; anonymous complaints are not considered.",
            "No student is disadvantaged for making a genuine complaint.",
          ],
        },
        {
          id: "details",
          title: "Changes to personal details",
          text: "Update your mobile number, term-time or home address in the IAU and RAU Student Portal. If something goes wrong, contact the Registrar's Office.",
          contact: { email: "registrars@iau.uz" },
        },
      ],
    },
    {
      id: "welfare",
      icon: "welfare",
      label: "Welfare",
      items: [
        {
          id: "conduct",
          title: "Conduct and discipline",
          text: "IAU is committed to a high-quality teaching and learning environment. Students are expected to behave at all times with respect for the University, its students, staff and the wider community.",
          points: [
            "Read and know the IAU Academic Misconduct Procedure.",
            "Follow the Student Charter, the Student Code of Conduct and the Non-Academic Disciplinary Policy.",
            "Plagiarism and other academic misconduct are treated seriously.",
          ],
        },
        {
          id: "counselling",
          title: "Counselling and mental health",
          text: "A confidential space to talk about personal issues with a professionally trained listener, understand them more clearly and find new ways to cope. Sessions run by phone or video call.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "disability",
          title: "Disability and inclusive learning",
          text: "Support covers dyslexia and other specific learning difficulties, ADHD, mental-health conditions such as depression or anxiety, autism, hearing or visual impairment and long-term health conditions — anything that may affect your studies and life at the University.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "smoking",
          title: "Smoke-free campus",
          text: "Smoking and vaping are prohibited in all IAU buildings, including student accommodation. Use designated smoking areas only and never smoke within 10 metres of a building.",
        },
      ],
    },
    {
      id: "community",
      icon: "community",
      label: "Student life",
      items: [
        {
          id: "affairs",
          title: "Student Affairs and Support Services",
          text: "Run by the Student Social and Civic Life department, the office looks after the non-academic side of student life and your personal development.",
          points: [
            "Grants and scholarships",
            "Student organisations, publications and leadership programmes",
            "Campus life, events and student activities",
            "Student welfare and discipline",
            "Recommendation letters for graduating and transferring students",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "union",
          title: "Students' Union",
          text: "The Students' Union is the representative, self-governing body of IAU students. It supports students in academic and social life, represents their rights to the administration and organises non-academic activities.",
          points: [
            "Every academic year starts with a student election and a week of campaigning.",
            "Approves notices and posters and helps enforce handbook regulations.",
            "Works with other agencies on student welfare and development programmes.",
          ],
        },
        {
          id: "representation",
          title: "Student representation",
          text: "Student representatives sit on the Governing Council, the Academic Board and the Academic Quality and Standards Committee, so students take part in decisions at the highest level.",
          points: [
            "The SU President is a full member of the Governing Council.",
            "Each programme elects course representatives for every year group.",
            "Programme Committees meet at least twice a year to discuss your programme with staff.",
          ],
        },
        {
          id: "careers",
          title: "Careers and employability",
          text: "Advice on internships, jobs, gap-year and vacation work, further study and every other part of career planning — during your studies and for up to three years after graduation.",
          points: [
            "Confidential 30-minute one-to-one career guidance",
            "CV, cover letter and application form reviews, weekly CV clinics",
            "Interview, assessment centre and presentation preparation",
            "Job vacancies portal and annual careers fairs",
          ],
          contact: { email: "careers@iau.uz" },
        },
        {
          id: "sports",
          title: "Sports, events and notices",
          text: "Clubs, tournaments, concerts and celebrations run all year. Ask Student Services about booking sports pitches. Put posters only on designated noticeboards and take them down after the event.",
        },
      ],
    },
    {
      id: "campus",
      icon: "campus",
      label: "Campus and accommodation",
      items: [
        {
          id: "accommodation",
          title: "Student accommodation",
          text: "The accommodation team helps make your stay trouble-free. Complete a room inventory form when you move in and email it to the accommodation office.",
          points: [
            "Lock your room every time you go out and keep keys and access cards safe.",
            "Don't hold entrance doors open for people you don't know.",
            "Ask contractors or staff for ID before letting them into your room.",
            "Take valuables home during vacations.",
            "Free laundry machines on every floor of the dormitory.",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "faults",
          title: "Reporting a fault",
          text: "Report a fault in your room or anywhere on campus by email during office hours. Urgent faults out of hours go to Student Services or the Assistant Registrar.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "fire",
          title: "Fire safety",
          text: "Fire procedures give early warning and keep escape routes safe. Tampering with smoke detectors, call points, fire doors or extinguishers is not tolerated and may lead to repair charges, disciplinary action or eviction.",
        },
        {
          id: "safety",
          title: "Safety and security",
          text: "Our security team works with every department to keep students, staff and visitors safe. Off campus, look out for yourself and your friends:",
          points: [
            "Walk home with a friend, or let friends know where you are.",
            "Keep to busy, well-lit roads and walk facing the traffic.",
            "Carry enough money for a registered taxi and few valuables.",
            "Lock your bike in a secure place.",
          ],
        },
        {
          id: "green",
          title: "Energy, recycling and insurance",
          text: "Turn off lights and heaters when you leave a room and use the mixed recycling points across campus. The University cannot accept responsibility for private property left on campus, so insure your belongings.",
        },
      ],
    },
    {
      id: "it",
      icon: "it",
      label: "IT and services",
      items: [
        {
          id: "itservices",
          title: "IT Service Desk",
          text: "Your first point of contact for computers, software, printing, Wi-Fi and internet access. Room 220, Monday to Friday, 8:30–17:30.",
          contact: { email: "it.services@iau.uz" },
        },
        {
          id: "unicard",
          title: "IAU Uni-card",
          text: "Your contactless student ID card. Always carry it on campus.",
          points: [
            "Access to IAU buildings, rooms and the dormitory",
            "Printing, photocopying and scanning",
            "Registering attendance at lectures and teaching events",
            "Borrowing books from the Library",
          ],
        },
        {
          id: "email",
          title: "University email",
          text: "Your IAU email account is the only official channel between staff and students. Check it at least once a day; you can add it to your laptop, tablet and phone.",
        },
        {
          id: "library",
          title: "Library",
          text: "The main library hall is for quiet study. Browse the shelves and borrow, return and renew books with your student ID. Open Monday to Friday, 9:00–18:00.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
    {
      id: "finance",
      icon: "finance",
      label: "Finance",
      items: [
        {
          id: "financeoffice",
          title: "Finance Office",
          text: "For questions about tuition fees, payments and other finances, contact the Finance Office. Open Monday to Friday, 9:00–17:00.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "scholarships",
          title: "Grants and scholarships",
          text: "Grants and scholarships are handled by the Department of Student Affairs and Services. Ask them about current opportunities and how to apply.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
  ],
  emergencyTitle: "In an emergency",
  emergencySub: "Call these numbers free of charge from any phone, then inform campus security.",
  emergency: [
    { num: "101", label: "Fire" },
    { num: "102", label: "Police" },
    { num: "103", label: "Ambulance" },
    { num: "1050", label: "Life-threatening emergency" },
  ],
  contactsTitle: "Useful contacts",
  contacts: [
    { label: "Student Services", email: "services@iau.uz" },
    { label: "Registrar's Office", email: "registrars@iau.uz" },
    { label: "Academic appeals", email: "student.appeals@iau.uz" },
    { label: "Careers service", email: "careers@iau.uz" },
    { label: "IT Service Desk", email: "it.services@iau.uz" },
  ],
  pdfTitle: "Full Student Handbook",
  pdfText: "Read the complete handbook online or download it to keep on your device.",
  pdfShow: "Open the handbook",
  pdfHide: "Hide the handbook",
  readMore: "Learn more",
  emailLabel: "Email",
};

const uz = {
  kicker: "IAU talaba qoʻllanmasi",
  introTitle: "Universitet hayoti taqdim etadigan barcha imkoniyatlarni kashf etishga tayyormisiz?",
  intro:
    "Qoʻllanma — IAUdagi hayotingiz uchun yoʻl-yoʻriq: qayerdan yordam olish, sport va ijtimoiy imkoniyatlar, yotoqxona va kampus sharoitlari hamda har bir talabaga taalluqli asosiy qoidalar. Uni doim yoningizda tuting va oʻqish davomida unga qayta murojaat qiling.",
  ctaRead: "Qoʻllanmani oʻqish",
  ctaDownload: "PDF yuklab olish",
  stats: [
    { value: "6", label: "yoʻnalish" },
    { value: "30+", label: "mavzu" },
    { value: "2", label: "semestr" },
    { value: "24/7", label: "favqulodda yordam" },
  ],
  callouts: [
    {
      icon: "conduct",
      title: "Talabalar odob-axloq kodeksi",
      text: "Xavfsiz, hurmatga asoslangan va muvaffaqiyatli taʼlim muhitini saqlaydigan xulq-atvor va talablar.",
      cta: "Kodeksni oʻqish",
      target: "conduct",
    },
    {
      icon: "regulations",
      title: "Akademik qoidalar va sifat",
      text: "Davomat, baholash, apellyatsiya va shikoyatlar — diplomingiz eʼtirofli va adolatli boʻlishini taʼminlaydigan qoidalar.",
      cta: "Qoidalarni koʻrish",
      target: "attendance",
    },
    {
      icon: "partner",
      title: "Hamkor universitet siyosatlari",
      text: "IAU dasturlari Qirollik qishloq xoʻjaligi universiteti (RAU, Buyuk Britaniya) bilan hamkorlikda oʻqitiladi. RAU qoʻllanmasi va siyosatlari bilan tanishing.",
      cta: "RAU qoʻllanmasiga oʻtish",
      href: RAU_HANDBOOK_URL,
    },
  ],
  policiesKicker: "Siyosat va tartiblar",
  policiesTitle: "Kerakli hamma narsa bir joyda",
  policiesSub: "Boʻlimni tanlang va batafsil oʻqish uchun mavzuni oching.",
  categories: [
    {
      id: "academic",
      icon: "academic",
      label: "Akademik",
      items: [
        {
          id: "tutor",
          title: "Akademik qoʻllab-quvvatlash tyutori",
          text: "Har bir talabaga IAUdagi butun oʻqish davri uchun akademik tyutor (AST) biriktiriladi. Tyutor oʻqishda oldinga siljishingizga, mustaqil oʻrganishga va shaxs sifatida rivojlanishingizga yordam beradi.",
          points: [
            "Barqaror yordam uchun bitta tyutor bilan ishlang.",
            "Yilning muhim bosqichlaridagi guruh va individual mashgʻulotlar majburiy.",
            "Qoʻshimcha yordam kerak boʻlsa, tyutorga istalgan vaqtda murojaat qilishingiz mumkin.",
          ],
        },
        {
          id: "teaching",
          title: "Oʻquv yili va semestrlar",
          text: "Hamkorimiz — Qirollik qishloq xoʻjaligi universiteti kabi IAUda ham oʻqish ikki semestrda olib boriladi. Aksariyat modullar semestr ichida oʻqitilib baholanadi, har semestr oxirida imtihon davri boʻladi.",
          points: [
            "Sentabr boshida birinchi kurs talabalari uchun orientatsiya va roʻyxatdan oʻtish.",
            "Har semestrda mustaqil oʻqish uchun «reading week».",
            "Natijalar, apellyatsiya muddatlari va qayta topshirish davrlari akademik kalendarda eʼlon qilinadi.",
          ],
          link: { label: "Akademik kalendar", to: "/student-life/academic-calendar" },
        },
        {
          id: "attendance",
          title: "Davomat siyosati",
          text: "Talabalar oʻz taʼlimining hamkorlaridir: darslarga qatnashish, kurs faoliyatida toʻliq ishtirok etish va barcha imtihonlarni belgilangan vaqtda topshirish uchun vaqtingizni rejalashtiring.",
          points: [
            "Jadvaldagi barcha mashgʻulotlarda ishtirok kutiladi; baʼzilari baholashning bir qismi boʻlgani uchun majburiy.",
            "Dasturingiz spetsifikatsiyasidagi davomat talablari, oʻquv safarlari va sanalarni tekshiring.",
            "Zarur boʻlsa, qayta topshirish imtihoniga tayyor boʻling.",
            "Davomatdagi oʻzgarishlar Talabalar xizmatining erta yordamiga sabab boʻlishi mumkin.",
            "Yarim stavkada ishlash mumkin, lekin ish odatda darslarni qoldirish uchun asos hisoblanmaydi.",
          ],
        },
        {
          id: "appeals",
          title: "Akademik apellyatsiya",
          text: "Imtihon kengashi qaroridan norozi boʻlsangiz, apellyatsiya berishingiz mumkin. Apellyatsiya faqat uchta shartga ham javob bersa koʻrib chiqiladi:",
          points: [
            "Natijalar eʼlon qilinganidan keyin 10 ish kuni ichida topshirilgan boʻlsa.",
            "Tegishli baholash davrini qamrab olgan dalillar ilova qilingan boʻlsa.",
            "Eʼlon qilingan apellyatsiya asoslaridan kamida bittasiga mos kelsa.",
          ],
          note: "Mustaqil maslahatni Talabalarni qoʻllab-quvvatlash xizmati yoki Talabalar ittifoqidan olishingiz mumkin.",
          contact: { email: "student.appeals@iau.uz" },
        },
        {
          id: "complaints",
          title: "Shikoyatlar",
          text: "Universitet xizmatidan norozi boʻlsangiz, imkon qadar erta murojaat qiling. Universitet masalani tez hal qiladi, puxta va adolatli tekshiradi hamda xolislikni taʼminlaydi.",
          points: [
            "Shikoyat tafsilotlari faqat tegishli tomonlar oʻrtasida maxfiy saqlanadi.",
            "Barcha ishtirokchilar dalillarni koʻrishi va fikr bildirishi mumkin; anonim shikoyatlar koʻrilmaydi.",
            "Haqiqiy shikoyat qilgan talaba hech qanday zarar koʻrmaydi.",
          ],
        },
        {
          id: "details",
          title: "Shaxsiy maʼlumotlarni oʻzgartirish",
          text: "Telefon raqamingiz va manzilingizni IAU va RAU talabalar portalida yangilang. Muammo boʻlsa, Registrator boʻlimiga murojaat qiling.",
          contact: { email: "registrars@iau.uz" },
        },
      ],
    },
    {
      id: "welfare",
      icon: "welfare",
      label: "Farovonlik",
      items: [
        {
          id: "conduct",
          title: "Odob-axloq va intizom",
          text: "IAU yuqori sifatli taʼlim muhitini taʼminlashga intiladi. Talabalardan har doim universitet, talabalar, xodimlar va keng jamoatchilikka hurmat bilan munosabatda boʻlish kutiladi.",
          points: [
            "IAU akademik qoidabuzarlik tartibi bilan tanishing.",
            "Talabalar xartiyasi, Odob-axloq kodeksi va Noakademik intizom siyosatiga amal qiling.",
            "Plagiat va boshqa akademik qoidabuzarliklarga jiddiy munosabatda boʻlinadi.",
          ],
        },
        {
          id: "counselling",
          title: "Psixologik yordam",
          text: "Shaxsiy muammolar haqida malakali mutaxassis bilan maxfiy suhbatlashish, ularni yaxshiroq tushunish va yengish yoʻllarini topish imkoniyati. Suhbatlar telefon yoki video qoʻngʻiroq orqali oʻtkaziladi.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "disability",
          title: "Nogironlik va inklyuziv taʼlim",
          text: "Yordam disleksiya va boshqa oʻrganish qiyinchiliklari, DEHB, depressiya yoki xavotir kabi ruhiy holatlar, autizm, eshitish yoki koʻrish buzilishlari va surunkali kasalliklarni qamrab oladi — oʻqishingizga taʼsir qilishi mumkin boʻlgan har qanday holatni.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "smoking",
          title: "Tamakisiz kampus",
          text: "Barcha IAU binolarida, jumladan yotoqxonada chekish va vape ishlatish taqiqlanadi. Faqat belgilangan joylarda cheking va binodan 10 metrdan yaqin masofada chekmang.",
        },
      ],
    },
    {
      id: "community",
      icon: "community",
      label: "Talabalik hayoti",
      items: [
        {
          id: "affairs",
          title: "Talabalar ishlari va qoʻllab-quvvatlash xizmati",
          text: "«Talabalar ijtimoiy va fuqarolik hayoti» boʻlimi tomonidan yuritiladi va talabalik hayotining noakademik tomoni hamda shaxsiy rivojlanishingiz bilan shugʻullanadi.",
          points: [
            "Grantlar va stipendiyalar",
            "Talabalar tashkilotlari, nashrlar va yetakchilik dasturlari",
            "Kampus hayoti, tadbirlar va talabalar faoliyati",
            "Talabalar farovonligi va intizomi",
            "Bitiruvchi va oʻqishini koʻchirayotgan talabalar uchun tavsiyanomalar",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "union",
          title: "Talabalar ittifoqi",
          text: "Talabalar ittifoqi — IAU talabalarining vakillik va oʻzini oʻzi boshqarish organi. U talabalarni akademik va ijtimoiy hayotda qoʻllab-quvvatlaydi, ularning huquqlarini maʼmuriyat oldida himoya qiladi va noakademik tadbirlarni tashkil etadi.",
          points: [
            "Har bir oʻquv yili talabalar saylovi va bir haftalik saylovoldi tashviqoti bilan boshlanadi.",
            "Eʼlon va plakatlarni tasdiqlaydi, qoʻllanma qoidalariga rioya qilinishini nazorat qiladi.",
            "Talabalar farovonligi boʻyicha boshqa tashkilotlar bilan hamkorlik qiladi.",
          ],
        },
        {
          id: "representation",
          title: "Talabalar vakilligi",
          text: "Talabalar vakillari Boshqaruv kengashi, Akademik kengash va Akademik sifat va standartlar qoʻmitasida ishtirok etadi — talabalar eng yuqori darajadagi qarorlarda qatnashadi.",
          points: [
            "Talabalar ittifoqi raisi Boshqaruv kengashining toʻliq aʼzosi.",
            "Har bir dastur har bir kurs uchun vakillarni saylaydi.",
            "Dastur qoʻmitalari yiliga kamida ikki marta yigʻiladi.",
          ],
        },
        {
          id: "careers",
          title: "Karyera va bandlik",
          text: "Amaliyot, ish, taʼtildagi ish, keyingi taʼlim va karyerani rejalashtirish boʻyicha maslahatlar — oʻqish davomida va bitirgandan keyin uch yilgacha.",
          points: [
            "30 daqiqalik maxfiy individual karyera maslahati",
            "CV, motivatsion xat va arizalarni tekshirish, haftalik CV klinikalari",
            "Suhbat va taqdimotga tayyorgarlik",
            "Vakansiyalar portali va yillik karyera yarmarkalari",
          ],
          contact: { email: "careers@iau.uz" },
        },
        {
          id: "sports",
          title: "Sport, tadbirlar va eʼlonlar",
          text: "Yil davomida klublar, turnirlar, konsertlar va bayramlar oʻtkaziladi. Sport maydonlarini band qilish uchun Talabalar xizmatiga murojaat qiling. Eʼlonlarni faqat maxsus doskalarga osing va tadbirdan keyin olib tashlang.",
        },
      ],
    },
    {
      id: "campus",
      icon: "campus",
      label: "Kampus va yotoqxona",
      items: [
        {
          id: "accommodation",
          title: "Talabalar yotoqxonasi",
          text: "Yotoqxona jamoasi yashashingiz muammosiz boʻlishiga yordam beradi. Koʻchib kelganingizda xona inventarizatsiyasi shaklini toʻldirib, yotoqxona boʻlimiga yuboring.",
          points: [
            "Har safar chiqqaningizda xonani qulflang, kalit va kartalarni ehtiyot qiling.",
            "Tanimagan odamlar uchun kirish eshigini ochiq tutmang.",
            "Xonaga kiritishdan oldin xodim yoki ustadan guvohnoma soʻrang.",
            "Taʼtil vaqtida qimmatbaho buyumlarni uyga olib keting.",
            "Yotoqxonaning har bir qavatida bepul kir yuvish mashinalari bor.",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "faults",
          title: "Nosozlik haqida xabar berish",
          text: "Xonangiz yoki kampusdagi nosozlik haqida ish vaqtida elektron pochta orqali xabar bering. Ish vaqtidan tashqari shoshilinch holatlarda Talabalar xizmati yoki registrator yordamchisiga murojaat qiling.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "fire",
          title: "Yongʻin xavfsizligi",
          text: "Yongʻin xavfsizligi qoidalari erta ogohlantirish va xavfsiz evakuatsiyani taʼminlaydi. Tutun datchiklari, signal tugmalari, yongʻinga qarshi eshiklar yoki oʻt oʻchirgichlarga aralashish taqiqlanadi va jarima, intizomiy choralar yoki yotoqxonadan chiqarishga olib kelishi mumkin.",
        },
        {
          id: "safety",
          title: "Xavfsizlik",
          text: "Xavfsizlik xizmati talabalar, xodimlar va mehmonlar xavfsizligi uchun barcha boʻlimlar bilan birga ishlaydi. Kampusdan tashqarida oʻzingiz va doʻstlaringizga ehtiyot boʻling:",
          points: [
            "Uyga doʻstingiz bilan qayting yoki qayerdaligingizni doʻstlaringizga ayting.",
            "Gavjum va yaxshi yoritilgan koʻchalardan yuring.",
            "Rasmiy taksi uchun yetarli pul va kamroq qimmatbaho narsa olib yuring.",
            "Velosipedingizni xavfsiz joyda qulflang.",
          ],
        },
        {
          id: "green",
          title: "Energiya, qayta ishlash va sugʻurta",
          text: "Xonadan chiqqanda chiroq va isitgichlarni oʻchiring, kampusdagi chiqindilarni saralash joylaridan foydalaning. Universitet kampusda qoldirilgan shaxsiy buyumlar uchun javobgar emas, shuning uchun ularni sugʻurtalang.",
        },
      ],
    },
    {
      id: "it",
      icon: "it",
      label: "IT va xizmatlar",
      items: [
        {
          id: "itservices",
          title: "IT xizmati",
          text: "Kompyuter, dasturlar, chop etish, Wi-Fi va internet boʻyicha birinchi murojaat joyi. 220-xona, dushanba–juma, 8:30–17:30.",
          contact: { email: "it.services@iau.uz" },
        },
        {
          id: "unicard",
          title: "IAU Uni-card",
          text: "Kontaktsiz talaba guvohnomangiz. Kampusda uni doim yoningizda olib yuring.",
          points: [
            "IAU binolari, xonalari va yotoqxonaga kirish",
            "Chop etish, nusxa koʻchirish va skanerlash",
            "Maʼruza va mashgʻulotlarda davomatni qayd etish",
            "Kutubxonadan kitob olish",
          ],
        },
        {
          id: "email",
          title: "Universitet elektron pochtasi",
          text: "IAU pochtangiz xodimlar va talabalar oʻrtasidagi yagona rasmiy aloqa kanali. Uni kuniga kamida bir marta tekshiring; noutbuk, planshet va telefoningizga ulashingiz mumkin.",
        },
        {
          id: "library",
          title: "Kutubxona",
          text: "Asosiy zal tinch oʻqish uchun. Talaba guvohnomasi bilan kitob olishingiz, qaytarishingiz va muddatini uzaytirishingiz mumkin. Dushanba–juma, 9:00–18:00.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
    {
      id: "finance",
      icon: "finance",
      label: "Moliya",
      items: [
        {
          id: "financeoffice",
          title: "Moliya boʻlimi",
          text: "Kontrakt toʻlovlari va boshqa moliyaviy savollar boʻyicha Moliya boʻlimiga murojaat qiling. Dushanba–juma, 9:00–17:00.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "scholarships",
          title: "Grantlar va stipendiyalar",
          text: "Grant va stipendiyalar Talabalar ishlari boʻlimi tomonidan yuritiladi. Joriy imkoniyatlar va ariza topshirish haqida soʻrang.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
  ],
  emergencyTitle: "Favqulodda holatda",
  emergencySub: "Bu raqamlarga istalgan telefondan bepul qoʻngʻiroq qiling, soʻng kampus xavfsizlik xizmatini xabardor qiling.",
  emergency: [
    { num: "101", label: "Yongʻin" },
    { num: "102", label: "Militsiya" },
    { num: "103", label: "Tez yordam" },
    { num: "1050", label: "Hayotga xavf tugʻilganda" },
  ],
  contactsTitle: "Foydali aloqalar",
  contacts: [
    { label: "Talabalar xizmati", email: "services@iau.uz" },
    { label: "Registrator boʻlimi", email: "registrars@iau.uz" },
    { label: "Akademik apellyatsiya", email: "student.appeals@iau.uz" },
    { label: "Karyera xizmati", email: "careers@iau.uz" },
    { label: "IT xizmati", email: "it.services@iau.uz" },
  ],
  pdfTitle: "Toʻliq talaba qoʻllanmasi",
  pdfText: "Qoʻllanmani toʻliq onlayn oʻqing yoki qurilmangizga yuklab oling.",
  pdfShow: "Qoʻllanmani ochish",
  pdfHide: "Qoʻllanmani yopish",
  readMore: "Batafsil",
  emailLabel: "Email",
};

const ru = {
  kicker: "Справочник студента IAU",
  introTitle: "Готовы открыть для себя всё, что может предложить университетская жизнь?",
  intro:
    "Справочник — ваш путеводитель по жизни в IAU: где получить помощь и поддержку, спортивные и социальные возможности, общежитие и инфраструктура кампуса, а также основные правила для каждого студента. Держите его под рукой и возвращайтесь к нему на протяжении всей учёбы.",
  ctaRead: "Читать справочник",
  ctaDownload: "Скачать PDF",
  stats: [
    { value: "6", label: "разделов" },
    { value: "30+", label: "тем" },
    { value: "2", label: "семестра в году" },
    { value: "24/7", label: "экстренная помощь" },
  ],
  callouts: [
    {
      icon: "conduct",
      title: "Кодекс поведения студента",
      text: "Нормы поведения и ожидания, которые делают наше учебное сообщество безопасным, уважительным и успешным.",
      cta: "Читать кодекс",
      target: "conduct",
    },
    {
      icon: "regulations",
      title: "Академические правила и качество",
      text: "Посещаемость, оценивание, апелляции и жалобы — правила, благодаря которым ваш диплом признаётся и остаётся справедливым.",
      cta: "Смотреть правила",
      target: "attendance",
    },
    {
      icon: "partner",
      title: "Политики университета-партнёра",
      text: "Программы IAU реализуются в партнёрстве с Королевским сельскохозяйственным университетом (RAU, Великобритания). Ознакомьтесь со справочником и политиками RAU.",
      cta: "Перейти к справочнику RAU",
      href: RAU_HANDBOOK_URL,
    },
  ],
  policiesKicker: "Политики и процедуры",
  policiesTitle: "Всё необходимое в одном месте",
  policiesSub: "Выберите раздел и откройте тему, чтобы прочитать подробности.",
  categories: [
    {
      id: "academic",
      icon: "academic",
      label: "Учёба",
      items: [
        {
          id: "tutor",
          title: "Академический тьютор",
          text: "За каждым студентом на весь период обучения в IAU закрепляется академический тьютор (AST). Тьютор помогает продвигаться в учёбе, учиться самостоятельно и развиваться как личность.",
          points: [
            "Работайте с одним тьютором для последовательной поддержки.",
            "Групповые и индивидуальные встречи в ключевые моменты года обязательны.",
            "При необходимости тьютор доступен и по запросу.",
          ],
        },
        {
          id: "teaching",
          title: "Учебный год и семестры",
          text: "Как и наш партнёр — Королевский сельскохозяйственный университет, IAU ведёт обучение в два семестра. Большинство модулей преподаются и оцениваются в течение семестра, в конце каждого — экзаменационная сессия.",
          points: [
            "Ориентация и регистрация первокурсников в начале сентября.",
            "В каждом семестре есть неделя самостоятельной работы (reading week).",
            "Результаты, сроки апелляций, пересдачи публикуются в академическом календаре.",
          ],
          link: { label: "Академический календарь", to: "/student-life/academic-calendar" },
        },
        {
          id: "attendance",
          title: "Политика посещаемости",
          text: "Студенты — партнёры университета в обучении: планируйте время так, чтобы посещать занятия, полноценно участвовать в курсе и сдавать все задания в срок.",
          points: [
            "Ожидается участие во всех занятиях по расписанию; некоторые обязательны, так как входят в оценивание.",
            "Уточните требования к посещаемости, учебные поездки и даты в спецификации программы.",
            "Будьте готовы к пересдаче, если она потребуется.",
            "Изменения в посещаемости могут стать поводом для ранней поддержки со стороны студенческой службы.",
            "Подработка допустима, но работа обычно не считается уважительной причиной пропусков.",
          ],
        },
        {
          id: "appeals",
          title: "Академическая апелляция",
          text: "Если вы не согласны с решением экзаменационной комиссии, вы можете подать апелляцию. Она рассматривается, только если соответствует всем трём условиям:",
          points: [
            "Подана в течение 10 рабочих дней после объявления результатов.",
            "Содержит относящиеся к делу доказательства за период оспариваемого оценивания.",
            "Соответствует хотя бы одному из установленных оснований для апелляции.",
          ],
          note: "Независимую консультацию можно получить в службе поддержки студентов или в Студенческом союзе.",
          contact: { email: "student.appeals@iau.uz" },
        },
        {
          id: "complaints",
          title: "Жалобы",
          text: "Если вы недовольны работой какой-либо службы университета, сообщите об этом как можно раньше. Университет быстро решит вопрос, тщательно и справедливо его рассмотрит и обеспечит беспристрастность.",
          points: [
            "Детали жалобы остаются конфиденциальными.",
            "Все участники могут ознакомиться с доказательствами и быть выслушаны; анонимные жалобы не рассматриваются.",
            "Подача добросовестной жалобы не ставит студента в невыгодное положение.",
          ],
        },
        {
          id: "details",
          title: "Изменение личных данных",
          text: "Обновляйте номер телефона и адрес в студенческом портале IAU и RAU. При возникновении проблем обратитесь в офис регистратора.",
          contact: { email: "registrars@iau.uz" },
        },
      ],
    },
    {
      id: "welfare",
      icon: "welfare",
      label: "Благополучие",
      items: [
        {
          id: "conduct",
          title: "Поведение и дисциплина",
          text: "IAU обеспечивает качественную среду для обучения. От студентов ожидается уважительное отношение к университету, студентам, сотрудникам и обществу в целом.",
          points: [
            "Ознакомьтесь с процедурой IAU по академическим нарушениям.",
            "Соблюдайте Хартию студента, Кодекс поведения и Политику неакадемической дисциплины.",
            "Плагиат и другие академические нарушения рассматриваются со всей серьёзностью.",
          ],
        },
        {
          id: "counselling",
          title: "Психологическая поддержка",
          text: "Конфиденциальная возможность обсудить личные трудности с профессиональным специалистом, лучше их понять и найти новые способы справиться. Консультации по телефону или видеосвязи.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "disability",
          title: "Инвалидность и инклюзивное обучение",
          text: "Поддержка охватывает дислексию и другие трудности в обучении, СДВГ, депрессию и тревожность, расстройства аутистического спектра, нарушения слуха и зрения, хронические заболевания — всё, что может влиять на учёбу и жизнь в университете.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "smoking",
          title: "Кампус без табака",
          text: "Курение и вейпинг запрещены во всех зданиях IAU, включая общежитие. Курите только в отведённых местах и не ближе 10 метров от зданий.",
        },
      ],
    },
    {
      id: "community",
      icon: "community",
      label: "Студенческая жизнь",
      items: [
        {
          id: "affairs",
          title: "Отдел по делам студентов",
          text: "Работает при отделе «Социальная и гражданская жизнь студентов» и отвечает за неакадемическую сторону студенческой жизни и ваше личностное развитие.",
          points: [
            "Гранты и стипендии",
            "Студенческие организации, издания и программы лидерства",
            "Жизнь кампуса, мероприятия и студенческая активность",
            "Благополучие и дисциплина студентов",
            "Рекомендательные письма выпускникам и переводящимся студентам",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "union",
          title: "Студенческий союз",
          text: "Студенческий союз — представительный орган самоуправления студентов IAU. Он поддерживает студентов в учёбе и общественной жизни, представляет их интересы перед администрацией и организует внеучебные мероприятия.",
          points: [
            "Каждый учебный год начинается со студенческих выборов и недели агитации.",
            "Согласует объявления и плакаты, следит за соблюдением правил справочника.",
            "Сотрудничает с организациями по вопросам благополучия студентов.",
          ],
        },
        {
          id: "representation",
          title: "Студенческое представительство",
          text: "Представители студентов входят в Управляющий совет, Академический совет и Комитет по качеству и стандартам — студенты участвуют в принятии решений на самом высоком уровне.",
          points: [
            "Президент Студенческого союза — полноправный член Управляющего совета.",
            "Каждая программа избирает представителей от каждого курса.",
            "Комитеты программ собираются не реже двух раз в год.",
          ],
        },
        {
          id: "careers",
          title: "Карьера и трудоустройство",
          text: "Консультации по стажировкам, работе, дальнейшему обучению и планированию карьеры — во время учёбы и до трёх лет после выпуска.",
          points: [
            "Конфиденциальная 30-минутная индивидуальная консультация",
            "Проверка резюме, сопроводительных писем и заявок, еженедельные CV-клиники",
            "Подготовка к собеседованиям и презентациям",
            "Портал вакансий и ежегодные ярмарки карьеры",
          ],
          contact: { email: "careers@iau.uz" },
        },
        {
          id: "sports",
          title: "Спорт, мероприятия и объявления",
          text: "Круглый год проходят клубы, турниры, концерты и праздники. Чтобы забронировать спортивную площадку, обратитесь в студенческую службу. Размещайте объявления только на специальных досках и снимайте их после мероприятия.",
        },
      ],
    },
    {
      id: "campus",
      icon: "campus",
      label: "Кампус и общежитие",
      items: [
        {
          id: "accommodation",
          title: "Студенческое общежитие",
          text: "Команда общежития поможет сделать проживание комфортным. При заселении заполните опись комнаты и отправьте её в отдел размещения.",
          points: [
            "Запирайте комнату каждый раз, когда уходите, и берегите ключи и карты доступа.",
            "Не придерживайте входную дверь для незнакомцев.",
            "Просите сотрудников и подрядчиков показать удостоверение, прежде чем впустить их.",
            "На каникулы забирайте ценные вещи домой.",
            "На каждом этаже общежития есть бесплатные стиральные машины.",
          ],
          contact: { email: "services@iau.uz" },
        },
        {
          id: "faults",
          title: "Сообщить о неисправности",
          text: "О неисправности в комнате или на кампусе сообщайте по email в рабочее время. В срочных случаях вне рабочего времени обращайтесь в студенческую службу или к помощнику регистратора.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "fire",
          title: "Пожарная безопасность",
          text: "Правила пожарной безопасности обеспечивают раннее оповещение и безопасную эвакуацию. Вмешательство в работу датчиков дыма, пожарных кнопок, дверей или огнетушителей недопустимо и может повлечь штраф, дисциплинарные меры или выселение.",
        },
        {
          id: "safety",
          title: "Безопасность",
          text: "Служба безопасности работает вместе со всеми подразделениями, чтобы студенты, сотрудники и гости были в безопасности. Вне кампуса берегите себя и друзей:",
          points: [
            "Возвращайтесь домой с другом или сообщайте друзьям, где вы.",
            "Выбирайте оживлённые и хорошо освещённые улицы.",
            "Имейте с собой деньги на официальное такси и минимум ценных вещей.",
            "Пристёгивайте велосипед в надёжном месте.",
          ],
        },
        {
          id: "green",
          title: "Энергия, переработка и страхование",
          text: "Выключайте свет и обогреватели, уходя из комнаты, и пользуйтесь пунктами раздельного сбора отходов на кампусе. Университет не несёт ответственности за оставленное на кампусе личное имущество — застрахуйте свои вещи.",
        },
      ],
    },
    {
      id: "it",
      icon: "it",
      label: "IT и сервисы",
      items: [
        {
          id: "itservices",
          title: "IT-служба",
          text: "Первая точка обращения по компьютерам, программам, печати, Wi-Fi и интернету. Кабинет 220, понедельник–пятница, 8:30–17:30.",
          contact: { email: "it.services@iau.uz" },
        },
        {
          id: "unicard",
          title: "IAU Uni-card",
          text: "Ваш бесконтактный студенческий билет. Всегда носите его с собой на кампусе.",
          points: [
            "Доступ в здания, аудитории и общежитие IAU",
            "Печать, копирование и сканирование",
            "Отметка посещаемости на лекциях и занятиях",
            "Выдача книг в библиотеке",
          ],
        },
        {
          id: "email",
          title: "Университетская почта",
          text: "Почта IAU — единственный официальный канал связи между сотрудниками и студентами. Проверяйте её хотя бы раз в день; её можно подключить к ноутбуку, планшету и телефону.",
        },
        {
          id: "library",
          title: "Библиотека",
          text: "Главный зал предназначен для тихой работы. По студенческому билету можно брать, возвращать и продлевать книги. Понедельник–пятница, 9:00–18:00.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
    {
      id: "finance",
      icon: "finance",
      label: "Финансы",
      items: [
        {
          id: "financeoffice",
          title: "Финансовый отдел",
          text: "По вопросам оплаты обучения и другим финансовым вопросам обращайтесь в финансовый отдел. Понедельник–пятница, 9:00–17:00.",
          contact: { email: "services@iau.uz" },
        },
        {
          id: "scholarships",
          title: "Гранты и стипендии",
          text: "Грантами и стипендиями занимается отдел по делам студентов. Узнайте у них о текущих возможностях и порядке подачи заявки.",
          contact: { email: "services@iau.uz" },
        },
      ],
    },
  ],
  emergencyTitle: "В экстренной ситуации",
  emergencySub: "Звоните бесплатно с любого телефона, затем сообщите службе безопасности кампуса.",
  emergency: [
    { num: "101", label: "Пожарная служба" },
    { num: "102", label: "Полиция" },
    { num: "103", label: "Скорая помощь" },
    { num: "1050", label: "Угроза жизни" },
  ],
  contactsTitle: "Полезные контакты",
  contacts: [
    { label: "Студенческая служба", email: "services@iau.uz" },
    { label: "Офис регистратора", email: "registrars@iau.uz" },
    { label: "Академические апелляции", email: "student.appeals@iau.uz" },
    { label: "Центр карьеры", email: "careers@iau.uz" },
    { label: "IT-служба", email: "it.services@iau.uz" },
  ],
  pdfTitle: "Полный справочник студента",
  pdfText: "Читайте справочник целиком онлайн или скачайте его на своё устройство.",
  pdfShow: "Открыть справочник",
  pdfHide: "Скрыть справочник",
  readMore: "Подробнее",
  emailLabel: "Email",
};

export const HANDBOOK_CONTENT = { en, uz, ru };
