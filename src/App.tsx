import { BookOpen, Trophy, HeartHandshake, GraduationCap } from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    title: 'เรียนดี',
    description: 'มุ่งมั่นจัดการศึกษาที่มีคุณภาพ ส่งเสริมการเรียนรู้ตามศักยภาพของผู้เรียนทุกคน',
  },
  {
    icon: Trophy,
    title: 'กีฬาเด่น',
    description: 'พัฒนาทักษะด้านกีฬาและสุขภาพ สร้างความแข็งแรงทั้งร่างกายและจิตใจ',
  },
  {
    icon: HeartHandshake,
    title: 'เน้นคุณธรรม',
    description: 'ปลูกฝังคุณธรรม จริยธรรม ความมีวินัย และความรับผิดชอบต่อสังคม',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-emerald-50 text-slate-800">
      <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
              Ban Doet School
            </p>
            <h1 className="text-lg font-bold text-slate-900">โรงเรียนบ้านเดิด</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <section className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            ยินดีต้อนรับ
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900 sm:text-5xl">
            เรียนดี กีฬาเด่น เน้นคุณธรรม
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            มุ่งมั่นจัดการศึกษาอย่างมีคุณภาพ พัฒนาผู้เรียนตามศักยภาพ
            เพื่อเติบโตเป็นพลเมืองที่ดีของสังคม
          </p>
        </section>

        <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-slate-600">{description}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200/60 bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} โรงเรียนบ้านเดิด (Ban Doet School)
        </div>
      </footer>
    </div>
  );
}
