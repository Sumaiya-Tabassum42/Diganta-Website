"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type FormState = {
  type: "idle" | "success" | "error"
  message: string
}

export function ContactForm() {
  const [status, setStatus] = useState<FormState>({ type: "idle", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: "idle", message: "" })

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = (await response.json()) as { message?: string }

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.message ?? "We could not send your message right now.",
        })
        return
      }

      form.reset()
      setStatus({
        type: "success",
        message: result.message ?? "Your message has been sent.",
      })
    } catch {
      setStatus({
        type: "error",
        message: "We could not reach the server. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120} placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@example.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Query / Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          maxLength={4000}
          placeholder="Tell us what you want to discuss."
          className="min-h-36 resize-y"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={isSubmitting} className="min-h-11 gap-2">
          <Send className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? "Sending" : "Send message"}
        </Button>
        <p
          aria-live="polite"
          className={`min-h-5 text-sm ${
            status.type === "success"
              ? "text-emerald-700"
              : status.type === "error"
                ? "text-red-600"
                : "text-slate-500"
          }`}
        >
          {status.message}
        </p>
      </div>
    </form>
  )
}
