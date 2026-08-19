import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Pencil, BarChart3, Mail, AlertCircle } from "lucide-react";
import * as surveyService from "../services/surveyService";

const TYPE_LABELS = {
  "short-answer": "Short answer",
  "long-answer": "Long answer",
  "multiple-choice": "Multiple choice",
  checkboxes: "Checkboxes",
  dropdown: "Dropdown",
  rating: "Rating (1–5)",
  "yes-no": "Yes / No",
  image: "Image question",
  "file-upload": "File upload",
};

export default function SurveyDetail() {
  const { id } = useParams();
  const [survey, setSurvey] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    surveyService
      .getSurveyById(id)
      .then(setSurvey)
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load survey"),
      );
  }, [id]);

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center text-gray-500 dark:text-gray-400">
        <AlertCircle size={24} className="mx-auto mb-2" />
        {error}
      </div>
    );
  }
  if (!survey) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center text-gray-500 dark:text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link
        to="/dashboard"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      >
        <ArrowLeft size={14} /> Back to dashboard
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl">{survey.title}</h1>
          {survey.description && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {survey.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-gray-400 dark:text-gray-500">
            <span>{survey.category}</span>
            <span>·</span>
            <span className="capitalize">{survey.status}</span>
            <span>·</span>
            <span>
              {survey.questions.length} question
              {survey.questions.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to={`/surveys/${survey._id}/edit`} className="btn-ghost btn-sm">
            <Pencil size={13} /> Edit
          </Link>
          <Link
            to={`/surveys/${survey._id}/analytics`}
            className="btn-ghost btn-sm"
          >
            <BarChart3 size={13} /> Analytics
          </Link>
          <Link
            to={`/surveys/${survey._id}/invite`}
            className="btn-ghost btn-sm"
          >
            <Mail size={13} /> Invite
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {survey.questions.map((q, i) => (
          <div key={q._id || i} className="card p-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                Q{String(i + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                {TYPE_LABELS[q.type] || q.type}
              </span>
            </div>
            <p className="text-[15px] font-medium text-gray-900 dark:text-gray-50">
              {q.question}
              {q.required && <span className="ml-1 text-red-500">*</span>}
            </p>

            {["multiple-choice", "checkboxes", "dropdown"].includes(q.type) &&
              q.options?.length > 0 && (
                <ul className="mt-3 flex flex-col gap-1.5">
                  {q.options.map((opt, oi) => (
                    <li
                      key={oi}
                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                      {opt}
                    </li>
                  ))}
                </ul>
              )}

            {q.type === "image" && q.imageUrl && (
              <img
                src={q.imageUrl}
                alt="Question asset"
                className="mt-3 h-32 w-auto rounded-lg border border-gray-200 object-cover dark:border-gray-700"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
