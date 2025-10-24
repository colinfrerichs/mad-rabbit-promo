import { MoveDown } from "lucide-react";

const Section = ({
  sectionHeader,
  sectionContent,
  renderArrow,
  className = "",
}) => {
  const hasContent = !!sectionContent;

  return (
    <section
      className={`relative grid place-items-center text-center w-screen min-h-svh px-4 ${className}`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="text-4xl font-bold">{sectionHeader}</div>
        {hasContent && (
          <div className="max-w-[75%] mx-auto text-2xl">{sectionContent}</div>
        )}
      </div>

      {renderArrow && (
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <MoveDown className="motion-safe:animate-bounce" aria-hidden="true" />
        </div>
      )}
    </section>
  );
};

export default Section;
