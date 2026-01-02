// "use client";

// import { useState } from "react";

// export default function ToDoForm() {
//   const [title, setTitle] = useState("");
//   const [tags, setTags] = useState("");

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();

//     await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         title,
//         tags: tags.split(",").map((t) => t.trim()),
//       }),
//     });

//     setTitle("");
//     setTags("");
//   }

//   return (
//     <form onSubmit={handleSubmit} className="flex gap-x-5">
//       <input
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         placeholder="What r u doing?"
//         required
//         className="px-2 py-1 border-2 border-white rounded-md"
//       />

//       <input
//         value={tags}
//         onChange={(e) => setTags(e.target.value)}
//         placeholder="Tags pleaseee (comma separated)"
//         className="px-2 py-1 border-2 border-white rounded-md"
//       />

//       <button type="submit"> Add </button>
//     </form>
//   );
// }
