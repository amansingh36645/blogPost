import { useEffect, useState } from "react";
import axios from "axios";

const Feed = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchData = () => {
    axios.get("http://localhost:3000/feed")
    .then((res) => {
      setBlogs(res.data.feed);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <h1 className="text-xl font-semibold text-slate-900">All blogs</h1>

        {blogs.map((blog) => (
          <article
            key={blog.id}
            className="bg-white rounded-3xl shadow-xl ring-1 ring-slate-200 p-6"
          >
            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold">
                {blog.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {blog.name}
                </p>
                <p className="text-xs text-slate-500">{blog.time}</p>
              </div>
            </div>

            {/* Title */}
            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              {blog.title}
            </h2>

            {/* Paragraph */}
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {blog.paragraph}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Feed;
