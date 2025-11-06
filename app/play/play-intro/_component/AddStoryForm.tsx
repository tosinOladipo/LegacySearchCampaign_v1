"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  createAndEditStorySchema,
  CreateAndEditStoryType,
} from "@/utils/schema";
import { CustomFormTextArea } from "@/components/form/FormComponents";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { useStoryForm } from "@/utils/custom-hooks/storyCustomHook";
import { storyResult } from "@/app/store/slice/storySlice";
import { increment } from "@/app/store/slice/progressSlice";
import FormProgress from "../../_component/FormProgress";

const AddStoryForm = () => {

  const dispatch = useDispatch()

  // 1. Define your form.
  const form = useForm<z.infer<typeof createAndEditStorySchema>>({
    resolver: zodResolver(createAndEditStorySchema),
    defaultValues: {
      myStory: "",
    },
  });

  const onSubmit = async (values: CreateAndEditStoryType) => {
    dispatch(storyResult(values))
    dispatch(increment())
  };

  return (
    <div className="flex flex-col gap-4">

    <FormProgress step="Step 5 : Share Your LG TV Story" formInfo="Please enter your TV information to help us validate your submission and move to the next step." />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-3"
        >
          <div className="col-span-2">
            <CustomFormTextArea
              name="myStory"
              labelText="Type Your LG Story"
              control={form.control}
              className="border-0 bg-blue-50 py-6"
            />
          </div>

          <div className="col-span-2">
            <Button type="submit" className="w-full py-6 capitalize bg-gray-800 text-lg font-bold">
              Sumbit
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddStoryForm;
