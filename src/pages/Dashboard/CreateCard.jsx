export default function CreateCard({
  title,
  setTitle,
  content,
  setContent,
  link,
  setLink,
  type,
  setType,
  loading,
  onSubmit,
}) {
  return (
    <div className="mx-auto w-full  mt-15">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Create New Card</h2>
          <p className="mt-1 text-sm text-slate-500">
            Add Quran or Arabic learning content.
          </p>
        </div>

        <div className="space-y-5">
          {/* Header */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Header
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Card title..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Content */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Content
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the content here..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* YouTube Link */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              YouTube Link
            </label>
            <input
              type="url"
              required
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://youtube.com/..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("quran")}
                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  type === "quran"
                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                    : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Quran
              </button>

              <button
                type="button"
                onClick={() => setType("arabic")}
                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  type === "arabic"
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Arabic
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full  rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Card"}
          </button>
        </div>
      </form>
    </div>
  );
}
