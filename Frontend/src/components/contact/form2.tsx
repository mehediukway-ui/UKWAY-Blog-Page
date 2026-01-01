import axios from "@/utils/axios";
import { notification } from "antd";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  preferredDestination: string;
  preferredCourseLevel: string;
}

const destinationOptions = [
  { id: 2, name: "United Kingdom" },
  { id: 3, name: "United States" },
  { id: 4, name: "Australia" },
  { id: 5, name: "Canada" },
];
const courseLevelOptions = [
  { id: 2, name: "O-Level" },
  { id: 3, name: "A-Level" },
  { id: 4, name: "Foundation" },
  { id: 5, name: "Bachelors" },
  { id: 6, name: "Masters" },
];

function ExpertGuidance() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    try {
      const res = await axios.post("/userform", { userform: data });
      notification.success({
        message: "Success",
        description: "Form submitted successfully",
      });
      setTimeout(() => {
        router.push("/thanks");
      }, 1000);
    } catch (error) {
      notification.error({
        message: "Error",
        description: "An error occurred while submitting the form",
      });
    }
  };

  return (
    <div className="pt-6 sm:py-16 transform transition-all duration-1000">
      <div className="mx-auto flex items-center max-w-3xl text-center mb-12">
        <p className="mt-2 text-3xl font-bold tracking-tight text-[#001580] sm:text-4xl  text-center">
          Receive Expert Guidance
          <br /> Absolutely Free
        </p>
      </div>
      <div className="sm:mx-auto max-w-7xl sm:px-6 lg:px-8 sm:flex sm:justify-around">
        <div className="grid grid-cols-1  gap-x-8 gap-y-8 pt-10 md:grid-cols-3">
          <div className="sm:px-0  ">
            <ul className="px-2 pt-10 gap-y-3">
              <li className="text-gray-800 mb-6 text-lg">
                <span className="font-bold">ILM Office:</span>
                <br />
                House-5, Road-2/3, Banani R/A, Dhaka 1212
              </li>
              <li className="text-gray-800 mb-6">
                <span className="font-bold">BD Office:</span>
                <br />
                Level - 4, Keari Plaza, Sat Masjid Road, Dhanmondi - 15,
                Dhaka-1209
              </li>
            </ul>
          </div>
          <form
            className="bg-white shadow-sm ring-1  ring-gray-900/5 sm:rounded-xl md:col-span-2"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="px-4 py-6 sm:p-8">
              <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Full name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                  />
                  {errors.fullName && (
                    <span className="text-red-500">
                      {errors.fullName.message}
                    </span>
                  )}
                </div>
                <div className="sm:col-span-6">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"
                    {...register("email", {
                      required: "Email address is required",
                      pattern: {
                        value: /\S+@\S+\.\S+/,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <span className="text-red-500">{errors.email.message}</span>
                  )}
                </div>
                <div className="sm:col-span-6">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"
                    {...register("phone", {
                      required: "Phone number is required",
                    })}
                  />
                  {errors.phone && (
                    <span className="text-red-500">{errors.phone.message}</span>
                  )}
                </div>

                {/* Repeat similar pattern for other input fields */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="preferredDestination"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Preferred Destination
                  </label>
                  <select
                    id="preferredDestination"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"
                    {...register("preferredDestination", {
                      required: "Preferred destination is required",
                    })}
                  >
                    <option value="">Select Destination</option>
                    {destinationOptions.map((option) => (
                      <option key={option.id} value={option.name}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                  {errors.preferredDestination && (
                    <span className="text-red-500">
                      {errors.preferredDestination.message}
                    </span>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <label
                    htmlFor="preferredCourseLevel"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Preferred Course Level
                  </label>
                  <select
                    id="preferredCourseLevel"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"
                    {...register("preferredCourseLevel", {
                      required: "Preferred course level is required",
                    })}
                  >
                    <option value="">Select Course Level</option>
                    {courseLevelOptions.map((option) => (
                      <option key={option.id} value={option.name}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                  {errors.preferredCourseLevel && (
                    <span className="text-red-500">
                      {errors.preferredCourseLevel.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-x-6 border-t border-gray-900/10 px-4 py-8 sm:px-8 ">
              <button
                disabled={isSubmitting}
                type="submit"
                className="rounded-md hover:scale-105 bg-primaryColor px-3 py-2 text-sm font-semibold text-white shadow-sm hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {isSubmitting ? "Loading..." : "Get Free Guidance"}
              </button>
              {errors.root && (
                <div className="text-red-500">{errors.root.message}</div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ExpertGuidance;
