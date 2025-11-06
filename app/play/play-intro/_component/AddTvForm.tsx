"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { years } from "@/utils/data/tv";
import {
  CustomFormYearSelect,
  CustomFormSwitch,
} from "@/components/form/FormComponents";
import { Form } from "@/components/ui/form";
import { createAndEditTVSchema, CreateAndEditTVType } from "@/utils/schema";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { tvResult } from "@/app/store/slice/tvSlice";
import { increment } from "@/app/store/slice/progressSlice";
import FormProgress from "../../_component/FormProgress";



const AddTvForm = () => {

  const dispatch = useDispatch()

  // 1. Define your form.
  const form = useForm<z.infer<typeof createAndEditTVSchema>>({
    resolver: zodResolver(createAndEditTVSchema),
    defaultValues: {
      tvYear: "",
      tvStatus: false,
    },
  });


  const onSubmit = async (values: CreateAndEditTVType) => {
      dispatch(tvResult(values))
      dispatch(increment())
    };
  
  return (
    <div className="flex flex-col gap-4">

      <FormProgress step="Step 2 : Your TV Details" formInfo="Please enter your TV information to help us validate your submission and move to the next step." />

      <Form {...form}>
        <form 
        onSubmit={form.handleSubmit(onSubmit)}
        
        className="grid grid-cols-2 gap-6">

          {/* Tv Year */}
          <CustomFormYearSelect
            name="tvYear"
            control={form.control}
            labelText="Select Your LG TV Year"
            items={Object.values(years)}
            className="col-span-2 border-0 bg-blue-50 py-6"
          />

          {/* Tv Status */}
          <CustomFormSwitch
            name="tvStatus"
            labelText="Is Your LG TV Still Workking"
            desc="Switch on the button, if the uploaded TV is working"
            control={form.control}
            className="col-span-2 bg-gray-800 text-gray-300 border-0"
          />

          <div className="col-span-2">
            <Button type="submit" className="w-full py-6 capitalize font-bold text-lg">
              Next
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddTvForm;
