import { Control } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { TvYearType } from "@/utils/data/tv";
import { Label } from "../ui/label";
import { UploadCloud } from "lucide-react";


type CustomFormFieldProps = {
  name: string;
  labelText?: string;
  control: Control<any>;
  className?: string;
};



export function CustomFormHiddenField({ name, control, labelText, className }: CustomFormFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize">{labelText}</FormLabel>
          <FormControl>
            <Input {...field} className={cn(className)} hidden/>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export function CustomFormField({ name, control, labelText, className }: CustomFormFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize font-bold">{labelText}</FormLabel>
          <FormControl>
            <Input {...field} className={cn(className)} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}


type CustomFormImageProps = {
  name: string;
  labelText?: string;
  control: Control<any>;
  className?: string;
};


export function CustomFormImage({ name, control, labelText, className }: CustomFormImageProps) {  
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize">{labelText}</FormLabel>
          <FormControl className="w-full h-40 rounded-lg bg-blue-50 text-black flex flex-col items-center justify-center">
            <div className="flex flex-col gap-3">
              <UploadCloud />
              <h1>Upload TV image</h1>
              <Input
                type="file"
                accept="image/*"
                className={cn('w-auto text-center text-transparent', className)}
                // ✅ Handle file manually, don't spread ...field
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  field.onChange(file || undefined);
                }}
                // ✅ Remove value entirely — file inputs can’t be controlled
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}


type CustomFormVideoProps = {
  name: string;
  labelText?: string;
  control: Control<any>;
  className?: string;
};


export function CustomFormVideo({ name, control, labelText, className }: CustomFormVideoProps) {  
  return (

    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize">{labelText}</FormLabel>
          <FormControl className="w-full h-40 rounded-lg bg-blue-50 text-black flex flex-col items-center justify-center">
            <div className="flex flex-col gap-3">
              <UploadCloud />
              <h1>Upload TV video</h1>
              <Input {...field} className={cn('w-auto text-center text-transparent',className)} type="file" accept='video/*' />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}




type CustomFormSwitchProps = {
  name: string;
  labelText?: string;
  control: Control<any>;
  desc: string;
  className?: string
};

export function CustomFormSwitch({
  name,
  labelText,
  control,
  desc,
  className
}: CustomFormSwitchProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn("flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm",className)}>
          <div className="space-y-2">
            <FormLabel className="font-bold">{labelText}</FormLabel>
            <FormDescription className="text-xs">{desc}</FormDescription>
          </div>
          <FormControl>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          </FormControl>
        </FormItem>
      )}
    />
  );
}


type CustomFormTextAreaProps = {
  name: string;
  labelText?: string;
  control: Control<any>;
  message?: string;
  placeholder?: string;
  className?: string;
}

export function CustomFormTextArea({
  name,
  labelText,
  control,
  className,
  placeholder,
  message
} : CustomFormTextAreaProps) {
  return (
    <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{labelText}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={placeholder}
                  className={cn("min-h-52",className)}
                  {...field}
                />
              </FormControl>
              <FormDescription>
               {message}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
  )
}



type CustomFormYearSelectProps = {
  name: string;
  control: Control<any>;
  items: TvYearType[];
  labelText?: string;
  className?: string
};


export function CustomFormYearSelect({
  name,
  control,
  items,
  labelText,
  className
}: CustomFormYearSelectProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize font-bold">{labelText || name}</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger className={cn("w-full",className)}>
                <SelectValue />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {items.map((item) => {
                return (
                  <SelectItem key={item.modelYear} value={item.modelYear}>
                    {item.modelYear}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}


type CustomFormSelectProps = {
  name: string;
  control: Control<any>;
  items: string[];
  labelText?: string;
  className?: string;
};


export function CustomFormSelect({
  name,
  control,
  items,
  labelText,
  className

}: CustomFormSelectProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="capitalize">{labelText || name}</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger className={cn("w-full",className)}>
                <SelectValue />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {items.map((item) => {
                return (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
export default CustomFormSelect;



