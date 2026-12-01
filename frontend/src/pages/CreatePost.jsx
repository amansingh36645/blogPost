import axios from "axios";
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  let handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    

    axios.post("http://localhost:3000/post", data).then((e) => {
      console.log(e);
    });

    
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl ring-1 ring-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100">
          <h1 className="text-xl font-semibold text-slate-900">Write a blog</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Share your thoughts with everyone.
          </p>
        </div>

        <form className="p-6 space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block mb-1.5 text-sm font-medium text-slate-700"
            >
              Your name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block mb-1.5 text-sm font-medium text-slate-700"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Give your blog a title"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          {/* Paragraph */}
          <div>
            <label
              htmlFor="paragraph"
              className="block mb-1.5 text-sm font-medium text-slate-700"
            >
              Paragraph
            </label>
            <textarea
              id="paragraph"
              name="paragraph"
              rows="6"
              placeholder="Write your blog here..."
              className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          {/* Submit */}
          <button onClick={()=>{
            navigate("/feed")
          }}
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
