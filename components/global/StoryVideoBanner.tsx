import React from "react";
import { Button } from "@/components/ui/button";
import Container from "./Container";
import TvScreen from "@/public/video/tv-screen.png"
import Image from "next/image";
import { Icon, Play } from "lucide-react";
import TvHistoryScroll from "@/app/components/TvHistoryScroll";


const StoryVideoBanner = () => {
  return (
    <section className="w-full h-[60vh] md:h-screen home-section pt-[10%] ">
      <Container>
        <article className="flex flex-col gap-10 justify-center items-center py-5">
          <h1 className="text-4xl md:text-7xl text-center font-extrabold tracking-tighter">
            How long has your LG been part of your story?
          </h1>
          <p className="text-lg w-full md:w-3xl text-center">
            The LG Heritage Story is not just a film, it’s a celebration of how
            LG has lived in our homes, our hearts, and our histories
          </p>
          <div>
            <Button variant="outline">Click me</Button>
          </div>
        </article>

        <div className="relative">
            <article className="absolute w-full h-full flex justify-center items-center">
              <div className=" flex flex-col gap-3 w-[50%] text-white">
                <h2 className="text-4xl font-bold tracking-tight text-center">Join the LG story</h2>
                <p className="hidden md:block text-lg w-[100%] text-center">
            The LG Heritage Story is not just a film, it’s a celebration of how
            LG has lived in our homes, our hearts, and our histories
          </p>
                <Button size="icon" className="bg-red-500 mx-auto"><Play/></Button>
              </div>
            </article>
            <Image src={TvScreen} width={1500} height={500} alt="lg tv story" className="rounded-4xl border-6 border-gray-600"/>
        </div>


      </Container>

      <TvHistoryScroll/>
    </section>
  );
};

export default StoryVideoBanner;
