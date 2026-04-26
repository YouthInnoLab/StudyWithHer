import { ArrowRight, Book, Calculator, TestTube, Code, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const subjects = [
    {
      name: "Algebra Basics",
      category: "Math",
      progress: 75,
      icon: Calculator,
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "Python for Beginners",
      category: "Coding",
      progress: 30,
      icon: Code,
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Cellular Biology",
      category: "Science",
      progress: 0,
      icon: TestTube,
      color: "from-emerald-400 to-teal-500",
    },
  ];

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto space-y-12">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-sm font-medium">
          <Star className="w-4 h-4" /> Welcome back, Sarah!
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Ready to conquer <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400">
            STEM today?
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Your personal AI study companion is ready to help you explore new topics, practice concepts, and ace your next project.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/chat" className="col-span-1 md:col-span-2 lg:col-span-3">
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-fuchsia-600 to-purple-800 p-8 md:p-10 transition-all hover:scale-[1.01] hover:shadow-2xl hover:shadow-fuchsia-500/20 border border-white/10">
            <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
              <Book className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10 max-w-xl space-y-6">
              <h2 className="text-3xl font-bold text-white">Need help with homework?</h2>
              <p className="text-fuchsia-100 text-lg">
                Ask your AI study buddy anything. From balancing chemical equations to debugging your first app.
              </p>
              <div className="inline-flex items-center gap-2 bg-white text-fuchsia-900 px-6 py-3 rounded-full font-bold transition-transform hover:-translate-y-1">
                Start Chatting <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">Your Study Path</h3>
          <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">View all</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <div
                key={subject.name}
                className="glass-panel rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 bg-slate-800 rounded-full text-slate-300 border border-slate-700">
                    {subject.category}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{subject.name}</h4>
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-white font-medium">{subject.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${subject.color}`}
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
