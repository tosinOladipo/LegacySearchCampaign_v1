'use client'
import React from "react";
import { Button } from "@/components/ui/button";
import Container from "./Container";
import TvScreen from "@/public/video/tv-screen.png";
import Image from "next/image";
import { Play } from "lucide-react";
import TvHistoryScroll from "@/app/components/TvHistoryScroll";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const StoryVideoBanner = () => {
  return (
    <section className="w-full h-[60vh] md:h-screen home-section pt-[10%] ">
      <Container>
        <article className="flex flex-col gap-10 justify-center items-center py-5">
          <span className="font-black text-black text-8xl text-center">
            How old is your LG TV?
          </span>
          <p className=" w-full md:w-3xl text-center text-4xl leading-12 font-bold">
            Join the hunt for the oldest LG TV and stand a chance to win BIG!
          </p>
          <div className="mb-7">
            <Dialog>
  <DialogTrigger asChild>
    <Button
      variant="outline"
      className="w-[200px] rounded-4xl bg-black font-bold text-white py-7 border-0"
    >
      PLAY NOW
    </Button>
  </DialogTrigger>

  <DialogContent className="sm:max-w-[600px] z-[9999]">
    <DialogHeader>
      <DialogTitle>LG LEGACY TVC</DialogTitle>
      <DialogDescription>
        Watch the LG Legacy campaign story below.
      </DialogDescription>
    </DialogHeader>

    <div className="relative w-full h-[250px] md:h-[350px] mt-4">
      <iframe
        className="w-full h-full rounded-xl"
        src="https://www.youtube.com/embed/0vDuNthpWqc"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>

    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Close</Button>
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
          </div>
        </article>

        <div className="relative">
          <article className="absolute w-full h-full flex justify-center items-center">
            <div className=" flex flex-col gap-3 w-[50%] text-white">
              <h2 className="text-4xl font-bold tracking-tight text-center capitalize">
                Watch the LG legacy story
              </h2>
              <p className="hidden md:block text-lg w-[100%] text-center">
                The LG Heritage Story is not just a film, it’s a celebration of
                how LG has lived in our homes, our hearts, and our histories
              </p>
              <Button size="icon" className="bg-red-500 mx-auto">
                <Play />
              </Button>
            </div>
          </article>
          <Image
            src={TvScreen}
            width={1500}
            height={500}
            alt="lg tv story"
            className="rounded-4xl border-6 border-gray-600"
          />
        </div>
      </Container>

      <TvHistoryScroll />
    </section>
  );
};

export default StoryVideoBanner;
