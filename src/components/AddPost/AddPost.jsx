import axios from "axios";
import { Button, Textarea } from "flowbite-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaImage } from "react-icons/fa";
import { headersObjeData } from "../../helpers/headersObj";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function AddPost({ postToBeUpdate, activePostId }) {
  const { handleSubmit, register, setValue, getValues, reset } = useForm({
    defaultValues: {
      body: "",
      image: null,
    },
  });

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      queryClient.invalidateQueries(["allPosts"]);
      queryClient.invalidateQueries(["profilePosts"]);
      toast.success("post Added Successfully");
    },
    onError: () => {
      toast.error("post Not  Added ");
    },
  });
  async function addPost(values) {
    console.log(values);
    const formData = new FormData();
    formData.append("body", values.body);
    if (values.image) {
      formData.append("image", values.image[0]);
    }
    const response = await axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
      headersObjeData,
    );
    console.log(response, "from add post");
    return response;
  }

  useEffect(() => {
    if (postToBeUpdate) {
      setValue("body", postToBeUpdate.body);
    }
  }, [postToBeUpdate, setValue]);

  async function updatePost() {
    const values = getValues(); // نص + صورة

    const formData = new FormData();
    formData.append("body", values.body); // نص البوست

    // لو الصورة موجودة من input
    if (values.image?.length > 0) {
      formData.append("image", values.image[0]);
    }

    try {
      const { data } = await axios.put(
        `https://route-posts.routemisr.com/posts/${postToBeUpdate._id}`,
        formData,
        headersObjeData,
      );

      console.log("Updated post:", data);
      queryClient.invalidateQueries(["post", activePostId]);
      reset();
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
    }
  }
  return (
    <>
      {" "}
      <form
        onSubmit={
          postToBeUpdate
            ? handleSubmit(updatePost) // Update
            : handleSubmit(mutate) // Add
        }
        className="w-full max-w-5xl mx-auto bg-zinc-900 text-white rounded-2xl shadow-2xl p-6 space-y-5"
      >
        {/* Top Section */}
        <div className="flex gap-4">
          {/* Avatar Placeholder */}
          <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0"
              />
            </svg>
          </div>

          {/* Textarea */}
          <Textarea
            {...register("body")}
            placeholder="What's on your mind?"
            rows={3}
            className="flex-1 bg-zinc-800 border border-zinc-700 text-gray-200 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-none"
          />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Upload */}
          <input
            {...register("image")}
            type="file"
            id="postImg"
            className="hidden"
          />

          <label
            htmlFor="postImg"
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 transition cursor-pointer text-gray-300"
          >
            <FaImage size={18} />
            <span className="text-sm font-medium">Add Photo</span>
          </label>

          {/* Submit */}
          {/* <Button
            type="submit"
            className="w-full sm:w-auto px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold"
          >
            {isPending ? "Adding..." : "Add Post"}
          </Button> */}

          <div className="flex gap-3 w-full sm:w-auto">
            {postToBeUpdate ? (
              <>
                {/* Update Button */}
                <Button
                  // onClick={updatePost}
                  type="submit"
                  className="flex-1 px-6 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 transition text-white font-semibold"
                >
                  {isPending ? "Updating..." : "Update Post"}
                </Button>
              </>
            ) : (
              <Button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold"
              >
                {isPending ? "Adding..." : "Add Post"}
              </Button>
            )}
          </div>
        </div>
      </form>{" "}
    </>
  );
}
