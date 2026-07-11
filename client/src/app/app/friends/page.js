"use client";

import { useEffect, useState } from "react";
import { getContacts } from "@/api/userAPI";
import { useSelector, useDispatch } from "react-redux";
import { UserPlus, Loader2, MessageCircle } from "lucide-react";
import Button from "@/components/Button";
import { startChatThunk } from "@/store/slices/chatSlice";
import { useRouter } from "next/navigation";

function Page() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const rootUser = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      try {
        const res = await getContacts();
        setContacts(res.data?.contacts || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const handleStartChat = (userId) => {
    dispatch(startChatThunk(userId));
    router.push("/app/chat");
  };

  return (
    <div className="flex-1 h-full bg-bg overflow-y-auto">
      <div className="container mx-auto px-6 py-8 md:py-12 flex flex-col gap-8 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-text">
            My Network
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">
            Manage your connections and stay in touch with your friends on
            ChatterBox.
          </p>
        </div>

        {/* Results Section */}
        <div className="flex-1 pb-12">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : contacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-bg-light rounded-xl border border-border-muted shadow-sm">
              <UserPlus className="w-12 h-12 text-border-muted mb-4" />
              <h3 className="text-xl font-bold mb-2 text-text">
                No connections yet
              </h3>
              <p className="text-text-muted max-w-md">
                Start by searching for users in the Explore section and send
                them a connection request.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {contacts.map((contact) => (
                <div
                  key={contact.contact_id}
                  className="bg-bg-light shadow-sm rounded-lg p-6 flex flex-col items-center text-center gap-4 border border-border-muted transition-shadow hover:shadow-md"
                >
                  {/* Avatar */}
                  {contact.contact.avatar_url ? (
                    <img
                      src={contact.contact.avatar_url}
                      alt="avatar"
                      className="w-20 h-20 rounded-full object-cover bg-primary/10"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl shrink-0">
                      {(
                        contact.contact.displayName ||
                        contact.contact.username ||
                        "?"
                      )
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  )}

                  {/* Info */}
                  <div className="w-full overflow-hidden">
                    <h3 className="font-bold text-lg text-text truncate px-2">
                      {contact.contact.displayName || contact.contact.username}
                    </h3>
                    <p className="text-text-muted text-sm truncate px-2">
                      @{contact.contact.username}
                    </p>
                  </div>

                  {/* Actions */}
                  <Button
                    disabled={false}
                    type="primary"
                    className="w-full mt-2 flex items-center justify-center gap-2 disabled:bg-gray-500"
                    icon={<MessageCircle className="w-4 h-4" />}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log(contact);
                      handleStartChat(contact.contact_id);
                    }}
                  >
                    Start Chat
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Page;
