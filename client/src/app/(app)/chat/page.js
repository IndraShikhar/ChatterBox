function Page() {
  const messagesOptions = [
    { name: "All Messages", link: "chat" },
    { name: "Unread", link: "chat/unread" },
    { name: "Groups", link: "chat/groups" },
  ];
  return (
    <div className="w-full h-screen bg-bg grid grid-cols-15">
      <div className="col-span-3 border-4 border-black">
        <div className="mt-4 font-bold text-2xl px-4">Messages</div>
        <div className="mt-4 mx-2 px-4 py-2 bg-primary/20 rounded-full">
          <input
            type="text"
            placeholder="Search"
            className="w-full focus:outline-none"
          />
        </div>
        <div className="mt-4 border-b-2 border-bg-light px-4 py-2 flex gap-8">
          <div className="font-bold border-b-2 border-primary">All</div>
          <div>Unread</div>
          <div>Group</div>
        </div>
      </div>
      <div className="col-span-9 border-red-500 border-4">B</div>
      <div className="col-span-3 border-green-500 border-4">C</div>
    </div>
  );
}

export default Page;
