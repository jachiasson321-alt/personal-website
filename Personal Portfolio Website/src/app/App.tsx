import { useState } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import profilePhoto from "@/imports/image.png";

type Project = {
  title: string;
  description: string;
  collaborator?: string;
  details: string[];
  tags: string[];
  link?: string;
};

const hobbies = [
  { label: "Volleyball", icon: "🏐" },
  { label: "Badminton", icon: "🏸" },
  { label: "Bedazzling", icon: "✨" },
  { label: "Friends & Family", icon: "🌸" },
];

const subjects = [
  { label: "Spanish", icon: "💬" },
  { label: "Math", icon: "📐" },
];

const projects: Project[] = [
  {
    title: "WholeLife Health",
    description:
      "A wellness app built to help people improve their daily lives by staying active, organized, and informed — all in one place.",
    collaborator: "Hannah Hilton",
    details: [
      "🧠 AI Habit Center — track and build daily habits",
      "🩺 Diagnosis Helper — describe symptoms, get guidance",
      "🏥 Hospice Care Center — help loved ones track patient care",
      "📅 Stores up to 30 days of past entries",
    ],
    tags: ["Lovable", "AI", "Health & Wellness", "Full Stack"],
    link: "https://wholelife-health.lovable.app",
  },
];

const TABS = ["About Me", "Projects"] as const;
type Tab = (typeof TABS)[number];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("About Me");

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: [
            "radial-gradient(ellipse 80% 60% at 20% 10%, rgba(252,232,238,0.55) 0%, transparent 60%)",
            "radial-gradient(ellipse 60% 50% at 80% 80%, rgba(244,184,200,0.27) 0%, transparent 55%)",
          ].join(", "),
        }}
      />

      <div className="relative max-w-2xl mx-auto px-6 py-14">
        {/* Header */}
        <header className="mb-12 text-center">
          <div
            className="w-24 h-24 rounded-full mb-5 mx-auto overflow-hidden"
            style={{ border: "3px solid #f4b8c8", boxShadow: "0 4px 20px rgba(232,128,154,0.25)" }}
          >
            <ImageWithFallback
              src={profilePhoto}
              alt="Jacqueline"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h1
            className="text-4xl mb-1"
            style={{ fontFamily: "'DM Serif Display', serif", color: "#3d2a2a" }}
          >
            {"hi, i'm "}
            <span style={{ color: "#e8809a" }}>jacqueline</span>
          </h1>
          <p className="text-muted-foreground text-sm tracking-wide uppercase mt-2">
            incoming freshman · coder · creator
          </p>
        </header>

        {/* Tabs */}
        <nav className="flex gap-2 justify-center mb-10">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                activeTab === tab
                  ? { background: "#e8809a", color: "#fff8f5", boxShadow: "0 2px 12px rgba(232,128,154,0.27)" }
                  : { background: "#fce8ee", color: "#9e7070" }
              }
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* About Me Tab */}
        {activeTab === "About Me" && (
          <div className="space-y-6">
            <section
              className="rounded-2xl p-7"
              style={{ background: "#fff8f5", border: "1px solid rgba(244,184,200,0.33)" }}
            >
              <h2
                className="text-xl mb-3"
                style={{ fontFamily: "'DM Serif Display', serif", color: "#e8809a" }}
              >
                a little about me
              </h2>
              <p className="text-foreground leading-relaxed text-sm">
                {"I'm an incoming high school freshman who loves being creative, staying active, and learning new things. Whether I'm on the court, adding sparkle to something, or solving a math problem, I bring curiosity and enthusiasm to everything I do."}
              </p>
            </section>

            <section
              className="rounded-2xl p-7 flex items-center gap-4"
              style={{ background: "#fff8f5", border: "1px solid rgba(244,184,200,0.33)" }}
            >
              <span className="text-3xl">🎒</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">Grade</p>
                <p className="text-foreground font-medium">Incoming Freshman</p>
              </div>
            </section>

            <section
              className="rounded-2xl p-7"
              style={{ background: "#fff8f5", border: "1px solid rgba(244,184,200,0.33)" }}
            >
              <h2
                className="text-xl mb-5"
                style={{ fontFamily: "'DM Serif Display', serif", color: "#e8809a" }}
              >
                hobbies
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {hobbies.map(({ label, icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium"
                    style={{ background: "#fce8ee", color: "#3d2a2a" }}
                  >
                    <span className="text-xl">{icon}</span>
                    {label}
                  </div>
                ))}
              </div>
            </section>

            <section
              className="rounded-2xl p-7"
              style={{ background: "#fff8f5", border: "1px solid rgba(244,184,200,0.33)" }}
            >
              <h2
                className="text-xl mb-5"
                style={{ fontFamily: "'DM Serif Display', serif", color: "#e8809a" }}
              >
                favorite subjects
              </h2>
              <div className="flex gap-3 flex-wrap">
                {subjects.map(({ label, icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium"
                    style={{
                      background: "linear-gradient(135deg, #f4b8c8, rgba(232,128,154,0.13))",
                      color: "#3d2a2a",
                      border: "1px solid rgba(232,128,154,0.2)",
                    }}
                  >
                    <span>{icon}</span>
                    {label}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === "Projects" && (
          <div className="space-y-5">
            <p className="text-center text-sm text-muted-foreground mb-8">
              my coding adventures so far ✨
            </p>

            {projects.map(({ title, description, collaborator, details, tags, link }) => (
              <article
                key={title}
                className="rounded-2xl p-7"
                style={{ background: "#fff8f5", border: "1px solid rgba(244,184,200,0.33)" }}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3
                    className="text-xl"
                    style={{ fontFamily: "'DM Serif Display', serif", color: "#3d2a2a" }}
                  >
                    {title}
                  </h3>
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-xs px-4 py-1.5 rounded-full font-medium"
                      style={{ background: "#e8809a", color: "#fff8f5" }}
                    >
                      Visit →
                    </a>
                  )}
                </div>

                {collaborator && (
                  <p className="text-xs text-muted-foreground mb-3">
                    built with <span style={{ color: "#e8809a" }}>{collaborator}</span>
                  </p>
                )}

                <p className="text-sm text-foreground leading-relaxed mb-4">{description}</p>

                {details.length > 0 && (
                  <ul className="space-y-1.5 mb-5">
                    {details.map((d) => (
                      <li
                        key={d}
                        className="text-sm rounded-xl px-4 py-2"
                        style={{ background: "#fce8ee", color: "#3d2a2a" }}
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        background: "rgba(244,184,200,0.27)",
                        color: "#9e7070",
                        border: "1px solid rgba(232,128,154,0.13)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <div
              className="rounded-2xl p-6 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(252,232,238,0.33), #fff8f5)",
                border: "1px dashed rgba(232,128,154,0.33)",
              }}
            >
              <p className="text-xl mb-1">🌱</p>
              <p className="text-sm text-muted-foreground">more projects on the way!</p>
            </div>
          </div>
        )}

        <footer className="mt-16 text-center text-xs text-muted-foreground">
          made with <span style={{ color: "#e8809a" }}>♡</span> and a lot of curiosity
        </footer>
      </div>
    </div>
  );
}
