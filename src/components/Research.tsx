import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, FileText, GraduationCap, BookOpen } from "lucide-react";
import Reveal from "@/components/Reveal";

const deposits = [
  {
    title: "From Video Streams to Queryable Object Archives: A YOLO26 and SQLite Prototype",
    date: "2 Dec 2026",
    type: "Computer vision prototype and technical presentation",
    doi: "10.5281/zenodo.24756004",
  },
  {
    title: "When Is a Cargo-Ready Estimate Too Stale? A Reproducible Study of Risk-Aware Rail Booking under Terminal Time Uncertainty",
    date: "9 Dec 2026",
    type: "AI-assisted synthetic modelling study; presentation deposit",
    doi: "10.5281/zenodo.25017649",
  },
];

// Add each article's URL in `href` and it becomes a link automatically.
const articles: { title: string; date: string; href?: string }[] = [
  { title: "The Upgrade Is Not the Fix: Can Coding Agents Safely Modernize Real-World Software?", date: "Nov 2026", href: "https://www.deaimer.com/research/the-upgrade-is-not-the-fix-can-coding-agents-safely-moderniz-2d270602" },
  { title: "When the Curriculum Cheats: Designing RL Environments That Teach Transferable Skills", date: "Oct 2026", href: "https://www.deaimer.com/research/when-the-curriculum-cheats-designing-rl-environments-that-te-3fdca80a" },
  { title: "The Environment Is the Experiment: Causal Fidelity in Reinforcement Learning for AI Agents", date: "Oct 2026", href: "https://www.deaimer.com/research/the-environment-is-the-experiment-causal-fidelity-in-reinfor-62ed8927" },
  { title: "The Sandbox Is Not the Grader: Building Trustworthy Agent Evaluations with Harbor", date: "Oct 2026", href: "https://www.deaimer.com/research/the-sandbox-is-not-the-grader-building-trustworthy-agent-eva-1e271b26" },
];

const deaimerWork = [
  {
    title: "AI benchmarking and benchmark validation",
    text: "Build reproducible software benchmarks for coding agents and investigate benchmark validity, so that scores reflect real software correctness.",
  },
  {
    title: "Coding-agent evaluation tasks and RL environments",
    text: "Develop reproducible coding-agent evaluation tasks and reinforcement learning environments with reference solutions and automated checks.",
  },
  {
    title: "Independent verifiers and test oracles",
    text: "Design independent verifiers and test oracles; investigate benchmark validity, software correctness and agent failure modes.",
  },
  {
    title: "Technical findings and documentation",
    text: "Document technical findings on software migration, evaluation integrity and reinforcement learning environment design.",
  },
];

const training = [
  "GenAI Application Developer (Pak Angels, 2024)",
  "AWS Educate Generative AI and ML Foundations (2025)",
  "Microsoft/Coursera Azure AI and ML (2025)",
];

const coursework = [
  "Natural Language Processing (A-)",
  "Software Quality Engineering (A-)",
  "Software Re-engineering (B+)",
  "Information Security (A-)",
];

const Research = () => (
  <section id="research" className="py-20 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="space-y-16">
        <div className="space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="text-primary">04.</span> Research &amp; Education
          </h2>
          <div className="w-20 h-0.5 bg-primary" />
          <p className="text-muted-foreground max-w-3xl">
            Interested in AI for software engineering, reliable intelligent systems, retrieval-augmented
            generation, applied machine learning and computer vision. Seeking research-oriented Master's
            study in 2027.
          </p>
        </div>

        {/* Education */}
        <Reveal>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-primary">Education</h3>
              </div>
              <div>
                <p className="font-semibold">BS Software Engineering · Oct 2022 – Jul 2026</p>
                <p className="text-muted-foreground">Government College University Faisalabad, Pakistan</p>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>CGPA: 3.31/4.00 · Overall: 72% · 135 credit hours · Final-semester GPA: 3.77/4.00</li>
                <li>Final Year Project: Performance Pulse — Grade A (89%)</li>
                <li>Medium of instruction: English (official certificate available)</li>
              </ul>
              <div className="flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <Badge key={c} variant="outline" className="border-primary/30 text-primary">{c}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Zenodo deposits */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">
            Research Deposits <span className="text-sm font-normal text-muted-foreground">Zenodo, non-peer-reviewed</span>
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {deposits.map((d, i) => (
              <Reveal key={d.doi} delay={i * 100} className="h-full">
                <Card className="h-full bg-card/50 border-border/50 hover:bg-card/70 transition-all duration-300">
                  <CardContent className="p-6 space-y-3">
                    <FileText className="h-6 w-6 text-primary" />
                    <h4 className="font-semibold leading-snug">{d.title}</h4>
                    <p className="text-sm text-muted-foreground">{d.date} · {d.type}</p>
                    <a
                      href={`https://doi.org/${d.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-primary hover:underline"
                    >
                      DOI: {d.doi} <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Deaimer research work */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">
            Research Work at Deaimer{" "}
            <span className="text-sm font-normal text-muted-foreground">Jul 2026 – Present</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deaimerWork.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="h-full">
                <Card className="h-full bg-card/50 border-border/50 hover:bg-card/70 transition-all duration-300">
                  <CardContent className="p-5 space-y-2">
                    <h4 className="font-semibold text-primary">{w.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{w.text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Deaimer technical articles */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">
            Technical Research Articles{" "}
            <span className="text-sm font-normal text-muted-foreground">Deaimer Research</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((a, i) => (
              <Reveal key={a.title} delay={i * 80} className="h-full">
                <Card className="h-full bg-secondary/30 border-border/30 hover:bg-secondary/50 transition-all duration-300">
                  <CardContent className="p-5 flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      {a.href ? (
                        <a
                          href={a.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium leading-snug text-primary hover:underline inline-flex items-start gap-1"
                        >
                          {a.title} <ExternalLink className="h-3 w-3 mt-1.5 shrink-0" />
                        </a>
                      ) : (
                        <p className="font-medium leading-snug">{a.title}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">{a.date}</p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Training */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">Selected Training</h3>
          <div className="flex flex-wrap gap-2">
            {training.map((t) => (
              <Badge key={t} variant="secondary" className="px-3 py-1 text-sm">{t}</Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Research;
