import { formatDistanceToNow } from "date-fns";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import { headersObjeData } from "../../helpers/headersObj";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Button } from "flowbite-react";

export default function CommentCard({ comment, setUpdatedComment, postId }) {
  const { content, createdAt, _id } = comment;
  const { name, photo, _id: creatorId } = comment.commentCreator;
  const { userData } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", postId]);
      toast.success("comment was deleted.");
    },
    onError: () => {
      toast.error("This didn't work.");
    },
  });

  async function deleteComment() {
    try {
      const response = await axios.delete(
        `https://route-posts.routemisr.com/posts/${postId}/comments/${_id}`,
        headersObjeData,
      );
      console.log(response);
      return response;
    } catch (err) {
      console.log(err, "delet comment");
    }
  }

  return (
    <div className="my-2">
      <div className="flex items-start gap-3 p-3 bg-white shadow rounded-lg">
        <div className="flex-shrink-0">
          <img
            src={photo || "https://via.placeholder.com/40"}
            alt={name}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <h6 className="font-semibold text-sm">{name}</h6>
            <span className="text-xs text-gray-400">
              {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
            </span>
          </div>

          <p className="text-gray-700 text-sm">{content}</p>

          <div className="mt-2 flex gap-2">
            {userData?._id === creatorId && (
              <>
                {/* Update Button */}
                <Button
                  onClick={() => setUpdatedComment(comment)}
                  className="px-4 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                  Update
                </Button>

                {/* Delete Button */}
                <Button
                  onClick={mutate}
                  className="px-4 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  {isPending ? "Delete...." : "Delete"}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
