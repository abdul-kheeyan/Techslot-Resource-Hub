import { ArrowLeft, ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { learningPaths } from "../data/learningPaths.js";

export default function Roadmaps() {
  return (
    <main className="page-shell roadmaps-page">
      <Link className="back-link" to="/"><ArrowLeft size={16} /> Back home</Link>
      <header className="page-intro roadmaps-intro">
        <span className="eyebrow"><BookOpen size={14} /> Learn one step at a time</span>
        <h1>Learning roadmaps<span className="accent">.</span></h1>
        <p>Structured paths with free learning materials to help you move from fundamentals to real projects.</p>
      </header>
      <div className="roadmap-disclaimer">These are suggested learning sequences, not certifications. Check each provider&apos;s terms and prerequisites.</div>
      <div className="roadmap-list">
        {learningPaths.map((path, pathIndex) => (
          <article className="roadmap-detail" id={path.slug} key={path.slug}>
            <div className="roadmap-cover">
              <img src={path.image} alt={`${path.title} learning roadmap illustration`} />
              <span>PATH 0{pathIndex + 1}</span>
            </div>
            <div className="roadmap-content">
              <div className="roadmap-meta"><span>{path.level}</span><span>{path.steps.length} guided steps</span></div>
              <h2>{path.title}</h2>
              <p className="roadmap-summary">{path.summary}</p>
              <ol className="roadmap-steps">
                {path.steps.map((step, stepIndex) => (
                  <li key={step.title}>
                    <span className="roadmap-step-number">{String(stepIndex + 1).padStart(2, "0")}</span>
                    <div className="roadmap-step-content">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <div className="roadmap-resources">
                        {step.resources.map((resource) => (
                          <a href={resource.url} key={resource.url} target="_blank" rel="noreferrer">
                            {resource.label}<ExternalLink size={13} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
      <div className="roadmap-footer-cta">
        <div><span className="eyebrow">Keep exploring</span><p>Browse individual tools, courses, and references in the resource library.</p></div>
        <Link className="button primary" to="/resources">Explore resources <ArrowUpRight size={16} /></Link>
      </div>
    </main>
  );
}
