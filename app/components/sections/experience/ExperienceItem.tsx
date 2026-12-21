type ExperienceItemProps = {
  company: string;
  location: string;
  position: string;
  date: string;
  responsibilities: string[];
  technologies: string[];
  source: string;
};

export default function ExperienceItem({
  company,
  location,
  position,
  date,
  responsibilities,
  technologies,
  source
}: ExperienceItemProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.7fr] gap-8 md:gap-12">
      <div>
        <h3 className="text-3xl font-bold">{company}</h3>
        <p className="text-sm text-neutral-400 mt-2">{location}</p>
      </div>

      <div className="border-l border-neutral-800 pl-7 relative">
        <span className="absolute w-2.5 h-2.5 bg-green-400 rounded-full -left-[5px] top-1" />

        <div className="flex justify-between gap-4">
          <h4 className="font-semibold">{position}</h4>
          <span className="text-sm text-neutral-400 whitespace-nowrap">
            {date}
          </span>
        </div>

        <ul className="mt-5 space-y-3 text-neutral-400 list-disc pl-5">
          {responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p className="mt-5 text-sm text-neutral-400">
          {technologies.join(", ")}
        </p>

        <a
          href={source}
          className="inline-block mt-3 text-sm underline"
          target="_blank"
        >
          Source
        </a>
      </div>
    </div>
  );
}