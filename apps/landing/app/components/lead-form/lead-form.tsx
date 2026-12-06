"use client"

import { Button } from "@repo/ui"
import { useActionState, useState } from "react"

import type { LeadFormState } from "./lead-form.types"
import { sendLead } from "./send-lead"

import styles from "./lead-form.module.scss"

const initialState: LeadFormState = { status: "idle", message: "" }

export function LeadForm() {
  const [state, action, pending] = useActionState(sendLead, initialState)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  return (
    <form action={action} className={styles.leadForm} aria-busy={pending}>
      {state.status !== "success" && (
        <>
          <label>
            Ваше имя
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            Электронная почта
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <div hidden>
            <label>
              Сайт
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <Button type="submit" size="l" isLoading={pending}>
            {pending ? "Отправляем…" : "Отправить заявку"}
          </Button>
        </>
      )}
      <p className={styles.formMessage} role="status" data-status={state.status}>
        {state.message}
      </p>
    </form>
  )
}
