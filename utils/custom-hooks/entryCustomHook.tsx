'use client'

import { CreateAndEditEntryType } from "@/utils/schema";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner"
import { storyResult } from "@/app/store/slice/storySlice";
import { reset } from "@/app/store/slice/progressSlice";
import { createEntryAction } from "../actions/entry/action";

export function useEntryForm() {

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const  dispatch = useDispatch();

  const submitEntryForm = async (values: CreateAndEditEntryType) => {
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      await createEntryAction(values);
      dispatch(reset())
      setSuccess("Entry submitted successfully!");
      toast("User created",{
        description: "You can now Upload your TV"
      })
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      toast(error, {
            description: "Unable to submit entry",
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
    submitEntryForm,
  }
}