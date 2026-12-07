"use client";

import { useRef, useState } from "react";
import {
  compressCourseImage,
  resolveCourseImage,
} from "./courseImages";

const courseImages = [
  { label: "React", value: "/images/reactjs.jpg" },
  { label: "Node.js", value: "/images/nodejs.jpg" },
  { label: "MongoDB", value: "/images/mongodb.jpg" },
  { label: "Tesla Bot", value: "/images/teslabot.jpg" },
  { label: "USMC", value: "/images/USMC.jpeg" },
];

export default function CourseImagePicker({
  image,
  onChange,
}: {
  image: string;
  onChange: (image: string) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  const custom = Boolean(image) &&
    !courseImages.some(item => item.value === image);

  const upload = async (file?: File) => {
    if (!file) return;

    setProcessing(true);
    setError("");

    try {
      onChange(await compressCourseImage(file));
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to upload image."
      );
    } finally {
      setProcessing(false);

      if (fileInput.current) {
        fileInput.current.value = "";
      }
    }
  };

  return (
    <div className="wd-course-image-picker">
      <label htmlFor="wd-course-image">
        Course Image
      </label>

      <select
        id="wd-course-image"
        value={custom ? "__custom" : image}
        disabled={processing}
        onChange={e => {
          if (e.target.value !== "__custom") {
            onChange(e.target.value);
            setError("");
          }
        }}
      >
        <option value="">No Image</option>

        {custom && (
          <option value="__custom">Custom Image</option>
        )}

        {courseImages.map(item => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      {image ? (
        <img
          src={resolveCourseImage(image)}
          alt="Course image preview"
          className="wd-course-image-preview"
        />
      ) : (
        <div className="wd-course-image-placeholder">
          No Course Image
        </div>
      )}

      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        style={{ display: "none" }}
        onChange={e => upload(e.target.files?.[0])}
      />

      <div className="wd-image-actions">
        <button
          type="button"
          disabled={processing}
          onClick={() => fileInput.current?.click()}
        >
          {processing
            ? "Processing..."
            : image
            ? "Replace Image"
            : "Upload Image"}
        </button>

        {image && (
          <button
            type="button"
            className="wd-remove-image"
            disabled={processing}
            onClick={() => {
              onChange("");
              setError("");
            }}
          >
            Remove Image
          </button>
        )}
      </div>

      <small>
        JPG, PNG or WebP. Images are automatically compressed.
      </small>

      {error && (
        <p className="wd-image-error">{error}</p>
      )}
    </div>
  );
}
