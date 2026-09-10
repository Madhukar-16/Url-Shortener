import { useState } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { isValidUrl } from "../lib/utils";
import { api } from "../lib/api";

export default function ShortenForm({ onShortened }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please enter a URL to shorten");
      return;
    }
    if (!isValidUrl(url.trim())) {
      setError("Enter a valid URL, including https://");
      return;
    }

    setLoading(true);
    try {
      const result = await api.shorten(url.trim());
      onShortened?.(result);
      setUrl("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input
            type="text"
            inputMode="url"
            placeholder="https://your-long-url.com/goes-here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={!!error}
            aria-label="Long URL"
            aria-invalid={!!error}
            aria-describedby={error ? "shorten-error" : undefined}
            className="h-13 text-base sm:h-14"
          />
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Shortening…
            </>
          ) : (
            <>
              Shorten URL
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
      {error && (
        <p id="shorten-error" role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
