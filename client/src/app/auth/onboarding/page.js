"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import Tag from "@/components/Tag";
import Image from "next/image";

function page() {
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
    console.log("Tag clicked", val);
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
          <form action="#" className="flex flex-col gap-4">
            <div className="flex justify-start items-center gap-4">
              <Image
                src="/assets/defaultUser.png"
                alt="Profile Picture"
                width={150}
                height={150}
                className="rounded-full border-4 border-primary/10"
              />
              <Button type="secondary">Upload Photo</Button>
              <Button className={"border py-2 px-4 text-sm hover:bg-bg"}>
                Remove Photo
              </Button>
            </div>
            <Input
              type="text"
              label={"Username"}
              placeholder={"e.g., JohnDoe"}
              message={"This is how others will see you. Make it fun!"}
            />
            <h3 className="font-bold">Intrests</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag key={tag} onClick={handleTagClick}>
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
