import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { skillCategories } from '../../data/skills';
import { SkillCategory } from './SkillCategory';

export function SkillsSection() {
  return (
    <SectionContainer
      id="skills"
      labelledBy="skills-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="02 / Technical Stack"
            heading="Core Engineering Skills"
            headingId="skills-heading"
            description="Technologies, fundamentals, and developer tools applied across full-stack Java and modern web builds."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04} className="h-full">
              <SkillCategory category={category} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
