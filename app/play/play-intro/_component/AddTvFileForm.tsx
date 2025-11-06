"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadSchema, UploadSchemaType } from "@/utils/schema";
import { useTVForm } from "@/utils/custom-hooks/tvCustomHook";
import { useDispatch } from "react-redux";
import { uploadResult } from "@/app/store/slice/uploadSlice";
import { increment } from "@/app/store/slice/progressSlice";
import FormProgress from "../../_component/FormProgress";
import { TvIcon } from "lucide-react";

const AddTvFileForm = () => {

  const dispatch = useDispatch()

  const [preview, setPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UploadSchemaType>({
    resolver: zodResolver(uploadSchema),
  });

  const onSubmit = async (data: UploadSchemaType) => {
    const formData = new FormData();
    formData.append("userId", "1234");
    formData.append("image", data.image[0]);

    const res = await fetch("/api/image-upload", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();

    if (!result?.success) return;


    if (!result?.imageUrl) {
      console.error("No image URL returned");
      return;
    }
    dispatch(uploadResult(result?.imageUrl))
    dispatch(increment())
  };

  return (
    <div className="flex flex-col gap-4">

    <FormProgress step="Step 3 : Upload Your LG TV" formInfo="Please enter your TV information to help us validate your submission and move to the next step." />


      <form className="py-10 bg-gray-800 text-center rounded-2xl border-2 border-dotted" onSubmit={handleSubmit(onSubmit)}>

        <article className="flex flex-col gap-3">
          <label className="mx-auto"><TvIcon/></label>
          <input
          className="w-[50%] mx-auto"
            type="file"
            {...register("image")}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setPreview(URL.createObjectURL(file));
              }
            }}
          />
          {preview && <img src={preview} alt="preview" width={100} />}
          {errors.image?.message && <p>{String(errors.image.message)}</p>}
        </article>

        <button className="border-blue-500 px-7 py-3 rounded-lg my-4 text-lg font-bold bg-blue-300" type="submit">
          UPLOAD
        </button>
      </form>
    </div>
  );
};

export default AddTvFileForm;
