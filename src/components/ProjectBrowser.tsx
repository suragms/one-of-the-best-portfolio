import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from './ProjectCard';
import {
  filterProjects,
  projectCategories,
  type ProjectCaseStudy,
  type ProjectFilter,
} from '../data/projects';

interface ProjectBrowserProps {
  source: ProjectCaseStudy[];
}

/** Category chips + search + result grid. Shared by the homepage and /projects. */
const ProjectBrowser = ({ source }: ProjectBrowserProps) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter | 'all'>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => filterProjects(activeFilter, query, source), [activeFilter, query, source]);

  // Only offer chips that actually match at least one project in this source.
  const chips = useMemo(
    () =>
      projectCategories.filter(
        (cat) => cat.value === 'all' || source.some((p) => p.categories.includes(cat.value as ProjectFilter))
      ),
    [source]
  );

  const reset = () => {
    setActiveFilter('all');
    setQuery('');
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {chips.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveFilter(cat.value)}
              aria-pressed={activeFilter === cat.value}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                activeFilter === cat.value
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or technologies"
            aria-label="Search projects or technologies"
            className="w-full rounded-full border border-slate-700 bg-slate-900/50 py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/40"
          />
        </div>
      </div>

      <p className="mb-6 text-xs text-slate-400" role="status" aria-live="polite">
        Showing {results.length} of {source.length} projects
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              slug={project.id}
              description={project.description}
              technologies={project.techStack}
              liveUrl={project.liveUrl}
              sourceUrl={project.sourceUrl}
              icon={project.icon}
              logoUrl={project.logoUrl}
              image={project.screenshot}
              status={project.status}
              clientBadge={project.clientBadge}
              headlineMetric={project.headlineMetric}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="text-base text-slate-400">No projects match your filters.</p>
          <button type="button" onClick={reset} className="mt-3 text-sm font-semibold text-blue-400 hover:text-blue-300">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectBrowser;
