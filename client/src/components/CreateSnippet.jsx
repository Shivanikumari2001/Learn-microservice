
// /* eslint-disable no-undef */
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const CreateSnippet = () => {
//   const [title, setTitle] = useState("");
//   const [code, setCode] = useState("");
//   const [snippet,setSnippets] = useState({});
//   const handleCreateSnippet = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:8000/api/v1/snippet", {
//         title,
//         code,
//       });
//       console.log("Snippet created:", res.data);
//       setTitle("");
//       setCode("");
//     } catch (error) {
//       console.log("Error occurred:", error);
//     }
//     useEffect {() =>{
//       const fetchSnippets = async() =>{
//        try{
//           const res = await axios.get("http://localhost:8000/api/v1/snippet");
          
//           setSnippets(res.data);
//        } 
//        catch(error)
//        {
//         console.log("errrir while fetching snippet", error)
//        }   
//       }

//       fetchSnippets(); 
//     },[]}
//   };

//   return (
//     <div className="mt-10 flex justify-center">
//       <form
//         onSubmit={handleCreateSnippet}
//         className="flex flex-col space-y-4 border p-4 rounded-md w-[400px]"
//       >
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="Title"
//           className="border rounded px-2 py-1"
//         />

//         <textarea
//           value={code}
//           onChange={(e) => setCode(e.target.value)}
//           placeholder="Write your code snippet..."
//           className="border rounded px-2 py-1 h-32"
//         />

//         <button
//           type="submit"
//           className="bg-black text-white px-4 py-2 rounded cursor-pointer"
//         >
//           Add
//         </button>
//       </form>
//   <div className="mt-4">
// {
//         object.values(snippets).map((snippets)=>{
//             <div  key ={snippet.id} className="p-3 border rounded">
//              <h1 className="font-bold text-xl">{snippet.tilte}</h1>
//             </div>
//         })
//     }

//   </div>
    

//     </div>
//   );
// };

// export default CreateSnippet;
/* eslint-disable no-undef */
import React, { useEffect, useState } from "react";
import axios from "axios";

const CreateSnippet = () => {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [snippets, setSnippets] = useState([]); // ✅ array

  // ✅ Fetch snippets on page load
  useEffect(() => {
    const fetchSnippets = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/snippet");
        setSnippets(res.data);
      } catch (error) {
        console.log("Error while fetching snippets:", error);
      }
    };

    fetchSnippets();
  }, []);

  // ✅ Handle snippet creation
  const handleCreateSnippet = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/v1/snippet", {
        title,
        code,
      });
      console.log("Snippet created:", res.data);
      setTitle("");
      setCode("");

      // Add new snippet to UI immediately
      setSnippets((prev) => [...prev, res.data]);
    } catch (error) {
      console.log("Error occurred:", error);
    }
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      <form
        onSubmit={handleCreateSnippet}
        className="flex flex-col space-y-4 border p-4 rounded-md w-[400px]"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border rounded px-2 py-1"
        />

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Write your code snippet..."
          className="border rounded px-2 py-1 h-32"
        />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded cursor-pointer"
        >
          Add
        </button>
      </form>

      {/* ✅ Render Snippets */}
      <div className="mt-6 w-[400px]">
        {snippets.map((snippet) => (
          <div key={snippet.id || snippet._id} className="p-3 border rounded mb-2">
            <h1 className="font-bold text-lg">{snippet.title}</h1>
            <pre className="bg-gray-100 p-2 rounded text-sm mt-1 overflow-x-auto">
              {snippet.code}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateSnippet;
