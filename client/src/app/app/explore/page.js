"use client";

import { searchUsers } from "@/api/userAPI";
import { useEffect, useState } from "react";
import { Search, UserPlus, Loader2, User } from "lucide-react";
import Button from "@/components/Button";
import { useDispatch, useSelector } from "react-redux";
import { addContactThunk } from "@/store/slices/userSlice";

function Page() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const rootUser = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await searchUsers(query);
        // filter out user and friends
        const filteredUsers = res.data?.users.filter((searchUser) => {
          return searchUser.id !== rootUser.id;
        });
        setUsers(filteredUsers || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    // Add subtle debounce to avoid blasting the API
    const timeoutId = setTimeout(() => {
      fetchUsers();
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleConnect = (userId) => {
    dispatch(addContactThunk(userId));
  };

  return (
    <div className="flex-1 h-full bg-bg overflow-y-auto">
      <div className="container mx-auto px-6 py-8 md:py-12 flex flex-col gap-8 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-text">
            Explore Network
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">
            Discover new connections, find your friends, and expand your network
            across the ChatterBox community.
          </p>
        </div>

        {/* Search Bar container */}
        <div className="relative max-w-2xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-text-muted" />
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-12 py-3 bg-bg-light border border-border-muted rounded-xl text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm"
            placeholder="Search by username or display name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading && (
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="flex-1 pb-12">
          {users.length === 0 && !loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-bg-light rounded-xl border border-border-muted shadow-sm">
              <Search className="w-12 h-12 text-border-muted mb-4" />
              <h3 className="text-xl font-bold mb-2 text-text">
                No explorers found
              </h3>
              <p className="text-text-muted max-w-md">
                Try searching for a different username or adjust your spelling
                to find who you are looking for.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="bg-bg-light shadow-sm rounded-lg p-6 flex flex-col items-center text-center gap-4 border border-border-muted transition-shadow hover:shadow-md"
                >
                  {/* Avatar */}
                  {user.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt="avatar"
                      className="w-20 h-20 rounded-full object-cover bg-primary/10"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl shrink-0">
                      {(user.displayName || user.username || "?")
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  )}

                  {/* Info */}
                  <div className="w-full overflow-hidden">
                    <h3 className="font-bold text-lg text-text truncate px-2">
                      {user.displayName || user.username}
                    </h3>
                    <p className="text-text-muted text-sm truncate px-2">
                      @{user.username}
                    </p>
                  </div>

                  {/* Actions */}
                  {rootUser.friends.some(
                    (friend) => friend.contact.id === user.id,
                  ) ? (
                    <Button
                      disabled={true}
                      type="primary"
                      className="w-full mt-2 flex items-center justify-center gap-2 disabled:bg-gray-500"
                      icon={<User className="w-4 h-4" />}
                    >
                      Connected
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      className="w-full mt-2 flex items-center justify-center gap-2"
                      icon={<UserPlus className="w-4 h-4" />}
                      onClick={() => handleConnect(user.id)}
                    >
                      Connect
                    </Button>
                  )}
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
