import React, { useEffect } from "react";
import {
  Button,
  Card,
  Drawer,
  DrawerHeader,
  DrawerItems,
  Textarea,
} from "flowbite-react";
import { useState } from "react";
import axios from "axios";
import { headersObjeData } from "../../helpers/headersObj";
import { useQueries, useQuery } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import CommentCard from "../Comment/Comment";
import AddComment from "../AddComment/AddComment";

export default function CommentsWrapper({
  isOpen,
  setIsOpen,
  handleClose,
  activePostId,
}) {
  const { data, isFetched, isLoading } = useQuery({
    queryFn: getPostComments,
    queryKey: ["comments", activePostId],
    enabled: Boolean(activePostId),
  });

  const [commentToBeUpdate, setUpdatedComment] = useState();

  async function getPostComments() {
    try {
      const { data } = await axios.get(
        `https://route-posts.routemisr.com/posts/${activePostId}/comments?page=1&limit=10`,
        headersObjeData,
      );
      console.log(data, "feom comments");
      return data;
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <>
      <Drawer open={isOpen} onClose={handleClose}>
        <DrawerHeader title="Comments" />
        <DrawerItems className="relative">
          {isLoading && (
            <Skeleton count={8} width={"70%"} height={30} baseColor="#87c" />
          )}
          {isFetched &&
            data.data.comments.map((comment) => (
              <CommentCard
                setUpdatedComment={setUpdatedComment}
                comment={comment}
                postId={activePostId}
              />
            ))}
          <AddComment
            commentToBeUpdate={commentToBeUpdate}
            activePostId={activePostId}
          />{" "}
        </DrawerItems>
      </Drawer>
    </>
  );
}
