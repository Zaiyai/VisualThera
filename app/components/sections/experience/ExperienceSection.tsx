import { experiences } from "../experience/ExperienceData";
import ExperienceItem from "../experience/ExperienceItem";
// import ExperienceProgress from "./ExperienceProgress";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 px-8 md:px-16">
      {/* <ExperienceProgress /> */}

      <h2 className="text-5xl font-bold mb-16">
        Experience
      </h2>

      <div className="space-y-20">
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={index}
            {...experience}
          />
        ))}
      </div>
    </section>
  );
}