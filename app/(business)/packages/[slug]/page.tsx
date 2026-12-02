import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styled from "styled-components";
import {
  ArrowUpRight,
  ListChecks,
  PencilRuler,
  Rocket,
  Search,
} from "lucide-react";
import { brandingPackages, packages } from "@/data/services";

const allPackages = [
  ...packages.filter((item) => item.service !== "brand-identity"),
  ...brandingPackages,
];

/* ----------------------------- Content ----------------------------- */

const packageCopy: Record<
  string,
  { category: string; story: string; preview: string }
> = {
  business: {
    category: "WEB & DIGITAL PRODUCTS",
    story: "A custom-designed website built around your brand and business goals.",
    preview: "ASTER / CUSTOM BUSINESS WEBSITE",
  },
  starter: {
    category: "WEB & DIGITAL PRODUCTS",
    story:
      "A clean, professional online presence without the cost of a fully custom build.",
    preview: "ASTER / TEMPLATE WEBSITE",
  },
  "business-plus": {
    category: "WEB & DIGITAL PRODUCTS",
    story:
      "A scalable business website with stronger content tools and more functionality.",
    preview: "ASTER / CONTENT-MANAGED WEBSITE",
  },
  "web-app": {
    category: "WEB & DIGITAL PRODUCTS",
    story:
      "A tailored web application designed around the way your team and customers work.",
    preview: "ASTER / WEB APPLICATION",
  },
  ecommerce: {
    category: "WEB & DIGITAL PRODUCTS",
    story: "A complete online store for showcasing products and accepting orders.",
    preview: "ASTER / E-COMMERCE STORE",
  },
  "brand-starter": {
    category: "DESIGN & BRANDING",
    story:
      "A focused visual foundation for new businesses that need to look professional.",
    preview: "ASTER / BRAND STARTER",
  },
  "brand-identity": {
    category: "DESIGN & BRANDING",
    story:
      "A complete visual identity for businesses ready to establish a recognizable brand.",
    preview: "ASTER / BRAND SYSTEM",
  },
  "complete-brand-system": {
    category: "DESIGN & BRANDING",
    story: "A complete brand foundation for launches, growth phases, and rebrands.",
    preview: "ASTER / COMPLETE BRAND SYSTEM",
  },
};

type FeatureGroup = { title: string; items: string[] };

/** Explicit groups for packages that have design-approved copy. */
const featureGroups: Record<string, FeatureGroup[]> = {
  starter: [
    {
      title: "Website & layout",
      items: [
        "Up to 4 pages",
        "Premium template customization",
        "Mobile-responsive design",
      ],
    },
    {
      title: "Contact & discovery",
      items: ["Contact section", "Basic on-page SEO", "Social media links"],
    },
    {
      title: "Content & revisions",
      items: ["Client-provided content", "2 revision rounds"],
    },
  ],
};

const optionalAdds = [
  { label: "WhatsApp integration", price: "10,000" },
  { label: "Booking and scheduling system", price: "100,000" },
  { label: "Newsletter subscription", price: "25,000" },
  { label: "Dark mode", price: "25,000" },
  { label: "Multi-language support", price: "80,000" },
  { label: "Custom graphics and illustrations", price: "30,000" },
];

/** Curated "other ways to move forward" per package (falls back to same service). */
const relatedIds: Record<string, string[]> = {
  starter: ["business", "brand-starter", "ecommerce"],
};

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We listen, ask questions and understand your goals, your users and the problem to solve.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Together, we define the scope, choose the right approach and map a clear path forward.",
    Icon: ListChecks,
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "We turn the plan into a thoughtful product, with your feedback at every key stage.",
    Icon: PencilRuler,
  },
  {
    number: "04",
    title: "Launch & Improve",
    description:
      "We test, launch and help you keep improving as your business and users evolve.",
    Icon: Rocket,
  },
];

/* ------------------------------ Data ------------------------------- */

export function generateStaticParams() {
  return allPackages.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = allPackages.find((entry) => entry.id === slug);
  if (!item) return { title: "Package not found" };

  return {
    title: `${item.name} | Solution Factory`,
    description: item.description,
  };
}

/* ------------------------------ Page ------------------------------- */

export default async function PackageDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = allPackages.find((entry) => entry.id === slug);
  if (!item) notFound();

  const copy = packageCopy[item.id] ?? {
    category: "WEB & DIGITAL PRODUCTS",
    story: item.description,
    preview: `ASTER / ${item.name.toUpperCase()}`,
  };

  const groups: FeatureGroup[] = featureGroups[item.id] ?? [
    { title: "Package features", items: item.features },
    {
      title: "Contact & discovery",
      items: ["Initial discovery conversation", "Goals, audience and content review"],
    },
    {
      title: "Content & revisions",
      items: ["Content requirements confirmed upfront", "Revision rounds confirmed before work begins"],
    },
  ];

  const curated = (relatedIds[item.id] ?? [])
    .map((id) => allPackages.find((entry) => entry.id === id))
    .filter((entry): entry is (typeof allPackages)[number] => Boolean(entry));

  const otherPackages = (
    curated.length > 0
      ? curated
      : allPackages.filter(
          (entry) => entry.id !== item.id && entry.service === item.service
        )
  )
    .filter((entry) => entry.id !== item.id)
    .slice(0, 3);

  return (
    <Page>
      <Breadcrumb>
        <Link href="/packages">← All packages</Link>
        <span>/</span>
        <span>{item.name}</span>
      </Breadcrumb>

      {/* Package overview */}
      <Overview>
        <ExampleColumn>
          <ExamplePreview>
            <Eyebrow>{copy.preview}</Eyebrow>

            <Concept>
              <Toolbar>
                <i />
                <i />
                <i />
                <AddressBar>Concept preview · Solution Factory</AddressBar>
              </Toolbar>
              <SiteNav>
                <strong>aster.</strong>
                <span>Studio&nbsp;&nbsp;&nbsp;&nbsp;Expertise&nbsp;&nbsp;&nbsp;&nbsp;Contact</span>
                <b />
              </SiteNav>
              <SiteHero>
                <SiteCopy>
                  <Headline>A new perspective on business.</Headline>
                  <Supporting>
                    Thoughtful solutions for the way you work and what comes next.
                  </Supporting>
                  <SiteButton>Discover the possibilities ›</SiteButton>
                </SiteCopy>
                <Illustration aria-hidden="true">
                  <Halo />
                  <Plane />
                  <Folded />
                  <Line style={{ top: 102.41 }} />
                  <Line style={{ top: 119.48 }} />
                  <Line style={{ top: 136.55 }} />
                  <Line style={{ top: 153.62 }} />
                  <Line style={{ top: 170.69 }} />
                </Illustration>
              </SiteHero>
            </Concept>
          </ExamplePreview>

          <Eyebrow>ILLUSTRATIVE CONCEPT</Eyebrow>
          <BodySmall>
            An example of the type of website this package can support. Your final
            design is shaped around your business.
          </BodySmall>
          <Caption>Concept preview only — not a commissioned client project.</Caption>
        </ExampleColumn>

        <Details>
          <Eyebrow>{copy.category}</Eyebrow>
          <Title>{item.name}</Title>
          <Lead>{copy.story}</Lead>

          <PriceRow>
            <Price>{item.priceLabel}</Price>
            <Timeline>
              {item.timeline}
              <br />
              Estimated delivery
            </Timeline>
          </PriceRow>

          <Included>
            <Eyebrow $dark>WHAT’S INCLUDED</Eyebrow>
            {groups.map((group, index) => (
              <Dropdown key={group.title} open={index === 0}>
                <summary>
                  <span>{group.title}</span>
                </summary>
                <ul>
                  {group.items.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </Dropdown>
            ))}
          </Included>

          <Actions>
            <PrimaryAction href={`/booking?service=${item.service}&package=${item.id}`}>
              View optional extras <ArrowUpRight size={16} />
            </PrimaryAction>
            <SecondaryAction href="/packages">
              Compare packages <ArrowUpRight size={16} />
            </SecondaryAction>
          </Actions>
          <Caption>
            Final pricing and delivery dates are confirmed after reviewing your
            requirements.
          </Caption>
        </Details>
      </Overview>

      {/* Optional extras */}
      <Section $bg="#F8F7FB">
        <Intro>
          <Eyebrow>TAILOR YOUR PACKAGE</Eyebrow>
          <H2>Optional extra features</H2>
          <Regular>
            Add functionality beyond the included package. Choose only what your
            business needs.
          </Regular>
        </Intro>

        <AddOnGrid>
          {optionalAdds.map((addon) => (
            <AddOnCard key={addon.label}>
              <h3>{addon.label}</h3>
              <p>From ₦{addon.price}</p>
            </AddOnCard>
          ))}
        </AddOnGrid>

        <Caption>
          Add-on prices are starting estimates. The final cost depends on
          complexity and whether the feature is already included in your package.
        </Caption>
        <Caption>
          Final pricing and delivery dates are confirmed after reviewing your
          requirements. Domain registration, hosting, paid subscriptions, and
          third-party service fees are quoted separately unless stated otherwise.
        </Caption>
      </Section>

      {/* Related packages */}
      {otherPackages.length > 0 && (
        <Section $bg="#FFFFFF">
          <Intro>
            <Eyebrow>EXPLORE YOUR OPTIONS</Eyebrow>
            <H2>Other ways to move forward</H2>
          </Intro>
          <RelatedGrid>
            {otherPackages.map((entry) => (
              <RelatedCard key={entry.id}>
                <h3>{entry.name}</h3>
                <PriceBlock>
                  <RelatedPrice $accent={!/^from/i.test(entry.priceLabel)}>
                    {entry.priceLabel}
                  </RelatedPrice>
                  <Caption>Delivery: {entry.timeline}</Caption>
                </PriceBlock>
                <OutlineLink href={`/packages/${entry.id}`}>
                  View {entry.name} <ArrowUpRight size={16} />
                </OutlineLink>
              </RelatedCard>
            ))}
          </RelatedGrid>
        </Section>
      )}

      {/* Next steps */}
      <Section $bg="#EDE7F8">
        <Intro>
          <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
          <H2>A clear path from here.</H2>
          <Regular>
            A collaborative process, from understanding your goals to delivering
            the right solution.
          </Regular>
        </Intro>
        <ProcessGrid>
          {processSteps.map(({ number, title, description, Icon }) => (
            <ProcessCard key={number}>
              <StepTop>
                <StepNumber>{number}</StepNumber>
                <Icon size={24} color="#773BDB" strokeWidth={1.7} />
              </StepTop>
              <StepContent>
                <h3>{title}</h3>
                <p>{description}</p>
              </StepContent>
            </ProcessCard>
          ))}
        </ProcessGrid>
      </Section>
    </Page>
  );
}

/* ----------------------------- Tokens ------------------------------ */
/*
  ink #111114 · muted #62616D · purple #773BDB · border #DEDAE6
  soft #F8F7FB · lavender #EDE7F8
  Font: Montserrat (loaded globally in the layout)
*/

const Page = styled.main`
  font-family: "Montserrat", sans-serif;
  color: #111114;
  background: #ffffff;

  h1, h2, h3, p, ul {
    margin: 0;
    padding: 0;
  }
`;

/* ---------------------------- Typography --------------------------- */

const Eyebrow = styled.p<{ $dark?: boolean }>`
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${({ $dark }) => ($dark ? "#111114" : "#773BDB")};
`;

const Title = styled.h1`
  font-size: 36px;
  line-height: 44px;
  font-weight: 600;
  color: #111114;

  @media (max-width: 640px) {
    font-size: 30px;
    line-height: 38px;
  }
`;

const H2 = styled.h2`
  font-size: 36px;
  line-height: 44px;
  font-weight: 600;
  color: #111114;

  @media (max-width: 640px) {
    font-size: 28px;
    line-height: 36px;
  }
`;

const Lead = styled.p`
  font-size: 16px;
  line-height: 24px;
  color: #62616d;
`;

const Regular = styled(Lead)``;

const BodySmall = styled.p`
  font-size: 14px;
  line-height: 22px;
  color: #62616d;
`;

const Caption = styled.p`
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: #62616d;
`;

/* ----------------------------- Breadcrumb -------------------------- */

const Breadcrumb = styled.nav`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  height: 100px;
  padding: 24px max(24px, calc((100% - 1200px) / 2));
  font-size: 14px;
  line-height: 22px;
  color: #62616d;

  a {
    font-weight: 600;
    line-height: 20px;
    color: #773bdb;
    text-decoration: none;
  }

  @media (max-width: 640px) {
    height: auto;
    flex-wrap: wrap;
    padding-bottom: 8px;
  }
`;

/* ------------------------------ Overview --------------------------- */

const Overview = styled.section`
  display: flex;
  align-items: flex-start;
  gap: 48px;
  padding: 16px max(24px, calc((100% - 1200px) / 2)) 64px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 40px;
  }
`;

const ExampleColumn = styled.div`
  flex: 0 1 576px;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ExamplePreview = styled.div`
  min-height: 500px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  gap: 16px;
  background: #ede7f8;
  border-radius: 16px;
`;

const Concept = styled.div`
  width: 100%;
  max-width: 528px;
  align-self: center;
  background: #111114;
  border-radius: 9.1px;
  box-shadow: 0 12.79px 38.37px rgba(17, 17, 20, 0.08);
  overflow: hidden;
`;

const Toolbar = styled.div`
  height: 29.59px;
  padding: 0 13.65px;
  display: flex;
  align-items: center;
  gap: 5.69px;
  background: #111114;

  i {
    flex: none;
    width: 5.69px;
    height: 5.69px;
    background: #dedae6;
    border-radius: 50%;
  }
`;

const AddressBar = styled.div`
  flex: 1;
  height: 13.66px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #62616d;
  border-radius: 3.41px;
  font-size: 6.83px;
  line-height: 1;
  color: #ffffff;
`;

const SiteNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15.93px 27.31px;

  strong {
    font-size: 13.65px;
    line-height: 17px;
    font-weight: 600;
    color: #ffffff;
  }

  span {
    font-size: 7.97px;
    line-height: 10px;
    color: #ffffff;
  }

  b {
    width: 54.62px;
    height: 17.07px;
    background: #773bdb;
    border-radius: 3.41px;
  }
`;

const SiteHero = styled.div`
  display: flex;
  align-items: center;
  gap: 18.21px;
  min-height: 236.69px;
  padding: 18.2px 27.31px;
`;

const SiteCopy = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13.66px;
`;

const Headline = styled.p`
  font-size: clamp(22px, 2.6vw, 33px);
  line-height: 1.1;
  font-weight: 600;
  color: #ffffff;
`;

const Supporting = styled.p`
  font-size: 9.1px;
  line-height: 1.5;
  color: #dedae6;
`;

const SiteButton = styled.span`
  padding: 7.97px 13.65px;
  background: #773bdb;
  border-radius: 4.55px;
  font-size: 9.1px;
  line-height: 11px;
  color: #ffffff;
`;

const Illustration = styled.div`
  position: relative;
  flex: none;
  width: 179.79px;
  height: 200.28px;
  overflow: hidden;
  background: #ede7f8;
  border-radius: 9.1px;

  @media (max-width: 520px) {
    display: none;
  }
`;

const Halo = styled.div`
  position: absolute;
  left: 38.69px;
  top: 22.76px;
  width: 141.1px;
  height: 141.1px;
  background: #ffffff;
  border-radius: 50%;
`;

const Plane = styled.div`
  position: absolute;
  left: 91.03px;
  top: 81.93px;
  width: 66px;
  height: 118.34px;
  background: #773bdb;
`;

const Folded = styled.div`
  position: absolute;
  left: 20.48px;
  top: 37.55px;
  width: 145.66px;
  height: 168.41px;
  background: #111114;
  clip-path: polygon(0 24%, 100% 0, 100% 100%, 0 100%);
`;

const Line = styled.div`
  position: absolute;
  left: 33px;
  width: 43.24px;
  height: 2.28px;
  background: #ede7f8;
`;

/* ------------------------------ Details ---------------------------- */

const Details = styled.div`
  flex: 1 1 0;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Price = styled.p`
  font-size: 28px;
  line-height: 36px;
  font-weight: 600;
  color: #773bdb;
`;

const Timeline = styled.p`
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  text-align: right;
  color: #62616d;
`;

const Included = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Dropdown = styled.details`
  background: #ffffff;
  border: 1px solid #dedae6;
  border-radius: 8px;

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    list-style: none;
    cursor: pointer;
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: #111114;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "+";
      color: #773bdb;
    }
  }

  &[open] summary::after {
    content: "−";
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 16px 16px;
  }

  li {
    font-size: 14px;
    line-height: 22px;
    color: #62616d;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 16px;

  @media (max-width: 520px) {
    flex-direction: column;
  }
`;

const buttonBase = `
  flex: 1;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  text-decoration: none;
`;

const PrimaryAction = styled(Link)`
  ${buttonBase}
  background: #773bdb;
  color: #ffffff;
`;

const SecondaryAction = styled(Link)`
  ${buttonBase}
  background: #ffffff;
  border: 1px solid #773bdb;
  color: #773bdb;
`;

/* ------------------------------ Sections --------------------------- */

const Section = styled.section<{ $bg: string }>`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 48px max(24px, calc((100% - 1200px) / 2));
  background: ${({ $bg }) => $bg};
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const AddOnGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const AddOnCard = styled.article`
  min-height: 116px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #dedae6;
  border-radius: 12px;

  h3 {
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: #111114;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    color: #773bdb;
  }
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const RelatedCard = styled.article`
  min-height: 256px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  background: #ffffff;
  border: 1px solid #dedae6;
  border-radius: 12px;

  h3 {
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
    color: #111114;
  }
`;

const PriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const RelatedPrice = styled.p<{ $accent: boolean }>`
  font-size: 28px;
  line-height: 36px;
  font-weight: 600;
  color: ${({ $accent }) => ($accent ? "#773bdb" : "#111114")};
`;

const OutlineLink = styled(Link)`
  ${buttonBase}
  flex: none;
  align-self: stretch;
  background: #ffffff;
  border: 1px solid #773bdb;
  color: #773bdb;
`;

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const ProcessCard = styled.article`
  min-height: 234px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: #ffffff;
  border-radius: 12px;
`;

const StepTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StepNumber = styled.span`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #773bdb;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: #ffffff;
`;

const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    font-size: 24px;
    line-height: 32px;
    font-weight: 600;
    color: #111114;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    color: #62616d;
  }
`;