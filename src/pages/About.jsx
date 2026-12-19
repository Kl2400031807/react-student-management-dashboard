import { CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import DetailItem from '../components/DetailItem';

const KEY_FEATURES = [
  'Centralized student directory with structured profile pages',
  'Dashboard summary cards for total students, active students, and courses',
  'Clean registration form for adding new student records',
  'Instant client-side navigation using React Router DOM',
  'Responsive sidebar and top navigation layout across all viewports',
];

const TECHNOLOGIES = [
  'React.js (JSX)',
  'Vite',
  'React Router DOM',
  'CSS3',
  'Lucide React',
  'Inter Typography',
];

const PROJECT_INFO = [
  { label: 'Developer', value: 'Datla Akshaya' },
  { label: 'Project Type', value: 'Individual React Mini Project' },
  { label: 'Application', value: 'AcademicFlow Dashboard' },
];

function About() {
  return (
    <div>
      <PageHeader
        title="About AcademicFlow"
        subtitle="Simplifying Student Management through clean interface design and modular React architecture."
      />

      <section className="card about-overview">
        <div className="card-header">
          <h2 className="card-title">Application Overview &amp; Purpose</h2>
        </div>
        <div className="card-body">
          <p className="about-text">
            AcademicFlow is a lightweight, single-page Student Management
            Dashboard built to organize academic records without unnecessary
            complexity. It provides administrators and faculty with a clear
            overview of enrolled students, course distribution, and individual
            student profiles inside a calm, structured interface.
          </p>
        </div>
      </section>

      <div className="about-grid">
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Main Features</h2>
          </div>
          <div className="card-body">
            <ul className="about-list">
              {KEY_FEATURES.map((feature) => (
                <li key={feature} className="about-list-item">
                  <CheckCircle2
                    size={16}
                    className="about-list-icon"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Technologies Used</h2>
          </div>
          <div className="card-body">
            <p className="about-text about-text--spaced">
              Built using modern frontend tooling with a focus on clean,
              maintainable functional components and modular CSS3 stylesheets.
            </p>
            <div className="tech-tags">
              {TECHNOLOGIES.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Project Information</h2>
        </div>
        <div className="card-body">
          <dl className="project-meta-grid">
            {PROJECT_INFO.map((item) => (
              <DetailItem key={item.label} label={item.label} value={item.value} />
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

export default About;
