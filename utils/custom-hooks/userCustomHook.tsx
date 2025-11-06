'use client'

import { createAndEditUserSchema, CreateAndEditUserType } from "@/utils/schema";
import { AnswerType, UserType } from "@/utils/types";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner"
import { increment } from "@/app/store/slice/progressSlice"
import { profile } from "@/app/store/slice/userSlice";
import { createUserAction } from "../actions/users/action";

export function useUserForm() {

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserType | null>(null);

  const  dispatch = useDispatch();

  const submitUserForm = async (values: CreateAndEditUserType) => {
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const answer = await createUserAction(values);

        if (!answer) {
    throw new Error("User creation failed — no data returned.");
  }

      dispatch(profile(answer))
      dispatch(increment())
      setSuccess("User created successfully!");
      toast("User created",{
        description: "You can now Upload your TV"
      })
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      toast(error, {
            description: "Unable to create user",
          })
      console.error(err);
    } finally {
      setLoading(false);
    }
  };



    return {
    user,
    loading,
    success,
    error,
    submitUserForm,
  }
}