import {
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from "../../data/portfolio";

const [job] = experiences;

function describeProject(demo: (typeof projects)[number]["demo"]) {
  const project = projects.find((item) => item.demo === demo);
  return project ? `${project.title}. ${project.summary}` : "";
}

/* Topik diperiksa berurutan, jadi yang paling spesifik ditaruh di atas. */
const topics: { match: RegExp; answer: () => string }[] = [
  {
    match: /skill|keahlian|kemampuan|menguasai|tools?\b/i,
    answer: () =>
      `Skill ${profile.nickname}:\n${skillGroups
        .map((group) => `• ${group.name}: ${group.skills.join(", ")}`)
        .join("\n")}`,
  },
  {
    match: /kuliah|sekolah|pendidikan|kampus|lulus|ipk|education|study/i,
    answer: () =>
      education
        .map(
          (item) =>
            `• ${item.school}, ${item.program} (${item.period})${
              item.score ? `, IPK ${item.score}` : ""
            }`,
        )
        .join("\n"),
  },
  {
    match: /kontak|hubungi|email|github|contact/i,
    answer: () =>
      `Hubungi ${profile.name} lewat email ${profile.email} atau GitHub ${profile.github}.`,
  },
  {
    match: /ftth|gpon|fiber|\bolt\b|\bodp\b|\bodc\b/i,
    answer: () => describeProject("fiber"),
  },
  {
    match: /mikrotik|routeros|\bchr\b|winbox/i,
    answer: () => describeProject("router"),
  },
  {
    match: /project|proyek|portofolio|portfolio/i,
    answer: () =>
      projects.map((item) => `• ${item.title}: ${item.summary}`).join("\n"),
  },
  {
    match: /kerja|tugas|pengalaman|jabatan|magang|\bnoc\b|work|job|experience/i,
    answer: () =>
      `${profile.name} bekerja sebagai ${job.role} di ${job.company} (${job.period}). ${job.summary}\n\nTugas utamanya:\n${job.tasks
        .slice(0, 5)
        .map((task) => `• ${task}`)
        .join("\n")}`,
  },
];

/* Jawaban tanpa AI, langsung dari app/data/portfolio.ts. */
export function answerFromPortfolio(question: string): string | null {
  return topics.find(({ match }) => match.test(question))?.answer() ?? null;
}
