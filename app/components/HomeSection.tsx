"use client";
import React from "react";
import { motion } from "motion/react";
import { LampContainer } from "@/components/ui/lamp";
import { Container } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import TvScreen from "@/public/video/tv-screen.png";
import { Icon, Play } from "lucide-react";

const HomeSection = () => {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        <span className="font-extrabold text-white">
          Join the hunt to search for <br /> the oldest LG TV
        </span>


        <Container>
          <div className="relative">
            <article className="absolute w-full h-full flex justify-center items-center">
              <div className=" flex flex-col gap-3 w-[50%] text-white">
                <h2 className="text-4xl font-bold tracking-tight text-center">
                  Join the LG story
                </h2>
                <p className="hidden md:block text-lg w-[100%] text-center">
                  The LG Heritage Story is not just a film, it’s a celebration
                  of how LG has lived in our homes, our hearts, and our
                  histories
                </p>
                <Button size="icon" className="bg-red-500 mx-auto">
                  <Play />
                </Button>
              </div>
            </article>
            <Image
              src="/video/tv-screen.png"
              alt="TV Screen"
              width={500}
              height={300}
            />
          </div>
        </Container>
      </motion.h1>
    </LampContainer>
  );
};

export default HomeSection;
