"use client";

export default function DeleteButton({ title }: { title: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm(`Delete "${title}"? This removes the image from the site and cannot be undone.`)) {
          e.preventDefault();
        }
      }}
      className="text-sm text-red-700 underline underline-offset-4"
    >
      Delete
    </button>
  );
}
