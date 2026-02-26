import { Card } from "flowbite-react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FaHeart, FaComment, FaEye, FaTrash } from "react-icons/fa";
import React from "react";

export default function PostCardLoadingSkeleton() {
  return (
    <Card className="w-full my-3 shadow-md rounded-2xl p-4 animate-pulse">
      {/* ================= Header ================= */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <Skeleton circle width={40} height={40} />

          <div>
            <h5 className="text-sm font-semibold">
              <Skeleton width={80} />
            </h5>
            <span className="text-xs text-gray-500">
              <Skeleton width={50} />
            </span>
          </div>
        </div>

        <Skeleton circle width={20} height={20} />
      </div>

      {/* ================= Body ================= */}
      <p className="text-gray-700 text-sm mb-3">
        <Skeleton count={2} />
      </p>

      {/* ================= Image ================= */}
      <Skeleton className="rounded-xl w-full mb-4" height={240} />

      {/* ================= Footer ================= */}
      <div className="flex justify-around border-t pt-3 text-gray-600 text-sm">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton width={20} height={20} />
            <Skeleton width={50} />
          </div>
        ))}
      </div>
    </Card>
  );
}
