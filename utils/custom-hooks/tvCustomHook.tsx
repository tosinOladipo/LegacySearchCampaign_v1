'use client'

import { CreateAndEditTVType,} from "@/utils/schema";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner"
import { createTvAction, uploadTvAction } from "../actions/tvs/action";
import { tvResult } from "@/app/store/slice/tvSlice";
import { increment } from "@/app/store/slice/progressSlice";

export function useTVForm() {

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const  dispatch = useDispatch();


  const submitTVForm = async (values: CreateAndEditTVType) => {

    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      await createTvAction(values);

      dispatch(tvResult(values))
      dispatch(increment())
      setSuccess("TV created successfully!");
      toast("TV created",{
        description: "You can now write your story"
      })
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      toast(error, {
            description: "Unable to create tv",
          })
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


    const submitTvUploadForm = async (userId: string, imageUrl: string) => {

    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      await uploadTvAction(userId, imageUrl);

      dispatch(increment())
      setSuccess("TV created successfully!");
      toast("TV Uploaded",{
        description: "You can now write your story"
      })
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      toast(error, {
            description: "Unable to create tv",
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
    submitTVForm,
    submitTvUploadForm
  }
}