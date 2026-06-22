import React from "react";
import "./First.css";
import Post from "./First";

const Posts = () => {
  const blogPosts = [
    {
      title: "JAVASCRIPT",
      body: "JavaScript is the world's most popular lightweight, interpreted programming language. It is also known as a scripting language for web pages and is widely used for client-side and server-side development.",
      author: "Nishant Singh",
      imgUrl:
        "https://media.geeksforgeeks.org/img-practice/banner/diving-into-excel-thumbnail.png",
    },

    {
      title: "Data Structure",
      body: "There are many real-life examples of a stack. Consider plates stacked one over another in a canteen. The plate at the top is removed first. This follows the LIFO (Last In First Out) principle.",
      author: "Suresh Kr",
      imgUrl:
        "https://media.geeksforgeeks.org/img-practice/banner/coa-gate-2022-thumbnail.png",
    },

    {
      title: "Algorithm",
      body: "An algorithm is a process or set of rules to be followed in calculations or problem-solving operations. It defines step-by-step instructions to obtain the expected result.",
      author: "Monu Kr",
      imgUrl:
        "https://media.geeksforgeeks.org/img-practice/banner/google-test-series-thumbnail.png",
    },

    {
      title: "Computer Network",
      body: "A computer network is an interconnection of multiple devices connected through communication channels for sending and receiving data.",
      author: "Sonu Kr",
      imgUrl:
        "https://media.geeksforgeeks.org/img-practice/banner/cp-maths-java-thumbnail.png",
    },
  ];

  return (
    <div className="posts-container">
      {blogPosts.map((post, index) => (
        <Post key={index} post={post} />
      ))}
    </div>
  );
};

export default Posts;