import { caseStudyDetails } from './case-studies';
import { projects, type Lang, type Project } from './portfolio';
import { projectPath } from './site';

export function localizeCaseStudy(id: Project['id'], lang: Lang) {
  const detail = caseStudyDetails[id];
  return {
    subtitle: detail.subtitle[lang],
    outcomes: detail.outcomes.map((item) => ({
      value: item.value[lang],
      label: item.label[lang],
    })),
    need: detail.need[lang],
    constraints: detail.constraints[lang],
    contribution: detail.contribution[lang],
    solution: detail.solution[lang],
    results: detail.results.map((item) => item[lang]),
    stack: detail.stack,
  };
}
export type CaseStudyView = ReturnType<typeof localizeCaseStudy>;

// Serialize only what the cards show, in the active language, into the
// interactive gallery.
export function projectViews(lang: Lang) {
  return projects.map(({ id, sector, date, title, text, tags }) => ({
    id,
    sector,
    date,
    title: title[lang],
    text: text[lang],
    tags: tags[lang],
    path: projectPath(id, lang),
  }));
}
export type ProjectView = ReturnType<typeof projectViews>[number];
