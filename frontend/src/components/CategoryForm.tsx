import React, { useState } from "react";
import { TextField, Button } from "../vibes";
import { CategoryFormData } from "../types";

interface CategoryFormProps {
  existingCategories?: string[];
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function CategoryForm({
  existingCategories,
  onSubmit,
  onCancel,
  submitLabel = "Add Category",
}: CategoryFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Category name is required");
      return;
    }

    if (
      existingCategories?.some(
        (category) => category.toLowerCase() === trimmedName.toLowerCase(),
      )
    ) {
      setError("Category already exists");
      return;
    }

    setError(undefined);
    setIsSubmitting(true);

    try {
      await onSubmit({ name: trimmedName });
      setName("");
      if (onCancel) {
        onCancel();
      }
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to add category. Please try again.";
      setError(message);
      console.error("Category submission error:", submissionError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextField
        label="Category Name"
        type="text"
        placeholder="e.g. Groceries"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={error}
        fullWidth
        required
      />

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button type="submit" variant="primary" disabled={isSubmitting || !name.trim()} fullWidth>
          {isSubmitting ? "Adding..." : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
