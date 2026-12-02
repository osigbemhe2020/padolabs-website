import Image from "next/image";
import styled, { css } from "styled-components";
import { Container } from "./shared";
import { ArrowUpRightIcon } from "./icons";
import workFintech from "@/assests/work-fintech.svg";
import workCareermap from "@/assests/work-careermap.svg";
import workWellme from "@/assests/work-wellme.svg";

type Project = {
  image: typeof workFintech;
  background: string;
  title: string;
  description: string;
};

const projects: Project[] = [
  {
    image: workFintech,
    background: "#EDE7F8",
    title: "Aster — Business website",
    description:
      "An exploration of a clear, confident website for a modern professional services business.",
  },
  {
    image: workCareermap,
    background: "#EDE7F8",
    title: "Pathway — Career platform",
    description:
      "A concept connecting emerging talent with opportunities through a simpler career journey.",
  },
  {
    image: workWellme,
    background: "#DDEBE3",
    title: "Wellme — Wellness app",
    description:
      "A calmer way to discover wellbeing support, book appointments and make time for yourself.",
  },
];

const WorkSection = styled.section`
  background: #ffffff;
  padding: 64px 0;

  @media (max-width: 768px) {
    padding: 64px 0;
  }
`;

const WorkInner = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
`;

const CollectionHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;
  gap: 16px;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const CollectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
  color: #111114;
`;

const ProjectCount = styled.p`
  color: #62616d;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  align-self: stretch;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const cardStyles = css`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  height: 484px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #dedae6;
  border-radius: 12px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: rgba(119, 59, 219, 0.45);
    box-shadow: 0 14px 36px rgba(119, 59, 219, 0.12);
    transform: translateY(-3px);
  }
`;

const ProjectCard = styled.a`
  ${cardStyles}
`;

const PlaceholderCard = styled.article`
  ${cardStyles}
`;

const Thumbnail = styled.span<{ $background: string }>`
  display: block;
  position: relative;
  align-self: stretch;
  height: 184px;
  flex: none;
  overflow: hidden;
  background: ${({ $background }) => $background};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.03);
  }
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  flex: 1;
  gap: 12px;
  padding: 20px;

`;

const Category = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  letter-spacing: 0.06em;
  color: #773bdb;
`;

const ProjectTitle = styled.h3`
  align-self: stretch;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  color: #111114;
`;

const ProjectSummary = styled.p`
  align-self: stretch;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: #62616d;
`;

const PlaceholderCover = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  gap: 12px;
  height: 184px;
  flex: none;
  background: #ede7f8;
`;

const PlaceholderLabel = styled.span`
  color: #773bdb;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  letter-spacing: 0.06em;
`;

const PlaceholderTitle = styled.h3`
  color: #773bdb;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
`;

const PlaceholderDetails = styled(Details)`
  justify-content: space-between;
`;

const PlaceholderOverview = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  gap: 12px;
`;

const PlaceholderCategory = styled(Category)`
  color: #62616d;
`;

const PlaceholderProjectTitle = styled(ProjectTitle)`
  font-size: 18px;
  line-height: 24px;
`;

const ComingSoon = styled.p`
  align-self: stretch;
  color: #62616d;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

const ViewButton = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: auto;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #773bdb;

  svg {
    transition: transform 0.2s ease;
  }

  ${ProjectCard}:hover & svg {
    transform: translate(2px, -2px);
  }
`;

const Disclosure = styled.p`
  align-self: stretch;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #62616d;
`;

export const Work = () => (
  <WorkSection id="work">
    <WorkInner>
      <CollectionHeading>
        <CollectionTitle>Explore our concepts</CollectionTitle>
        <ProjectCount>03 concepts · 01 placeholder</ProjectCount>
      </CollectionHeading>

      <ProjectsGrid>
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            href="#contact"
            aria-label={`View ${project.title}`}
          >
            <Thumbnail $background={project.background}>
              <Image
                src={project.image}
                alt={project.title}
                width={768}
                height={480}
                loading="lazy"
              />
            </Thumbnail>
            <Details>
              <Category>CONCEPT PROJECT</Category>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectSummary>{project.description}</ProjectSummary>
              <ViewButton>
                View project <ArrowUpRightIcon />
              </ViewButton>
            </Details>
          </ProjectCard>
        ))}
        <PlaceholderCard>
          <PlaceholderCover>
            <PlaceholderLabel>PROJECT 04</PlaceholderLabel>
            <PlaceholderTitle>Coming next.</PlaceholderTitle>
          </PlaceholderCover>
          <PlaceholderDetails>
            <PlaceholderOverview>
              <PlaceholderCategory>PLACEHOLDER</PlaceholderCategory>
              <PlaceholderProjectTitle>Your next project</PlaceholderProjectTitle>
              <ProjectSummary>
                Reserved for a future project. Cover, name and project details to
                be added.
              </ProjectSummary>
            </PlaceholderOverview>
            <ComingSoon>Project details coming soon</ComingSoon>
          </PlaceholderDetails>
        </PlaceholderCard>
      </ProjectsGrid>

      <Disclosure>
        Aster, Pathway and Wellme are self-initiated concepts, not commissioned
        client work.
      </Disclosure>
    </WorkInner>
  </WorkSection>
);