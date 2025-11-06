"use client";

import { questions } from "@/utils/data/quiz";
import React, { useEffect, useState } from "react";
import QuizOptions from "./QuizOptions";
import FormProgress from "../../_component/FormProgress";

const LgQuiz = () => {

  const [randomQuestion, setRandomQuestion] = useState(questions[0]); // stable default

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    setRandomQuestion(questions[randomIndex]);
  }, []);


  return (
    <section className="flex flex-col gap-4">
          <FormProgress step="Step 4 : LG TV Story Trivia" formInfo="Please enter your TV information to help us validate your submission and move to the next step." />

          <p className="py-5 text-lg text-center bg-gray-700 rounded-md font-bold">{randomQuestion.question}</p>
          <QuizOptions
            question={randomQuestion.question}
            options={randomQuestion.options}
            answer={randomQuestion.answer}
          />
    </section>
  );
};

export default LgQuiz;
