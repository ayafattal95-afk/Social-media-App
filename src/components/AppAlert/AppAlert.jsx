import { Alert } from "flowbite-react";
import React from "react";

export default function AppAlert({ color, content }) {
  return (
    <>
      <Alert color={color}>{content}</Alert>
    </>
  );
}
