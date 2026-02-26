import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { headersObjeData } from "../../helpers/headersObj";
import usePosts from "../../customHooks/usePosts";
import PostCard from "../../components/PostCard/PostCard";
import PostCardLoadingSkeleton from "../../components/PostCard/PostCardSkeleton/PostCardSkeleton";
import CommentsWrapper from "../../components/CommentsWrapper/CommentsWrapper";
import AddPost from "../../components/AddPost/AddPost";

export default function Post() {
  const { data, isLoading, isFetching, isFetched, isError } = usePosts(
    ["allPosts"],
    true,
    "posts?limit=50&sort=-createdAt",
  );

  const [isOpen, setIsOpen] = useState(false);

  const [activePostId, setActivePostId] = useState();

  const handleClose = () => setIsOpen(false);

  const [postToBeUpdate, setPostToBeUpdate] = useState();

  return (
    <>
      <title>Posts</title>
      <div className="container">
        <AddPost postToBeUpdate={postToBeUpdate} activePostId={activePostId} />
        {isLoading && <PostCardLoadingSkeleton />}
        {isFetched &&
          data?.data?.posts.map((post) => (
            <PostCard
              setPostToBeUpdate={setPostToBeUpdate}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              key={post._id}
              post={post}
              setActivePostId={setActivePostId}
            />
          ))}
      </div>
      <CommentsWrapper
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleClose={handleClose}
        activePostId={activePostId}
      />
    </>
  );
}
