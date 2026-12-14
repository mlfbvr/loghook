"use client";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CatchSchema } from "@/data/schema";
import FormInput from "@/components/ui/input";
import { saveCatch } from "@/actions/catches.actions";

interface CatchFormData {
  species: string;
  length: number;
  weight: number;
  caughtBy?: string;
  location: string;
  released: boolean;
  dateCaught: string;
  bait?: string;
  lure?: string;
}
const NewCatchPage = () => {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<CatchFormData>({
    mode: "all",
    resolver: zodResolver(CatchSchema),
  });

  useEffect(() => {
    // Get the location from the browser's geolocation API
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setValue("location", `${latitude}, ${longitude}`);
        },
        (error) => {
          console.info("Error getting location:", error.toString());
        },
      );
    } else {
      console.info("Geolocation is not supported by this browser.");
    }
  }, [setValue]);

  const onSubmit = async (data: CatchFormData) => {
    console.log("Form data to submit:", data);
    try {
      await saveCatch(data);
      reset();
    } catch (error) {
      console.error("[page] Error saving catch:", error);
      setError("root", {
        message: "Unable to save catch. Please try again later.",
      });
    }
  };
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-2xl font-bold">New Catch</h1>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full"
          method="POST"
        >
          <div className="mb-4 w-full">
            <label
              htmlFor="species"
              className="block text-gray-700 font-bold mb-2"
            >
              Species
            </label>
            <Controller
              name="species"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <FormInput
                  {...field}
                  id="species"
                  placeholder="Enter species"
                />
              )}
            />
            <p>{errors.species?.message}</p>
          </div>
          <div className="mb-4 w-full">
            <label
              htmlFor="locationLatitude"
              className="block text-gray-700 font-bold mb-2"
            >
              Location
            </label>
            <Controller
              name="location"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <FormInput {...field} id="location" type="text" readOnly />
              )}
            />
            <p>{errors.location?.message}</p>
          </div>
          <div className="flex flex-row gap-4">
            <div className="mb-4 w-full">
              <label
                htmlFor="length"
                className="block text-gray-700 font-bold mb-2"
              >
                Length (inches)
              </label>
              <Controller
                name="length"
                control={control}
                defaultValue={0}
                render={({ field }) => (
                  <FormInput
                    {...field}
                    id="length"
                    type="number"
                    placeholder="Enter length"
                  />
                )}
              />
              <p>{errors.length?.message}</p>
            </div>
            <div className="mb-4 w-full">
              <label
                htmlFor="weight"
                className="block text-gray-700 font-bold mb-2"
              >
                Weight (lbs)
              </label>
              <Controller
                name="weight"
                control={control}
                defaultValue={0}
                render={({ field }) => (
                  <FormInput
                    {...field}
                    id="weight"
                    type="number"
                    placeholder="Enter weight"
                  />
                )}
              />
              <p>{errors.weight?.message}</p>
            </div>
          </div>
          <div className="mb-4 w-full">
            <label
              htmlFor="dateCaught"
              className="block text-gray-700 font-bold mb-2"
            >
              Date Caught
            </label>
            <Controller
              name="dateCaught"
              control={control}
              defaultValue={new Date().toISOString().split("T")[0]} // Default to today's date
              render={({ field }) => (
                <FormInput
                  {...field}
                  id="dateCaught"
                  type="date"
                  placeholder="Enter date caught"
                />
              )}
            />
            <p>{errors.dateCaught?.message}</p>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <label htmlFor="released" className="block text-gray-700 font-bold">
              Released
            </label>
            <input id="released" type="checkbox" {...register("released")} />

            <p>{errors.released?.message}</p>
          </div>
          <div className="mb-4 w-full">
            <label
              htmlFor="bait"
              className="block text-gray-700 font-bold mb-2"
            >
              Bait
            </label>
            <Controller
              name="bait"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <FormInput
                  {...field}
                  id="bait"
                  type="text"
                  value={field.value ?? ""}
                />
              )}
            />
            <p>{errors.bait?.message}</p>
          </div>
          <div className="mb-4 w-full">
            <label
              htmlFor="lure"
              className="block text-gray-700 font-bold mb-2"
            >
              Lure
            </label>
            <Controller
              name="lure"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <FormInput
                  {...field}
                  id="lure"
                  type="text"
                  value={field.value ?? ""}
                />
              )}
            />
            <p>{errors.lure?.message}</p>
          </div>
          <button
            type="submit"
            className="disabled:bg-gray-300 disabled:cursor-not-allowed bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Submit
          </button>
        </form>
        <div>
          {isSubmitting && <p>Submitting...</p>}
          {errors && Object.keys(errors).length > 0 && (
            <div className="mt-4 text-red-500">
              <h2 className="font-bold">Form Errors:</h2>
              <ul>
                {Object.entries(errors).map(([field, error]) => (
                  <li key={field}>
                    {field}: {(error as any).message}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isSubmitSuccessful && (
            <p className="mt-4 text-green-500">Form submitted successfully!</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default NewCatchPage;
