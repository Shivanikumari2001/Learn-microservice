// import {randomBytes} from "crypto";
// import { commentsDB } from "../database/index.js";
// export const createComment=(req,res)=>{
// const commentsId = randomBytes(4).toString("hex");
// const {text} = req.body;
// const snippetId = req.params.id;
// const comments = commentsDB[snippetId]||[];
// //create comments
// commentsDB.push({commentsId,text});
// commentsDB.push({commentId,text});
// commentsDB[snippetId]=comments;

// return res.status(201).json({
//     success:true,
//     message:"Comment added",
//     comment:{commentsId,text},
// })
// }

// export const getCommentBySnippetId =(req,res) =>{
//  const snippetId = req.params.id;
//  return res.status(200).json(commentsDB[snippetId] || [])

// }

import { randomBytes } from "crypto";
import { commentsDB } from "../database/index.js";

// ✅ Create Comment
export const createComment = (req, res) => {
  const commentId = randomBytes(4).toString("hex"); // fix: correct naming
  const { text } = req.body;
  const snippetId = req.params.id;

  // Initialize comment array if not exists
  const comments = commentsDB[snippetId] || [];

  // Create new comment
  const newComment = { commentId, text };

  // Push into snippet's comment array
  comments.push(newComment);

  // Update database object
  commentsDB[snippetId] = comments;

  return res.status(201).json({
    success: true,
    message: "Comment added successfully",
    comment: newComment,
  });
};

// ✅ Get Comments by Snippet ID
export const getCommentBySnippetId = (req, res) => {
  const snippetId = req.params.id;
  return res.status(200).json(commentsDB[snippetId] || []);
};
