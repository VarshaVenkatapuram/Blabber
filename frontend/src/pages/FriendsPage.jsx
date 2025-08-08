import { useEffect, useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { getUserFriends } from '../lib/api'; // adjust path if needed
import { useNavigate } from "react-router";

const FriendsPage = () => {
  const [friends, setFriends] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFriends() {
      try {
        const data = await getUserFriends();
        setFriends(data);
      } catch (error) {
        console.error("Failed to fetch friends:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFriends();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-purple-700">Your Friends</h2>

      {loading ? (
        <p className="text-base-content">Loading friends...</p>
      ) : friends.length === 0 ? (
        <p className="text-base-content">You have no friends yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {friends.map((friend) => (
            <div
              key={friend._id}
              className="card bg-base-100 shadow-md p-4 cursor-pointer hover:shadow-lg"
              onClick={() => setSelectedFriend(friend)}
            >
              <div className="flex items-center gap-4">
                <img src={friend.profilePic} alt={friend.fullName} className="w-12 h-12 rounded-full" />
                <div>
                  <h3 className="font-semibold text-lg">{friend.fullName}</h3>
                  <p className="text-sm text-base-content">Native: {friend.nativeLanguage}</p>
                  <p className="text-sm text-base-content">Learning: {friend.learningLanguage}</p>
                </div>
              </div>
              <button className="btn btn-sm mt-4 bg-purple-600 text-white">
                <MessageCircleIcon className="size-4" />
                Message
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedFriend && (
        <div className="mt-8 p-6 border border-purple-300 rounded-lg bg-base-200">
          <h3 className="text-xl font-bold text-purple-700 mb-4">Friend Details</h3>
          <div className="flex items-center gap-6">
            <img src={selectedFriend.profilePic} alt={selectedFriend.fullName} className="w-16 h-16 rounded-full" />
            <div>
              <p className="text-lg font-semibold">{selectedFriend.fullName}</p>
              <p>Native Language: {selectedFriend.nativeLanguage}</p>
              <p>Learning Language: {selectedFriend.learningLanguage}</p>
              <p>Location: {selectedFriend.location}</p>
              
<button
  className="btn mt-4 bg-purple-600 text-white"
  onClick={() => navigate(`/chat/${selectedFriend._id}`)}
>
  <MessageCircleIcon className="size-4" />
  Start Chat
</button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FriendsPage;
