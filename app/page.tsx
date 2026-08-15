import Navbar from "./components/Navbar";

const projects = [
  {
    title: "Self-Healing DevOps System",
    description:
      "A containerized DevOps monitoring system that tracks application health and system resources, helping detect failures and support automated recovery.",
    technologies: [
      "Docker",
      "Jenkins",
      "AWS EC2",
      "Prometheus",
      "Grafana",
      "Flask",
      "Python",
    ],
    result:
      "Implemented real-time monitoring, metrics collection, dashboards, and health monitoring for a deployed application.",
    github:
      "https://github.com/varshinichilukuri17/self-healing-project",
  },

  {
    title: "Sentiment Analysis ML",
    description:
      "A machine learning application that classifies IMDb movie reviews as positive or negative using TF-IDF feature extraction and a classification model.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Joblib",
      "Streamlit",
    ],
    result:
      "Achieved 89.51% classification accuracy on a 50,000-review IMDb dataset and deployed the application with Streamlit.",
    github:
      "https://github.com/varshinichilukuri17/Sentiment-Analysis-ML",
  },

  {
    title: "Fake News Detection",
    description:
      "An NLP-based machine learning project that uses a BERT transformer model to classify news content based on its contextual representation.",
    technologies: [
      "Python",
      "NLP",
      "BERT",
      "Transformers",
      "Machine Learning",
      "Google Colab",
    ],
    result:
      "Built a transformer-based approach for contextual text classification using a Kaggle news dataset.",
    github: "",
  },

  {
    title: "Data Analytics Dashboard",
    description:
      "A data analytics dashboard developed during my Thiranex internship to visualize and analyze data through interactive charts, metrics, and insights.",
    technologies: [
      "Power BI",
      "Data Analytics",
      "Data Visualization",
      "Dashboard",
    ],
    result:
      "Built an interactive dashboard to transform data into meaningful visual insights and support data-driven analysis.",
    github: "",
  },
];

const skills = [
  "Python",
  "C",
  "HTML",
  "CSS",
  "JavaScript",
  "AWS",
  "Docker",
  "Jenkins",
  "Prometheus",
  "Grafana",
  "Git",
  "GitHub",
  "Pandas",
  "Power BI",
  "Machine Learning",
  "NLP",
  "Streamlit",
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
          </div>

          <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-6 py-24">
            <div className="grid w-full items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">

              {/* HERO CONTENT */}
              <div className="max-w-4xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Open to opportunities
                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
                  Computer Science &amp; IoT
                </p>

                <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-7xl">
                  Hi, I&apos;m{" "}
                  <span className="text-accent">
                    Varshini Chilukuri.
                  </span>
                </h1>

                <h2 className="mt-5 text-2xl font-semibold leading-tight md:text-4xl">
                  Building with Cloud, DevOps,
                  <br className="hidden md:block" /> Python &amp; AI/ML.
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
                  I&apos;m a B.Tech Computer Science student passionate about
                  building practical software, intelligent applications, and
                  reliable cloud systems. I enjoy turning ideas into
                  real-world projects.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="rounded-full bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    View My Projects
                  </a>

                  <a
                    href="/resume.pdf"
                    download
                    className="rounded-full border border-border px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                  >
                    Download Resume
                  </a>
                </div>

                <div className="mt-8 flex items-center gap-6">
                  <a
                    href="https://github.com/varshinichilukuri17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://www.linkedin.com/in/varshini-chilukuri-992352351/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href="mailto:varshinichilukuri17@gmail.com"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    Contact Me →
                  </a>
                </div>
              </div>

              {/* PROFILE PHOTO */}
              <div className="relative flex justify-center md:justify-end">
                <div className="absolute h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-accent/30 p-2 shadow-2xl shadow-accent/10">
                  <img
                    src="/profile.jpeg"
                    alt="Varshini Chilukuri"
                    className="h-[360px] w-[290px] rounded-[1.5rem] object-cover object-top md:h-[430px] md:w-[340px]"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              About
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Career Snapshot
            </h2>

            <div className="mt-8 max-w-3xl">
              <p className="text-base leading-8 text-muted md:text-lg">
                I&apos;m currently pursuing B.Tech in Computer Science and
                Engineering with a specialization in Internet of Things.
              </p>

              <p className="mt-5 text-base leading-8 text-muted md:text-lg">
                I&apos;m interested in Cloud Computing, DevOps, Python,
                Artificial Intelligence and Machine Learning. I enjoy turning
                ideas into practical projects and continuously improving my
                technical skills through hands-on development.
              </p>

              <p className="mt-5 text-base leading-8 text-muted md:text-lg">
                My goal is to build reliable, scalable and useful software
                while growing as a software and cloud-focused engineer.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Skills
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Technologies I work with
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Technologies and tools I use to build software, cloud
              applications, machine learning solutions, and data dashboards.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-accent">
                  Featured Work
                </p>

                <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                  Projects I&apos;ve built
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-muted">
                  A collection of projects showcasing my experience in Cloud,
                  DevOps, Machine Learning, NLP, and Data Analytics.
                </p>
              </div>

              <p className="text-sm text-muted">
                04 Projects
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-white/[0.01] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03] hover:shadow-2xl hover:shadow-accent/5"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-all duration-300 hover:border-accent hover:text-accent"
                      >
                        GitHub ↗
                      </a>
                    ) : (
                      <span className="rounded-full border border-border px-4 py-2 text-sm text-muted/50">
                        Project
                      </span>
                    )}
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-border/50 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      Key Result
                    </p>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {project.result}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Education &amp; Certifications
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              My Academic Journey
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Building a strong foundation in Computer Science while
              developing practical skills across Cloud, DevOps, AI/ML,
              Data Analytics, and IoT.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">

              {/* DEGREE */}
              <article className="group relative overflow-hidden rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <div className="absolute right-6 top-6 rounded-full border border-accent/30 px-3 py-1 text-xs font-medium text-accent">
                  2023 — Present
                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Bachelor&apos;s Degree
                </p>

                <h3 className="mt-6 max-w-md text-2xl font-semibold transition-colors group-hover:text-accent">
                  B.Tech — Computer Science &amp; Engineering
                </h3>

                <p className="mt-3 text-muted">
                  Specialization in Internet of Things (IoT)
                </p>

                <p className="mt-2 font-medium">
                  Raghu Engineering College
                </p>

                <div className="mt-7 border-t border-border/50 pt-5">
                  <p className="text-sm leading-6 text-muted">
                    Relevant areas:
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Cloud Computing",
                      "DevOps",
                      "Machine Learning",
                      "IoT",
                      "Data Analytics",
                      "Power BI",
                      "DSA",
                      "Computer Networks",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border px-3 py-1.5 text-xs text-muted transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* CERTIFICATIONS */}
              <article className="group relative overflow-hidden rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Certifications
                </p>

                <div className="mt-7 space-y-4">

                  <div className="rounded-2xl border border-border/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.02]">
                    <h3 className="text-lg font-semibold">
                      AWS Cloud Practitioner
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Amazon Web Services
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.02]">
                    <h3 className="text-lg font-semibold">
                      Python Certification
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Skillrack
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.02]">
                    <h3 className="text-lg font-semibold">
                      Cloud Computing
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      NPTEL
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.02]">
                    <h3 className="text-lg font-semibold">
                      Machine Learning with Python
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Genz Educate Wing
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.02]">
                    <h3 className="text-lg font-semibold">
                      AWS Cloud Computing &amp; DevOps
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Cloud &amp; DevOps Training
                    </p>
                  </div>

                </div>
              </article>

            </div>
          </div>
        </section>

        {/* LEADERSHIP & ACTIVITIES */}
        <section id="activities" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">

            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Leadership &amp; Activities
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Beyond Academics
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Experiences that helped me develop leadership, teamwork,
              communication, and problem-solving skills alongside my
              technical journey.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">

              {/* RAGHU SCOPE CLUB */}
              <article className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Leadership
                </p>

                <h3 className="mt-5 text-2xl font-semibold group-hover:text-accent">
                  Core Member — Raghu Scope Club
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  Contributed to organizing technical workshops, project
                  expos, and IoT-related events while coordinating with
                  teams to ensure smooth execution of activities.
                </p>
              </article>

              {/* RAGHU AIRIS CLUB */}
              <article className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Leadership
                </p>

                <h3 className="mt-5 text-2xl font-semibold group-hover:text-accent">
                  Core Member — Raghu Airis Club
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  Contributed as a core member of the Raghu Airis Club,
                  participating in club activities, coordination, and
                  collaborative college events.
                </p>
              </article>

              {/* HACKATHONS */}
              <article className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Participation
                </p>

                <h3 className="mt-5 text-2xl font-semibold group-hover:text-accent">
                  Hackathons &amp; Coding Events
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  Actively participated in hackathons and coding
                  competitions, strengthening problem-solving, teamwork,
                  and time-management skills.
                </p>
              </article>

              {/* TECHNICAL ACTIVITIES */}
              <article className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Extracurricular
                </p>

                <h3 className="mt-5 text-2xl font-semibold group-hover:text-accent">
                  Technical Clubs &amp; College Events
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  Active participant in college technical clubs and events,
                  gaining experience through collaborative activities and
                  technical engagement.
                </p>
              </article>

              {/* CONTINUOUS LEARNING */}
              <article className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Growth
                </p>

                <h3 className="mt-5 text-2xl font-semibold group-hover:text-accent">
                  Continuous Learning
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  Continuously developing technical and communication skills
                  through online learning platforms, self-practice, group
                  discussions, and collaborative activities.
                </p>
              </article>

            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-24">

            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">
                Contact
              </p>

              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                Let&apos;s build something together.
              </h2>

              <p className="mt-6 text-base leading-8 text-muted md:text-lg">
                I&apos;m currently interested in software development,
                Cloud, DevOps, and AI/ML opportunities. Whether it&apos;s
                a job opportunity, project, or collaboration, feel free
                to connect with me.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">

              {/* EMAIL */}
              <a
                href="mailto:varshinichilukuri17@gmail.com"
                className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                    Email
                  </span>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <p className="mt-6 break-all font-medium transition-colors group-hover:text-accent">
                  varshinichilukuri17@gmail.com
                </p>

                <p className="mt-3 text-sm text-muted">
                  Send me an email
                </p>
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/varshinichilukuri17"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                    GitHub
                  </span>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <p className="mt-6 font-medium transition-colors group-hover:text-accent">
                  @varshinichilukuri17
                </p>

                <p className="mt-3 text-sm text-muted">
                  Explore my code &amp; projects
                </p>
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/varshini-chilukuri-992352351/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl border border-border p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                    LinkedIn
                  </span>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <p className="mt-6 font-medium transition-colors group-hover:text-accent">
                  Varshini Chilukuri
                </p>

                <p className="mt-3 text-sm text-muted">
                  Connect professionally
                </p>
              </a>

            </div>

            <div className="mt-16 border-t border-border/50 pt-8 text-center">
              <p className="text-sm text-muted">
                Open to opportunities • Cloud • DevOps • Software Development • AI/ML
              </p>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}