import React, { useState } from "react";
import { useParams } from "react-router-dom";
import usePosts from "../../customHooks/usePosts";
import PostCardLoadingSkeleton from "../../components/PostCard/PostCardSkeleton/PostCardSkeleton";
import PostCard from "../../components/PostCard/PostCard";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { headersObjeData } from "../../helpers/headersObj";
import CommentCard from "../../components/Comment/Comment";
import AddComment from "../../components/AddComment/AddComment";

export default function PostDetails() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [commentToBeUpdate, setUpdatedComment] = useState(null);

  // بيانات البوست
  const { data, isLoading, isFetched } = usePosts(
    ["details", id],
    true,
    `posts/${id}`,
  );

  // جلب الكومنتات
  const {
    data: commentsData,
    isLoading: commentsLoading,
    isFetched: commentsFetched,
  } = useQuery({
    queryKey: ["comments", id],
    queryFn: async () => {
      const { data } = await axios.get(
        `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
        headersObjeData,
      );
      return data;
    },
    enabled: Boolean(id),
  });

  return (
    <>
      <title>PostDetails</title>

      <div className="container">
        {isLoading && <PostCardLoadingSkeleton />}
        {isFetched && <PostCard post={data.data.post} />}

        <h3 className="mt-6 font-semibold text-lg">Comments</h3>

        {commentsLoading && <p>Loading comments...</p>}

        {commentsFetched &&
          commentsData.data.comments.map((comment) => (
            <CommentCard
              key={comment._id}
              comment={comment}
              postId={id}
              setUpdatedComment={setUpdatedComment}
            />
          ))}

        <AddComment
          activePostId={id}
          commentToBeUpdate={commentToBeUpdate}
          setUpdatedComment={setUpdatedComment}
        />
      </div>
    </>
  );
}
