import Goldstar from "@/app/components/TvEra/Goldstar";
import { TvEra } from "@/utils/data/tv";
import React from "react";

const TvItem = ({ tvImg, year, tvType, tvDesc, tvBrand }: TvEra) => {
  return (
    <div className="flex flex-col bg-gray-800 rounded-lg">
      <div className="absolute w-[350px] h-[150px]">
        <h1 className="text-3xl text-black font-bold pt-[95px] 2xl:pt-[55px] p-4">{year}</h1>
      </div>
      <img src={tvImg} className="rounded-t-lg" />
      <article className="flex flex-col gap-3 p-4 pb-4">
        <h3 className="text-md font-bold">{tvType}</h3>
        <p className="text-xs">{tvDesc}</p>
        <div className="flex gap-2">
          {tvBrand.map((brand) => {
            return (
              <Goldstar
                key={brand.tvModelName}
                tvModelName={brand.tvModelName}
              />
            );
          })}
        </div>
      </article>
    </div>
  );
};

export default TvItem;
