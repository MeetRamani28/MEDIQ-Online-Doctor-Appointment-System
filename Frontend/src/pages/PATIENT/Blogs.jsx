import React, { useState } from "react";
import { ArrowRight, Clock, Calendar, BookOpen, X } from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "The Importance of Regular Preventive Health Panels",
    description:
      "Routine blood chemistry and lipid panels identify silent metabolic drift years before symptoms surface. Learn how annual reviews safeguard cardiovascular and renal health.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    category: "Preventive Care",
    date: "May 12, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "How to Book Verified Specialists Online with MEDIQ",
    description:
      "Browse specialists by medical department, view live conflict-free slot calendars, and connect your MediLens AI lab report share link directly to your booking.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    category: "Guide",
    date: "May 10, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Top 5 Questions to Ask During Your Doctor Visit",
    description:
      "Prepare effectively for your consultation by focusing on target lab ranges, follow-up timelines, medication interactions, and lifestyle adjustments.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    category: "Consultation",
    date: "May 08, 2026",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Understanding HbA1c, Fasting Glucose, and Metabolic Risk",
    description:
      "A single fasting glucose reading tells only part of the story. Discover why 90-day HbA1c averages help endocrinologists tailor early metabolic interventions.",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&q=80&w=800",
    category: "Endocrinology",
    date: "May 05, 2026",
    readTime: "5 min read",
  },
  {
    id: 5,
    title: "Recognizing Urgent Lab & Radiology Warning Flags",
    description:
      "Learn which critical findings—from chest imaging abnormalities to marked electrolyte shifts—merit prompt same-day clinical evaluation.",
    image:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=800",
    category: "Urgent Care",
    date: "May 01, 2026",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Choosing the Right Specialist for Lab Abnormalities",
    description:
      "Elevated creatinine, thyroid shifts, or persistent anemia each point toward focused clinical specialties. See how multi-modal triage speeds up care.",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    category: "Insights",
    date: "April 28, 2026",
    readTime: "5 min read",
  },
  {
    id: 7,
    title: "Clinical AI as a Co-Pilot for Diagnostic Preparedness",
    description:
      "How structured biomarker audits and plain-language explanations empower patients without replacing licensed medical judgment.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    category: "Clinical AI",
    date: "April 25, 2026",
    readTime: "8 min read",
  },
  {
    id: 8,
    title: "Mental Health, Sleep Architecture, and Systemic Wellness",
    description:
      "Sleep quality and chronic stress measurably shape cortisol, blood pressure, and inflammatory panels.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    category: "Wellness",
    date: "April 22, 2026",
    readTime: "6 min read",
  },
  {
    id: 9,
    title: "Nutritional Iron, Vitamin B12, and Hemoglobin Recovery",
    description:
      "Practical dietary strategies paired with hematology follow-up to restore optimal energy and blood counts.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
    category: "Nutrition",
    date: "April 18, 2026",
    readTime: "5 min read",
  },
];

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState(null);
  const blogsPerPage = 6;

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="bento-card p-8 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="pill-badge">
              <BookOpen size={12} /> Patient Knowledge Library
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-stone-950 tracking-tight mt-3">
              Clinical{" "}
              <span className="italic text-[#0D5C57]">Insights</span>
            </h1>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-xl">
              Evidence-based guides on preventive blood panels, specialist triage, and consultation readiness.
            </p>
          </div>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 font-mono text-xs font-semibold text-stone-700 self-start md:self-auto">
            {blogs.length} Verified Briefs
          </span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentBlogs.map((blog) => (
            <article
              key={blog.id}
              onClick={() => setActiveArticle(blog)}
              className="bento-card overflow-hidden flex flex-col h-full cursor-pointer group"
            >
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#042F2E]">
                  {blog.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-4 font-mono text-[10px] text-stone-500 font-semibold uppercase mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} className="text-[#0D5C57]" /> {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-[#0D5C57]" /> {blog.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-stone-950 leading-snug mb-2 group-hover:text-[#0D5C57] transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {blog.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#042F2E]">
                    Read Brief <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center gap-2 pt-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => paginate(i + 1)}
              className={`w-10 h-10 rounded-full text-xs font-bold border transition cursor-pointer ${
                currentPage === i + 1
                  ? "bg-[#042F2E] text-white border-[#042F2E]"
                  : "bg-white border-stone-200 text-stone-600 hover:border-stone-400"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bento-card w-full max-w-xl overflow-hidden">
            <div className="relative h-52 bg-stone-100">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 text-stone-800 hover:bg-white cursor-pointer shadow"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 font-mono text-[10px] font-bold uppercase text-[#0D5C57]">
                <span>{activeArticle.category}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-stone-950 leading-tight">
                {activeArticle.title}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                {activeArticle.description}
              </p>
              <p className="text-xs text-stone-500 leading-relaxed rounded-2xl border border-stone-200 bg-stone-50 p-4">
                Educational clinical note: Always correlate lab trends and imaging findings with a licensed specialist during a scheduled MEDIQ consultation.
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="rounded-full bg-[#042F2E] px-6 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blogs;
