import { Button, Card } from "flowbite-react";
import {
  FaHeart,
  FaComment,
  FaEye,
  FaTrash,
  FaUnsplash,
  FaEdit,
} from "react-icons/fa";

import React, { useContext } from "react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import { headersObjeData } from "../../helpers/headersObj";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LineWave } from "react-loader-spinner";
import toast from "react-hot-toast";

export default function PostCard({
  post,
  setIsOpen,
  setActivePostId,
  setPostToBeUpdate,
}) {
  const { body, createdAt: postData, id: postId, image: postImg } = post;
  const { name, photo: userImg, _id: userId } = post?.user || {};
  const queryClient = useQueryClient();
  const { userData } = useContext(AuthContext);
  const { mutate, isPending } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries(["allPosts"]);
      queryClient.invalidateQueries(["profilePosts"]);
      toast.success("Post Deleted Successfully");
    },
    onError: () => {
      toast.error("This didn't work.");
    },
  });

  async function deletePost() {
    try {
      const response = await axios.delete(
        `https://route-posts.routemisr.com/posts/${postId}`,
        headersObjeData,
      );

      console.log(response);
      return response;
    } catch (err) {
      console.log(err, "deletePost err");
      return err;
    }
  }

  function handleClickComment() {
    setIsOpen(true);
    setActivePostId(postId);
  }

  const result = formatDistanceToNow(new Date(postData), { addSuffix: true });
  return (
    <>
      <Card className="w-full my-3 shadow-md rounded-2xl p-4 hover:shadow-lg transition duration-300">
        {/* ================= Header ================= */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-3">
            <img
              src={userImg}
              alt={name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h5 className="text-sm font-semibold">{name}</h5>
              <span className="text-xs text-gray-500">{result}</span>
            </div>
          </div>
          {userId === userData._id && (
            <div className="flex items-center gap-3">
              {isPending ? (
                <LineWave
                  visible={true}
                  height="40"
                  width="40"
                  color="#ef4444"
                  ariaLabel="line-wave-loading"
                />
              ) : (
                <>
                  {/* Update */}
                  <FaEdit
                    onClick={() => setPostToBeUpdate(post)}
                    className="text-blue-500 cursor-pointer hover:scale-110 transition"
                  />

                  {/* Delete */}
                  <FaTrash
                    onClick={() => mutate()}
                    className="text-red-500 cursor-pointer hover:scale-110 transition"
                  />
                </>
              )}
            </div>
          )}{" "}
        </div>

        {/* ================= Body ================= */}
        <p className="text-gray-700 text-sm mb-3">{body}</p>

        {/* ================= Image ================= */}
        {postImg && (
          <img
            src={postImg}
            alt="post"
            className="rounded-xl w-full h-60 object-cover mb-4"
          />
        )}

        {/* ================= Footer ================= */}
        <div className="flex justify-around border-t pt-3 text-gray-600 text-sm">
          <Button className=" cursor-pointer flex items-center gap-2 hover:text-red-500 transition">
            <FaHeart />
            <span>Like</span>
          </Button>

          <Button
            onClick={handleClickComment}
            className="cursor-pointer flex items-center gap-2 hover:text-blue-500 transition"
          >
            <FaComment />
            <span>Comments</span>
          </Button>

          <Button className="cursor-pointer flex items-center gap-2 hover:text-green-500 transition">
            <Link
              className=" flex items-center justify-center gap-2"
              to={`/details/${postId}`}
            >
              <FaEye />
              <span>Details</span>
            </Link>
          </Button>
        </div>
      </Card>{" "}
    </>
  );
}
