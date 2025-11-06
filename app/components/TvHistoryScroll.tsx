import React from "react";
import Goldstar from "./TvEra/Goldstar";
import Container from "@/components/global/Container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TvItem from "@/components/global/TvItem";
import GoldStarTv from "@/public/tvs/tv1.png"
import {tvs} from "@/utils/data/tv";


const TvHistoryScroll = () => {
  return (
      <Container className="py-10 flex flex-col mt-5">
      <h1 className="text-4xl font-extrabold tracking-tight text-center">
        Journey Through TV History
      </h1>
      <p className="text-center py-4">Select the decade that matches your LG TV to begin your nostalgic journey</p>

      <section className="w-full mt-10 grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-7">
        {tvs.map((tv) => {
          return (
            <TvItem key={tv.year} tvImg={tv.tvImg} year={tv.year} tvType={tv.tvType} tvDesc={tv.tvDesc} tvBrand={tv.tvBrand}/>
          )
        })}
      </section>
    </Container>    
  );
};

export default TvHistoryScroll;
