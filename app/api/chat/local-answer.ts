import {
  education,
  experiences,
  profile,
  projects,
  skillGroups,
  type Project,
} from "../../data/portfolio";

const [job] = experiences;

function describeProject(demo: Project["demo"]) {
  const project = projects.find((item) => item.demo === demo);
  if (!project) return "";
  const link = project.link ? `\n\nTry it: ${project.link}` : "";
  return `${project.title}. ${project.summary}${link}`;
}

/* Topik diperiksa berurutan, jadi yang paling spesifik ditaruh di atas. */
const topics: { match: RegExp; answer: () => string }[] = [
  {
    match: /simulator|netsim/i,
    answer: () => describeProject("simulator"),
  },
  {
    match: /satzu|\bsewa|rental|camera|kamera/i,
    answer: () => describeProject("rental"),
  },
  {
    match: /skill|keahlian|kemampuan|menguasai|tools?\b/i,
    answer: () =>
      `${profile.nickname}'s skills:\n${skillGroups
        .map((group) => `• ${group.name}: ${group.skills.join(", ")}`)
        .join("\n")}`,
  },
  {
    match: /kuliah|sekolah|pendidikan|kampus|lulus|ipk|education|study|studied|school|degree|gpa/i,
    answer: () =>
      education
        .map(
          (item) =>
            `• ${item.school}, ${item.program} (${item.period})${
              item.score ? `, GPA ${item.score}` : ""
            }`,
        )
        .join("\n"),
  },
  {
    match: /kontak|hubungi|email|github|contact/i,
    answer: () =>
      `Reach ${profile.name} by email at ${profile.email} or on GitHub at ${profile.github}.`,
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
      `${profile.name} works in ${job.role} at ${job.company} (${job.period}).\n\nThe job:\n${job.tasks
        .map((task) => `• ${task}`)
        .join("\n")}`,
  },
];

/* Jawaban tanpa AI, langsung dari app/data/portfolio.ts. */
export function answerFromPortfolio(question: string): string | null {
  return topics.find(({ match }) => match.test(question))?.answer() ?? null;
}
