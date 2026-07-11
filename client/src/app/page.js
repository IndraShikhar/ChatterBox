'use client';

import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { getUserThunk } from "@/store/slices/userSlice";
import { MessageCircleMore, Paperclip, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function Li({ children, className }) {
  return (
    <li className={`flex items-center ${className || ""}`.trim()}>
      {children}
    </li>
  );
}

function Section({ children, className }) {
  return (
    <section className={`${className || ""} border-b border-primary/10`.trim()}>
      <div className="container mx-auto px-6 flex flex-col items-center">
        {children}
      </div>
    </section>
  );
}

function Card({ heading, children, icon, className }) {
  return (
    <div
      className={`bg-bg-light shadow rounded-lg ${className || ""
        } flex flex-col items-center p-6 gap-4 max-w-100 `.trim()}
    >
      <span className="bg-primary/10 rounded-2xl p-4 self-start">{icon}</span>
      <div>
        <h3 className="text-2xl font-bold mb-4">{heading}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}

const NavLinks = () => {
  const isLoggedIn = useSelector(state => state.global.isLoggedIn);
  const user = useSelector(state => state.user);
  return (
    <ul className="ml-auto flex items-center gap-4 text-sm md:text-base">
      {/* display users avatar */}
      {(isLoggedIn) ? (<Li className="flex items-center gap-2"><p className="text-sm">Welcome</p><img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full" /></Li>) : (
        <>
          <Li>
            <Link href="/auth/login">
              <Button type={"secondary"} href="#Login">
                Login
              </Button>
            </Link>
          </Li >
          <Li>
            <Link href={"/auth/signup"}>
              <Button type={"primary"} href="#Signup">
                Signup
              </Button>
            </Link>
          </Li>
        </>)
      }
    </ul >
  )
}

function NavBar() {
  return (<nav className="px-4 py-4 sticky top-0 z-50 bg-bg">
    <ul className="flex gap-4 text-sm md:text-base md:gap-8">
      <Li className="justify-center mr-auto">
        <Logo />
      </Li>
      <Li>
        <a href="#hero">Home</a>
      </Li>
      <Li>
        <a href="#features">Features</a>
      </Li>
      <Li>
        <a href="#ready-to-connect">Ready to Connect</a>
      </Li>
      <NavLinks />
    </ul >
  </nav >)
}

function Main() {
  return (<main className="flex flex-col">
    <Section id="hero" className={"py-20 md:py-32"}>
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6 text-center">
          Connect Instantly with <br />
          <span className="text-primary">ChatterBox</span>
        </h1>
        <p className="text-lg md:text-xl dark:text-foreground-muted-dark max-w-2xl mx-auto mb-10 text-center">
          Experience seamless communication with real-time messaging, group
          chats, and file sharing. Join ChatterBox today and elevate your
          conversations.
        </p>
      </div>
      <Link href={"/auth/signup"}>
        <Button type={"primary"}>Get Started for Free</Button>
      </Link>
    </Section>
    <Section id="features" className={"py-12 md:py-20"}>
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Core Features
        </h2>
        <p className="text-lg md:text-xl mx-auto mb-10 text-center">
          ChatterBox offers a range of features designed to enhance your
          communication experience.
        </p>
      </div>
      <div>
        <div className="container mx-auto px-6 flex flex-wrap gap-6 justify-center">
          <Card heading="Real-Time Messaging" icon={<MessageCircleMore />}>
            Send and receive messages instantly with our lightning-fast
            real-time messaging feature.
          </Card>
          <Card heading="Group Chats" icon={<Users />}>
            Create and manage group chats for seamless team collaboration or
            catching up with friends.
          </Card>
          <Card heading="File Sharing" icon={<Paperclip />}>
            Easily and securely share files, documents, and images with your
            contacts and groups.
          </Card>
        </div>
      </div>
    </Section>
    <Section id="ready-to-connect" className={"py-12 md:py-20"}>
      <div className="bg-primary/10 rounded-2xl p-12 w-full text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to Connect?</h3>
        <p className="w-150 mx-auto mb-10 text-center">
          Join ChatterBox today and start connecting with friends, family.
          and colleagues like never before.
        </p>
        <Link href={"/auth/signup"}>
          <Button type={"primary"}>Sign Up Now</Button>
        </Link>
      </div>
    </Section>
  </main>)
}

export default function Home() {

  const dispatch = useDispatch();
  const isLoggedIn = useSelector(state => state.global.isLoggedIn);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(getUserThunk());
    }
  }, [])

  return (
    <>
      <NavBar />
      <Main />
      <footer className="py-4 text-primary/30 text-xs text-center">
        @{new Date().getFullYear()} ChatterBox. All rights reserved.
      </footer>
    </>
  );
}
