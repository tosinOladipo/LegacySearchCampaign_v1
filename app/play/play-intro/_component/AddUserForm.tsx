"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { createAndEditUserSchema, CreateAndEditUserType } from "@/utils/schema";
import { CustomFormField } from "@/components/form/FormComponents";
import { useDispatch } from "react-redux";
import { profile } from "@/app/store/slice/userSlice";
import { increment } from "@/app/store/slice/progressSlice";
import FormProgress from "../../_component/FormProgress";


const AddUserForm = () => {

  const dispatch = useDispatch()
  

  // 1. Define your form.
  const form = useForm<z.infer<typeof createAndEditUserSchema>>({
    resolver: zodResolver(createAndEditUserSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      phonenumber: "",
    },
  });

  const onSubmit = async (values: CreateAndEditUserType) => {
    dispatch(profile(values))
    dispatch(increment())
  };
 
  return (
    <div className="flex flex-col gap-6">

      <FormProgress step="Step 1 : Personal Information" formInfo="Please provide your personal details to help us set up your account and tailor your experience." />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-4"
        >
          <div className="col-span-1">
            <CustomFormField
              name="firstname"
              labelText="Firstname"
              control={form.control}
              className="border-0 bg-blue-50 py-6"
            />
          </div>
          <div className="col-span-1">
            <CustomFormField
              name="lastname"
              labelText="Lastname"
              control={form.control}
              className="border-0 bg-blue-50 py-6"
            />
          </div>
          <div className="col-span-1">
            <CustomFormField
              name="email"
              labelText="Email"
              control={form.control}
              className="border-0 bg-blue-50 py-6"
            />
          </div>
          <div className="col-span-1">
            <CustomFormField
              name="phonenumber"
              labelText="Phone Number"
              control={form.control}
              className="border-0 bg-blue-50 py-6"
            />
          </div>

          <div className="col-span-2">
            <Button type="submit" className="w-full py-6 capitalize bg-gray-900 text-lg font-extrabold">
              Next
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddUserForm;
