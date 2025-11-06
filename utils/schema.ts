import * as z from 'zod';

export const createAndEditUserSchema = z.object({
  firstname: z.string().min(2, {
    message: 'firstname must be at least 2 characters.',
  }),
  lastname: z.string().min(2, {
    message: 'lastname must be at least 2 characters.',
  }),
  email: z.string().min(2, {
    message: 'location must be at least 2 characters.',
  }),
  phonenumber: z.string().min(2, {
    message: 'phonenumber must be at least 2 characters.',
  }),
  
});

export type CreateAndEditUserType = z.infer<typeof createAndEditUserSchema>;


export const createAndEditTVSchema = z.object({

  tvYear: z.string().min(2, {
    message: 'Year must be at least 2 characters.',
  }),
  tvStatus: z.boolean()
  
});

export type CreateAndEditTVType = z.infer<typeof createAndEditTVSchema>;



export const uploadSchema = z.object({
  userId: z.string().min(0, "Name must be at least 2 characters"),
  image: z
    .any()
    .refine(
      (files) => files instanceof FileList && files.length > 0,
      "Image file is required"
    ),
});

export type UploadSchemaType = z.infer<typeof uploadSchema>;




export const createAndEditStorySchema = z.object({

  myStory: z.string().min(2, {
    message: 'Story must be at least 2 characters.',
  })
  
});

export type CreateAndEditStoryType = z.infer<typeof createAndEditStorySchema>;







export const createAndEditEntrySchema = z.object({

  firstname: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  lastname: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  email: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  phonenumber: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  tvYear: z.string().min(2, {
    message: 'Story must be at least 2 characters.',
  }),

  tvStatus: z.boolean(),

   imageUrl: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  myStory: z.string().min(0, {
    message: 'Story must be at least 2 characters.',
  }),

  familyPoint: z.int().min(0, {
    message: 'Id must be at least 2 characters.',
  }),

  nostalgicPoint: z.int().min(0, {
    message: 'Id must be at least 2 characters.',
  }),

  emotionalPoint: z.int().min(0, {
    message: 'Id must be at least 2 characters.',
  }),

  totalPoint: z.int().min(0, {
    message: 'Id must be at least 2 characters.',
  }),

  feedback: z.string().min(0, {
    message: 'Id must be at least 2 characters.',
  }),
  
});

export type CreateAndEditEntryType = z.infer<typeof createAndEditEntrySchema>;