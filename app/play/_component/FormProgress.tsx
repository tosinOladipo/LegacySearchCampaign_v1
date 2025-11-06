'use client'
import React from "react";
import { Progress } from "@/components/ui/progress";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";


type FormProgressType = {
  step: string;
  formInfo: string
}

const FormProgress = ({step, formInfo} : FormProgressType) => {

const { progress } = useSelector((state: RootState) => state.progress);

  return (
    <div className="flex flex-col gap-6 pb-7">
      <h1 className="text-2xl font-extrabold">{step}</h1>
      <Progress value={progress} className="bg-cyan-600 text-white"/>
      <p className="text-lg text-gray-500">{formInfo}</p>
    </div>
  );
};

export default FormProgress;
