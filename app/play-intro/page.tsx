import Container from "@/components/global/Container";
import { Button } from "@/components/ui/button";
import React from "react";

const page = () => {
  return (
    <section className="w-full h-screen gradient-bg flex items-center">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-center capitalize">
          Are you ready?
        </h1>
        <div className="p-5 bg-white text-lg font-medium rounded-2xl w-[65%] mx-auto flex flex-col gap-5 text-center">
          <p>
            Before you begin, please make sure you’ve carefully read the
            participation guidelines. Your entry must meet all requirements,
            including photo, video, story length, to qualify
          </p>
          <p className="italic text-gray-500">
            All valid entries will be reviewed by AI for the LG Legacy Challenge
          </p>
        </div>
        <article className="w-[65%] mx-auto flex justify-center">
          <div className="flex gap-2 w-auto">
            <Button className="capitalize">How to play</Button>
            <Button className="capitalize">Proceed</Button>
          </div>
        </article>
      </Container>
    </section>
  );
};

export default page;
