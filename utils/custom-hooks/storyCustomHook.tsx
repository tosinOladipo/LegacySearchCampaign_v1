'use client'

import { CreateAndEditStoryType, createAndEditUserSchema, CreateAndEditUserType } from "@/utils/schema";
import { AnswerType, UserType } from "@/utils/types";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner"
import { increment } from "@/app/store/slice/progressSlice"
import { createUserAction } from "../actions/users/action";
import { storyResult } from "@/app/store/slice/storySlice";
import { createStoryAction } from "../actions/story/action";

export function useStoryForm() {

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const  dispatch = useDispatch();

  const submitStoryForm = async (values: CreateAndEditStoryType) => {
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      await createStoryAction(values);

      dispatch(storyResult(values))
      dispatch(increment())
      setSuccess("Story created successfully!");
      toast("User created",{
        description: "You can now Upload your TV"
      })
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      toast(error, {
            description: "Unable to create Story",
          })
      console.error(err);
    } finally {
      setLoading(false);
    }
  };



    return {
    loading,
    success,
    error,
    submitStoryForm,
  }
}