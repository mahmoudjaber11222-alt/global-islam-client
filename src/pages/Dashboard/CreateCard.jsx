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
  imgLink,
  setImgLink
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

          {/* Youtube Image */}
          <div className="space-y-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                YouTube Video ID
              </label>

              <input
                type="text"
                required
                value={imgLink}
                onChange={(e) => setImgLink(e.target.value)}
                placeholder="Example: dQw4w9WgXcQ"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                Enter only the YouTube Video ID. It will be used automatically
                to get the video's thumbnail image.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-blue-200 bg-blue-50">
              <details className="group">
                <summary className="flex cursor-pointer items-center justify-between px-4 py-3 font-medium text-blue-900">
                  <span>📖 How do I find the YouTube Video ID?</span>
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>

                <div className="border-t border-blue-200 px-4 py-4 text-sm text-slate-700">
                  <p className="mb-4">Follow these simple steps:</p>

                  <ol className="list-decimal space-y-4 pl-5">
                    <li>Open the YouTube video you want to use.</li>

                    <li>
                      Look at the address bar at the top of your browser.
                      <div className="mt-2 rounded-lg bg-white p-3 text-xs text-slate-600 break-all">
                        https://www.youtube.com/watch?v=
                        <span className="font-semibold text-blue-700">
                          dQw4w9WgXcQ
                        </span>
                      </div>
                    </li>

                    <li>
                      Find the text that comes after
                      <code className="mx-1 rounded bg-slate-100 px-1 py-0.5">
                        ?v=
                      </code>
                      .
                    </li>

                    <li>
                      In this example, the Video ID is:
                      <div className="mt-2 rounded-lg bg-white p-3 text-center font-mono text-base font-bold text-blue-700">
                        dQw4w9WgXcQ
                      </div>
                    </li>

                    <li>
                      Copy only this part:
                      <div className="mt-2 rounded-lg bg-white p-3 text-center font-mono text-base font-bold text-blue-700">
                        dQw4w9WgXcQ
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        ❌ Do not copy the entire YouTube link.
                      </p>
                    </li>

                    <li>
                      Paste the Video ID into the field above. The thumbnail
                      image will be generated automatically.
                    </li>
                  </ol>

                  <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-900">
                    💡 <strong>Quick Tip:</strong> If the video link is:
                    <div className="mt-2 rounded bg-white p-2 font-mono text-xs break-all">
                      https://www.youtube.com/watch?v=dQw4w9WgXcQ
                    </div>
                    then enter only:
                    <div className="mt-2 rounded bg-white p-2 text-center font-mono font-bold text-emerald-700">
                      dQw4w9WgXcQ
                    </div>
                  </div>
                </div>
              </details>
            </div>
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
