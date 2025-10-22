import PageHeader from "@/components/global/PageHeader";
import React from "react";

import Container from "@/components/global/Container";
import AccordionContentSection from "./_component/AccordionContentSection";
import TvHistoryScroll from "../components/TvHistoryScroll";

const Page = () => {
  const title = "HOW TO PARTICIPATE";
  const copy =
    "Think your old LG TV has a story to tell? Here’s your chance to show it off and win a brand-new LG AI TV. Follow the simple steps below to join the LG Legacy Challenge and celebrate Life’s Good Through Time.";

  return (
    <section className="flex flex-col">
      <PageHeader pageTitle={title} pageCopy={copy} />
      <Container className="py-5">
        <AccordionContentSection/>
      </Container>
      <TvHistoryScroll/>
    </section>
  );
};

export default Page;
