"use client";
import React, { useEffect, useState } from "react";
import { quizResult } from "@/app/store/slice/quizSlice";
import { useDispatch } from "react-redux";
import { increment } from "@/app/store/slice/progressSlice";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

type QuizOptionType = {
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
};

type OptionAnswerTyper = {
  options: QuizOptionType[];
  answer: string;
  question: string;
};

const QuizOptions = ({ question, options, answer }: OptionAnswerTyper) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [showBox, setShowBox] = useState(true);

  const dispatch = useDispatch();

  useEffect(() => {
    if (timeLeft <= 0) {
      setShowBox(false);

      const quizInput = {
        question: question,
        selectedAnswer: "",
        correctAnswer: answer,
      };
      dispatch(quizResult(quizInput));
      dispatch(increment());

      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleClick = (opt: string) => {
    const quizInput = {
      question: question,
      selectedAnswer: opt,
      correctAnswer: answer,
    };

    dispatch(quizResult(quizInput));
    dispatch(increment());
  };

  return (
    <section className="flex flex-col gap-6">

      <div className="flex flex-col gap-2">
        <Clock className="mx-auto"/>
        <p className="text-center"><strong>{timeLeft}</strong> seconds</p>
      </div>

      <article>
        {options.map((opt, i) => (
          <div key={i} className="grid grid-cols-2 gap-3">
            <Button onClick={() => handleClick(opt.optionA)} className="col-span-1 py-6 bg-gray-200 text-black font-bold cursor-pointer hover:text-white">
              {opt.optionA}
            </Button>
            <Button onClick={() => handleClick(opt.optionB)} className="col-span-1 py-6 bg-gray-200 text-black font-bold cursor-pointer hover:text-white">
              {opt.optionB}
            </Button>
            <Button onClick={() => handleClick(opt.optionC)} className="col-span-1 py-6 bg-gray-200 text-black font-bold cursor-pointer hover:text-white">
              {opt.optionC}
            </Button>
            <Button onClick={() => handleClick(opt.optionD)} className="col-span-1 py-6 bg-gray-200 text-black font-bold cursor-pointer hover:text-white">
              {opt.optionD}
            </Button>
          </div>
        ))}
      </article>

    </section>
  );
};

export default QuizOptions;
