import axios from "axios";
import { Button, Card, Textarea } from "flowbite-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { headersObjeData } from "../../helpers/headersObj";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { data } from "react-router-dom";

export default function AddComment({ activePostId, commentToBeUpdate }) {
  const { register, handleSubmit, reset, setValue, getValues } = useForm({
    defaultValues: {
      content: "",
    },
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: handleAddComment,
    onSuccess: () => {
      console.log("success");
      queryClient.invalidateQueries(["comments", activePostId]);
      toast.success("Comment Addedd Successfully");
      reset();
    },
    onError: () => {
      console.log("errrrrorrrr");
    },
  });

  async function handleAddComment(values) {
    console.log(values);
    console.log(activePostId);
    try {
      const objSend = {
        content: values.content,
        // post: activePostId,
      };

      const { data } = await axios.post(
        `https://route-posts.routemisr.com/posts/${activePostId}/comments`,
        objSend,
        headersObjeData,
      );
      console.log(data, "from add post");
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (commentToBeUpdate) {
      setValue("content", commentToBeUpdate.content);
    }
  }, [commentToBeUpdate]);

  async function updateComment() {
    console.log(getValues());
    const values = getValues();

    const newContent = { content: values.content };

    const { data } = await axios.put(
      `https://route-posts.routemisr.com/posts/${activePostId}/comments/${commentToBeUpdate._id}`,
      newContent,
      headersObjeData,
    );
    console.log(data, "from update function");
    queryClient.invalidateQueries(["comments", activePostId]);
    reset();
  }

  return (
    <>
      <form onSubmit={handleSubmit(mutate)} className="sticky bottom-0">
        <Card className=" w-full max-w-xl mx-auto p-1 shadow-lg rounded-2xl bg-white">
          <h6 className="text-lg font-semibold mb-1">Add a Comment</h6>

          <Textarea
            {...register("content")}
            placeholder="Write your comment here..."
            rows={2}
            className="mb-1 resize-none focus:ring-2 focus:ring-blue-400 transition rounded-lg"
          />

          <div className="flex gap-3 justify-end">
            <Button
              type="submit"
              color="gray"
              className="px-5 py-1 text-sm rounded-lg hover:bg-gray-200 transition"
            >
              Add
            </Button>
            <Button
              onClick={updateComment}
              color="blue"
              className="px-5 py-2 text-sm rounded-lg hover:bg-blue-600 transition"
            >
              Update
            </Button>
          </div>
        </Card>
      </form>
    </>
  );
}
