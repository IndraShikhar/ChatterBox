"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import Tag from "@/components/Tag";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { onboardUser, verifyOnboardingToken } from "@/api/authAPI";

function page() {
  const [formData, setFormData] = useState({
    avatar: null,
    displayName: "",
    interests: [],
  });

  const onboardingToken = useParams().onboardingToken;

  const [verified, setVerified] = useState(null);
  const [onboarding, setOnboarding] = useState(false);

  useEffect(() => {
    async function verifyToken() {
      try {
        const res = await verifyOnboardingToken(onboardingToken);
        if (res.status == "success") setVerified(true);
      } catch (err) {
        console.log(err);
        setVerified(false);
      }
    }
    verifyToken();
  }, []);

  const handleOnboardingFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await onboardUser(onboardingToken, formData);
      if (res.status == "success") {
        setOnboarding(true);
      }
    } catch (err) {
      console.log(err);
      setOnboarding(false);
    }
  };

  const tags = [
    "Coding",
    "Design",
    "Reading",
    "Writing",
    "Fitness",
    "Music",
    "Photography",
    "Technology",
    "Food",
    "Travel",
    "Movies",
    "Sports",
    "Gaming",
    "Art",
    "Book",
    "Fashion",
    "Politics",
    "Health",
    "Education",
  ];

  function handleTagClick(val = "") {
    setFormData({
      ...formData,
      interests: formData.interests.includes(val)
        ? formData.interests.filter((interest) => interest !== val)
        : [...formData.interests, val],
    });
  }

  if (verified == null) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Verifying token...</p>
      </div>
    );
  }

  if (verified == false) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Invalid or expired token</p>
      </div>
    );
  }

  if (onboarding) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Onboarding complete! Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="bg-bg-light h-full">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className="text-center mt-10">
          <h1 className="text-3xl font-bold text-center">
            Customize your profile
          </h1>
          <p className="text-lg mt-4 mb-10 max-w-2xl text-center">
            Personalize your ChatterBox experience. Its time to shine!
          </p>
        </div>
        <div className="w-full max-w-2xl">
          <form
            className="flex flex-col gap-4"
            onSubmit={handleOnboardingFormSubmit}
          >
            <div className="flex justify-start items-center gap-4">
              <Image
                src={
                  formData.avatar != null
                    ? URL.createObjectURL(formData.avatar)
                    : "/assets/defaultUser.png"
                }
                alt="Profile Picture"
                width={150}
                height={150}
                className="rounded-full border-4 border-primary/10"
              />
              <input
                id="avatar"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setFormData({ ...formData, avatar: e.target.files[0] })
                }
                className="hidden"
              />
              <label
                htmlFor="avatar"
                className=" rounded-xl bg-primary cursor-pointer py-2 px-4 text-sm text-white hover:bg-primary/80"
              >
                Upload Photo
              </label>
              <Button
                className={"border py-2 px-4 text-sm hover:bg-bg"}
                action={"button"}
                onClick={() => setFormData({ ...formData, avatar: null })}
              >
                Remove Photo
              </Button>
            </div>
            <Input
              type="text"
              label={"Display Name"}
              placeholder={"e.g., JohnDoe"}
              message={"This is how others will see you. Make it fun!"}
              value={formData.displayName}
              onChange={(e) =>
                setFormData({ ...formData, displayName: e.target.value })
              }
            />
            <h3 className="font-bold">Intrests</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag
                  key={tag}
                  onClick={() => {
                    handleTagClick(tag);
                  }}
                >
                  {tag}
                </Tag>
              ))}
            </div>
            <div className="mt5 flex justify-end">
              <Button type="primary">Complete Profile</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default page;
