import { api } from "../../service/api";
import { useState } from "react";
import Button from "../../components/common/Button";
import useUser from "../../hooks/useUser";
import Toast from "../../components/common/Toast";

function ReligionCard({ religion, index, updateReligion, removeReligion }) {
  const [open, setOpen] = useState(false);

  const updateField = (field, value) => {
    updateReligion(index, {
      ...religion,
      [field]: value
    });
  };

  const addRef = () => {
    updateField("refs", [
      ...religion.refs,
      {
        id: Date.now(),
        content: ""
      }
    ]);
  };

  const updateRef = (refId, value) => {
    updateField(
      "refs",
      religion.refs.map((r) => (r.id === refId ? { ...r, content: value } : r))
    );
  };

  const removeRef = (refId) => {
    updateField(
      "refs",
      religion.refs.filter((r) => r.id !== refId)
    );
  };

  return (
    <div className="border rounded-xl p-4 bg-white shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <input
          type="text"
          placeholder="Religion Name"
          value={religion.name}
          onChange={(e) => updateField("name", e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 outline-none"
        />

        <div className="flex gap-2">
          <button type="button"
            onClick={() => setOpen((p) => !p)}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100"
          >
            {open ? "Hide Details" : "Show Details"}
          </button>

          <button type="button"
            onClick={() => removeReligion(index)}
            className="px-4 py-2 rounded-lg bg-red-500 text-white"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Collapsible */}
      {open && (
        <div className="space-y-4">
          <textarea
            placeholder="Answer"
            value={religion.answer}
            onChange={(e) => updateField("answer", e.target.value)}
            rows={4}
            className="w-full border rounded-lg p-3 resize-none"
          />

          <textarea
            placeholder="Discussion"
            value={religion.discussion}
            onChange={(e) => updateField("discussion", e.target.value)}
            rows={5}
            className="w-full border rounded-lg p-3 resize-none"
          />

          {/* References */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">References</h3>

              <button type="button"
                onClick={addRef}
                className="px-3 py-2 rounded-lg bg-black text-white"
              >
                + Add Ref
              </button>
            </div>

            {religion.refs.map((ref) => (
              <div key={ref.id} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={ref.content}
                  placeholder="Reference"
                  onChange={(e) => updateRef(ref.id, e.target.value)}
                  className="flex-1 border rounded-lg px-3 py-2"
                />

                <button type="button"
                  onClick={() => removeRef(ref.id)}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuastionCreate() {
  const [question, setQuestion] = useState({
    title: "",
    brief: "",
    religions: []
  });
  const { user, handleLogout } = useUser();
  const token = user?.token;
  const [loading, setLoading] = useState(false);

  const [showToast, setShowToast] = useState(false);
  const [msg, setMsg] = useState({
    type: "success",
    title: "Success",
    detail: ""
  });
  const submitQuestion = {
    title: question.title,
    brief: question.brief
  };

  const [savedId, setSavedId] = useState(null);
  async function onSave() {
    if (loading) return;
    setLoading(true);
    setShowToast(false);
    try {
      let questionId = savedId;
      if (questionId == null) {
        const created = await api("/compare/question", {
          method: "POST", body: submitQuestion, token
        });
        questionId = created.id;
        if (questionId == null) throw new Error("Check the question list before trying again.");
        setSavedId(questionId);
      }
      const results = await Promise.allSettled(question.religions.map(rel =>
        api("/compare/answer", {
          method: "POST", token,
          body: {
            question_id: questionId, answer: rel.answer, title: rel.name,
            discussion: rel.discussion, refs: rel.refs.map(item => item.content)
          }
        })
      ));
      const failed = question.religions.filter((_, i) => results[i].status === "rejected");
      if (failed.length) {
        setQuestion({ ...question, religions: failed });
        setMsg({ title: "Question saved", type: "error",
          detail: failed.length + " answer(s) could not be confirmed. Check and retry only these answers." });
      } else {
        setQuestion({ title: "", brief: "", religions: [] });
        setSavedId(null);
        setMsg({ title: "Success", type: "success", detail: "Question and answers saved." });
      }
    } catch (err) {
      if (err.status === 401) return handleLogout();
      setMsg({ type: "error", title: "Unable to save", detail: err.message });
    } finally {
      setShowToast(true);
      setLoading(false);
    }
  }
  const addReligion = () => {
    setQuestion((q) => ({
      ...q,
      religions: [
        ...q.religions,
        {
          id: Date.now(),
          name: "",
          answer: "",
          discussion: "",
          refs: []
        }
      ]
    }));
  };

  const updateReligion = (index, value) => {
    setQuestion((q) => ({
      ...q,
      religions: q.religions.map((r, i) => (i === index ? value : r))
    }));
  };

  const removeReligion = (index) => {
    setQuestion((q) => ({
      ...q,
      religions: q.religions.filter((_, i) => i !== index)
    }));
  };


  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onSave();
      }}
      className="max-w-5xl mx-auto px-4 py-8 md:px-8 space-y-8"
    >
      {/* Header */}
      {showToast && (
        <Toast msg={msg.detail} title={msg.title} theme={msg.type} />
      )}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Create Question
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Create a question record and add religion-specific answers.
          </p>
        </div>

        <button
          type="submit" disabled={loading}
          className="
        w-full md:w-auto
        px-6 py-3
        rounded-xl
        bg-black text-white
        font-medium
        transition-colors
        hover:bg-gray-800
        active:bg-gray-900
      "
        >
          {loading ? "Saving…" : savedId == null ? "Save Question" : "Retry answers"}
        </button>
      </div>

      <fieldset disabled={loading} className="space-y-8">
      {/* Question Information */}
      <div className="border rounded-2xl p-5 md:p-6 bg-white space-y-5">
        <h2 className="text-lg font-semibold">Question Information</h2>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>

          <input
            required
            type="text"
            placeholder="Enter question title..."
            readOnly={savedId != null} value={question.title}
            onChange={(e) =>
              setQuestion({
                ...question,
                title: e.target.value
              })
            }
            className="
          w-full
          rounded-xl
          border
          px-4 py-3
          outline-none
          transition-colors
          focus:border-black
        "
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Brief Description
          </label>

          <textarea
            placeholder="Write a brief description..."
            readOnly={savedId != null} value={question.brief}
            onChange={(e) =>
              setQuestion({
                ...question,
                brief: e.target.value
              })
            }
            rows={5}
            className="
          w-full
          rounded-xl
          border
          p-4
          resize-none
          outline-none
          transition-colors
          focus:border-black
        "
          />
        </div>
      </div>

      {/* Religions */}
      <div className="border rounded-2xl p-5 md:p-6 bg-white space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Religions</h2>
            <p className="text-sm text-gray-500">
              Add one or more religion entries.
            </p>
          </div>

          <button
            onClick={addReligion}
            type="button"
            className="
          w-full sm:w-auto
          px-5 py-3
          rounded-xl
          bg-black text-white
          font-medium
          transition-colors
          hover:bg-gray-800
          active:bg-gray-900
        "
          >
            + Add Religion
          </button>
        </div>

        <div className="space-y-4">
          {question.religions.length === 0 ? (
            <div
              className="
            border-2 border-dashed
            rounded-xl
            py-12
            text-center
            text-gray-500
          "
            >
              No religions added yet.
            </div>
          ) : (
            question.religions.map((religion, index) => (
              <ReligionCard
                key={religion.id}
                religion={religion}
                index={index}
                updateReligion={updateReligion}
                removeReligion={removeReligion}
              />
            ))
          )}
        </div>
      </div>
      </fieldset>
    </form>
  );
}
