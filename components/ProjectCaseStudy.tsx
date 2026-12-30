import type { Lang } from '@/data/portfolio';
import type { CaseStudyView } from '@/data/project-view';

export default function ProjectCaseStudy({
  lang,
  caseStudy,
}: Readonly<{ lang: Lang; caseStudy: CaseStudyView }>) {
  const en = lang === 'en';
  const sections = [
    {
      title: en ? 'Context & need' : 'Contexte et besoin',
      text: caseStudy.need,
    },
    {
      title: en ? 'Constraints & requirements' : 'Contraintes et exigences',
      text: caseStudy.constraints,
    },
    {
      title: en
        ? 'Architecture & contribution'
        : 'Architecture et contribution',
      text: caseStudy.contribution,
    },
    {
      title: en ? 'The delivered solution' : 'La solution mise en œuvre',
      text: caseStudy.solution,
    },
  ];
  return (
    <div className="project-case-study">
      <dl
        className="case-outcomes"
        aria-label={en ? 'Key project outcomes' : 'Résultats clés du projet'}
      >
        {caseStudy.outcomes.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {sections.map(({ title, text }) => (
        <section key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </section>
      ))}
      <section>
        <h3>{en ? 'Measured outcomes' : 'Résultats constatés'}</h3>
        <ul className="case-results">
          {caseStudy.results.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3>{en ? 'Technology & practices' : 'Technologies et pratiques'}</h3>
        <ul
          className="tags case-stack"
          aria-label={en ? 'Technologies used' : 'Technologies utilisées'}
        >
          {caseStudy.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
