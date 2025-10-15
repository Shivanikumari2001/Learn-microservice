// import { snippet } from "../database/index.js"
// import { randomBytes } from "crypto";


// export const createSnippet =(req,res) =>{
//     const id = randomBytes(4).toString('hex');
//     const {title ,code} = req.body;

//     // creating a snippet
//     snippet[id ]={
//         id,
//         title,
//         code
//     }
//     return res.status(201).json({
//         succcess:true,
//         snippet:snippet[id],
//         message:"Snippet created successfully"
//     })
// }
// export const getSnippet = (_, res) =>{
//    return res.status(200).json(snippet)
// }

// snippet/controller/snippet.js
// snippet/controller/snippet.js
import { randomBytes } from "crypto";
import { snippetsDB } from "../database/index.js";

// Create snippet
export const createSnippet = (req, res) => {
  const id = randomBytes(4).toString("hex");
  const { title, code } = req.body;

  const snippet = { id, title, code };
  snippetsDB.push(snippet);

  return res.status(201).json(snippet);
};

// Get all snippets
export const getAllSnippets = (req, res) => {
  return res.status(200).json(snippetsDB);
};
