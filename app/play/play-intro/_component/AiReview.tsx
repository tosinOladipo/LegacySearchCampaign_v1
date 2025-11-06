"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form } from "@/components/ui/form";
import {
  createAndEditEntrySchema,
  CreateAndEditEntryType,
  createAndEditTVSchema,
  CreateAndEditTVType,
} from "@/utils/schema";
import { RootState } from "@/app/store/store";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { aiFeebackType } from "@/utils/types";
import { Button } from "@/components/ui/button";
import { useEntryForm } from "@/utils/custom-hooks/entryCustomHook";
import Image from "next/image";
import aiBot from "@/public/ai-agent.png";
import { Loader, LoaderCircle } from "lucide-react";

const AiReview = () => {
  const { success, error, submitEntryForm } = useEntryForm();

  const [loading, setLoading] = useState(true);
  const [aiFeedback, setAiFeedback] = useState<aiFeebackType | null>(null);

  const { user } = useSelector((state: RootState) => state.user);
  const { tv } = useSelector((state: RootState) => state.tv);
  const { tvUpload } = useSelector((state: RootState) => state.upload);
  const { quiz } = useSelector((state: RootState) => state.quiz);
  const { story } = useSelector((state: RootState) => state.story);

  const form = useForm<z.infer<typeof createAndEditEntrySchema>>({
    resolver: zodResolver(createAndEditEntrySchema),
    defaultValues: {
      firstname: user?.firstname ?? "",
      lastname: user?.lastname ?? "",
      email: user?.email ?? "",
      phonenumber: user?.phonenumber ?? "",
      tvYear: tv?.tvYear ?? "",
      tvStatus: tv?.tvStatus ?? false,
      imageUrl: tvUpload ?? "",
      myStory: story?.myStory ?? "",
      familyPoint: 0,
      nostalgicPoint: 0,
      emotionalPoint: 0,
      totalPoint: 0,
      feedback: "",
    },
  });

  const aiInput = {
    tvYear: tv?.tvYear,
    tvStatus: tv?.tvStatus,
    question: quiz?.question,
    correctAnswer: quiz?.correctAnswer,
    selectedAnswer: quiz?.selectedAnswer,
    myStory: story?.myStory,
  };

  const GenerateAIscore = async () => {
    setLoading(true);
    try {
      const result = await axios.post("/api/ai-model", aiInput);
      const content = result?.data?.content;

      const cleaned = content.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setAiFeedback(parsed);
    } catch (error) {
      toast("Server Error, Try Again");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GenerateAIscore();
  }, []);

  // ✅ update form values when AI result arrives
  useEffect(() => {
    if (aiFeedback) {
      form.reset({
        ...form.getValues(),
        familyPoint: aiFeedback.storyPoints.familyMomentsPoint,
        nostalgicPoint: aiFeedback.storyPoints.nostalgicShowsPoint,
        emotionalPoint: aiFeedback.storyPoints.emotionalImpactPoint,
        totalPoint: aiFeedback.totalPoints,
        feedback: aiFeedback.feedback,
      });
    }
  }, [aiFeedback, form]);

  const onSubmit = async (values: CreateAndEditEntryType) => {
    await submitEntryForm(values);
  };

  return (
    <section className="w-full flex flex-col gap-4 items-center justify-center">
      <Image src="/ai-agent.png" alt="LG ai agent" width={150} height={150} />
      {loading && (
        <div className="flex gap-3">
          <LoaderCircle />
          <p>
            Thank you for sharing your story, our AI is currently reviewing your
            entry
          </p>
        </div>
      )}

      {!loading && aiFeedback && (
        <section className="flex flex-col gap-4">
          <p className="p-5 bg-gray-700 text-white">{aiFeedback.feedback}</p>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-2 gap-3"
            >
              <div className="col-span-2">
                <Button type="submit" className="w-full py-6 capitalize font-bold cursor-pointer">
                  Submit Your Entry
                </Button>
              </div>
            </form>
          </Form>
        </section>
      )}
    </section>
  );
};

export default AiReview;
