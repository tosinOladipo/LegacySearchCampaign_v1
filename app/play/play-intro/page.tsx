"use client";
import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";

import FormProgress from "../_component/FormProgress";
import AddUserForm from "./_component/AddUserForm";
import AddTvForm from "./_component/AddTvForm";
import AddStoryForm from "./_component/AddStoryForm";
import Congratulations from "./_component/Congratulations";
import AddTvFileForm from "./_component/AddTvFileForm";
import LgQuiz from "./_component/LgQuiz";
import AiReview from "./_component/AiReview";

const page = () => {
  const { progress } = useSelector((state: RootState) => state.progress);

  if (progress == 20) {
   return <div className="flex flex-col gap-6">
      <AddUserForm />
    </div>
  }

  else if (progress == 40) {
    return <div className="flex flex-col gap-6">
      <AddTvForm/>
    </div>
  }


  else if (progress == 60) {
    return <div className="flex flex-col gap-6">
      <AddTvFileForm/>
    </div>
  }

  else if (progress == 80) {
    return <div className="flex flex-col gap-6">
      <LgQuiz/>
    </div>
  }

  else if (progress == 100) {
    return <div className="flex flex-col gap-6">
       <AddStoryForm/>
    </div>
  }


  else {
    return <div className="w-full flex flex-col gap-6">
      <AiReview/>
    </div>
  }


};

export default page;
