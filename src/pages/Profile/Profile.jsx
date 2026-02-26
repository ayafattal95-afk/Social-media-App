import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import { headersObjeData } from "../../helpers/headersObj";
import { useQuery } from "@tanstack/react-query";
import usePosts from "../../customHooks/usePosts";
import { formatDistanceToNow } from "date-fns";
import PostCardLoadingSkeleton from "../../components/PostCard/PostCardSkeleton/PostCardSkeleton";
import CommentsWrapper from "../../components/CommentsWrapper/CommentsWrapper";
import AddPost from "../../components/AddPost/AddPost";
import PostCard from "../../components/PostCard/PostCard";

export default function Profile() {
  const { userData } = useContext(AuthContext);

  const { data, isLoading, isFetching, isFetched, isError } = usePosts(
    ["profilePosts"],
    Boolean(userData?._id),
    `users/${userData?._id}/posts`,
  );

  const [isOpen, setIsOpen] = useState(false);

  const [activePostId, setActivePostId] = useState();

  const handleClose = () => setIsOpen(false);

  const [postToBeUpdate, setPostToBeUpdate] = useState();

  return (
    <>
      <title>Profile</title>
      <div className="container">
        <AddPost postToBeUpdate={postToBeUpdate} activePostId={activePostId} />
        {isLoading ||
          (Boolean(userData?._id) == false && <PostCardLoadingSkeleton />)}
        {isFetched &&
          data?.data?.posts?.map((post) => (
            <PostCard
              setPostToBeUpdate={setPostToBeUpdate}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              key={post._id}
              post={post}
              setActivePostId={setActivePostId}
            />
          ))}{" "}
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
