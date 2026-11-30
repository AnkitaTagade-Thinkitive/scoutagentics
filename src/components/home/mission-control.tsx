import { AgentOrbit } from "./agent-orbit";
import { SectionHeading } from "./section-heading";

export function MissionControl() {
  return (
    <section id="mission-control" className="mx-auto grid max-w-7xl items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:py-12 max-xl:overflow-x-clip">
      <SectionHeading
        className="lg:mx-0 lg:text-left lg:[&>p]:mx-0"
        eyebrow="Mission Control"
        title="See Your"
        accent="Entire AI Workforce"
        after="in Action"
        description="Mission Control is the space where you access and use AI agents created in AI Studio. It brings your organization’s AI agents together in one place, making it easy for teams to find the right agent and put it to work on their business needs. From individual tasks to everyday workflows, Mission Control gives users a simple, centralized way to work with the AI agents built for their organization."
      />
      <div className="min-w-0">
        {/* No box and no tilt: the circle sits flat on the page. The padding makes room for the names below it. */}
        <div className="pt-4 pb-6">
          <AgentOrbit />
        </div>
      </div>
    </section>
  );
}
