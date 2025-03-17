"use client";
import * as Clerk from "@clerk/elements/common";
import * as SignUp from "@clerk/elements/sign-up";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
const SignUpForm = () => {
  const router = useRouter();
  const [dob, setDob] = useState({ month: "", day: "", year: "" });
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    if (dob.month && dob.day && dob.year) {
      setFormattedDate(`${dob.month} ${dob.day}, ${dob.year}`);
    }
  }, [dob]);

  const closeModal = () => {
    router.back();
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  return (
    <div className="fixed w-screen h-screen top-0 left-0 z-20 bg-[#2a3139a6] flex justify-center">
      <div className="p-3 rounded-xl bg-black w-[600px] h-[85%] mt-12 flex justify-center relative">
        <button
          className="absolute top-2 left-2 cursor-pointer rounded-full w-9 h-9 flex items-center justify-center hover:bg-textGray/20"
          onClick={closeModal}
        >
          <svg width={20} viewBox="0 0 24 24">
            <path
              fill="#ffffff"
              d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z"
            />
          </svg>
        </button>
        <div className="flex flex-col gap-10 items-center max-w-[440px] w-full">
          <div className="w-10 h-10 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="320"
              height="320"
              viewBox="0 0 24 24"
            >
              <path
                fill="white"
                d="M 26.609375 29.023438 L 3.425781 29.023438 L 3.425781 26.707031 L 24.3125 26.707031 L 24.3125 23.242188 L 3.390625 23.242188 L 3.441406 0.015625 L 11.46875 0.015625 L 11.46875 17.117188 L 9.167969 17.117188 L 9.167969 2.335938 L 5.738281 2.335938 L 5.695312 20.925781 L 26.609375 20.925781 L 26.609375 29.023438"
              />
            </svg>
          </div>

          <SignUp.Root>
            <SignUp.Step name="start" className="flex flex-col gap-6 w-full">
              <div className="self-start text-2xl font-bold duration-75">
                Create your account{" "}
              </div>
              <div className="flex gap-4">
                <Clerk.Field name="firstName" className="flex flex-col gap-2 h">
                  <Clerk.Input
                    type="text"
                    className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                    placeholder="First name"
                  />
                </Clerk.Field>
                <Clerk.Field name="lastName" className="flex flex-col gap-2 h">
                  <Clerk.Input
                    type="text"
                    className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                    placeholder="Last name"
                  />
                </Clerk.Field>
              </div>
              <Clerk.Field
                name="emailAddress"
                className="flex flex-col gap-2 h"
              >
                <Clerk.Input
                  type="email"
                  className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                  placeholder="Email"
                />
              </Clerk.Field>
              <div className="mt-4">
                <h3 className="font-bold text-[#eff3f4] text-[15px]">
                  Date of birth
                </h3>
                <p className="text-[#71767b] text-[14px] leading-4 mt-1">
                  This will not be shown publicly. Confirm your own age...
                </p>

                <div className="flex gap-3 mt-4">
                  {/* Month */}
                  <div className="flex-[2] border border-[#333639] rounded p-2 focus-within:border-[#1d9bf0]">
                    <label className="block text-[#71767b] text-xs">
                      Month
                    </label>
                    <select
                      value={dob.month}
                      onChange={(e) =>
                        setDob({ ...dob, month: e.target.value })
                      }
                      className="w-full bg-black text-[#eff3f4] text-lg outline-none cursor-pointer"
                    >
                      <option value="" disabled></option>
                      {months.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Day */}
                  <div className="flex-[1] border border-[#333639] rounded p-2 focus-within:border-[#1d9bf0]">
                    <label className="block text-[#71767b] text-xs">Day</label>
                    <select
                      value={dob.day}
                      onChange={(e) => setDob({ ...dob, day: e.target.value })}
                      className="w-full bg-black text-[#eff3f4] text-lg outline-none cursor-pointer"
                    >
                      <option value="" disabled></option>
                      {days.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Year */}
                  <div className="flex-[1.5] border border-[#333639] rounded p-2 focus-within:border-[#1d9bf0]">
                    <label className="block text-[#71767b] text-xs">Year</label>
                    <select
                      value={dob.year}
                      onChange={(e) => setDob({ ...dob, year: e.target.value })}
                      className="w-full bg-black text-[#eff3f4] text-lg outline-none cursor-pointer"
                    >
                      <option value="" disabled></option>
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <Clerk.Field name="unsafeMetadata.dob">
                  <Clerk.Input type="hidden" value={formattedDate} />
                </Clerk.Field>
              </div>
              <SignUp.Action
                submit
                className="mt-8 rounded-full bg-white py-2 text-black w-full text-center font-bold"
              >
                <Clerk.FieldError className="text-red-300 text-sm" />
                Next
              </SignUp.Action>
            </SignUp.Step>

            <SignUp.Step name="continue" className="flex flex-col gap-4 w-full">
              <h1 className="text-2xl mb-4 font-bold">One last step</h1>
              <p className="text-lg">Enter your username and password</p>

              <Clerk.Field name="username">
                <Clerk.Input
                  placeholder="username"
                  className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                />
                <Clerk.FieldError className="text-red-300 text-sm" />
              </Clerk.Field>
              <Clerk.Field name="password">
                <Clerk.Input
                  placeholder="password"
                  className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                />
                <Clerk.FieldError className="text-red-300 text-sm" />
              </Clerk.Field>
              <SignUp.Action
                submit
                className="mt-8 rounded-full bg-white py-2 text-black w-full text-center font-bold"
              >
                Continue
              </SignUp.Action>
            </SignUp.Step>
            <SignUp.Step name="verifications" className="w-full">
              <h1 className="text-2xl mb-8 font-bold">Verify your account</h1>
              <SignUp.Strategy name="email_code">
                <p className="text-lg mb-4">
                  We sent a verification code to your email. Check your e-mail
                  and enter the code below.
                </p>
                <Clerk.Field name="code" className="flex flex-col gap-4">
                  <Clerk.Input
                    placeholder="Verification code"
                    className="py-4 px-3 rounded-sm bg-transparent text-[#e7eae9] w-full border border-borderGray"
                  />
                  <Clerk.FieldError className="text-red-300 text-sm" />
                </Clerk.Field>
                <SignUp.Action
                  submit
                  className="mt-8 rounded-full bg-white py-2 text-black w-full text-center font-bold"
                >
                  Verify
                </SignUp.Action>
              </SignUp.Strategy>
            </SignUp.Step>
          </SignUp.Root>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
