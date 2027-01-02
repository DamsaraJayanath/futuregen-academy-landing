"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Lang } from "@/data/hero";
import { register } from "@/data/register";

const fields = [
  { id: "name", type: "text", auto: "name" },
  { id: "mobile", type: "tel", auto: "tel" },
  { id: "password", type: "password", auto: "new-password" },
  { id: "confirm", type: "password", auto: "new-password" },
] as const;

type Field = (typeof fields)[number]["id"];

export default function RegisterForm() {
  const [lang, setLang] = useState<Lang>("si");
  const [values, setValues] = useState({ name: "", mobile: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [done, setDone] = useState(false);
  const t = register[lang];

  function submit(e: FormEvent) {
    e.preventDefault();
    const found: Partial<Record<Field, boolean>> = {};
    if (!values.name.trim()) found.name = true;
    const mobile = values.mobile.replace(/[\s-]/g, "");
    if (!/^(\+94|0)7\d{8}$/.test(mobile)) found.mobile = true;
    if (values.password.length < 8) found.password = true;
    if (!values.confirm || values.confirm !== values.password) found.confirm = true;
    setErrors(found);
    setDone(Object.keys(found).length === 0);
  }

  return (
    <div lang={lang} className="w-full max-w-md rounded-2xl bg-white p-6 text-[#141F3D] shadow-lg">
      <button type="button" onClick={() => setLang(lang === "si" ? "en" : "si")}
        className="ml-auto block text-base font-medium text-[#141F3D] underline">
        {t.switchTo}
      </button>
      <h1 className="mb-6 text-2xl font-bold">{t.title}</h1>
      <form onSubmit={submit} noValidate className="space-y-4">
        {fields.map(({ id, type, auto }) => (
          <div key={id}>
            <label htmlFor={id} className="mb-1 block text-base font-medium">{t[id]}</label>
            <input
              id={id} type={type} autoComplete={auto} value={values[id]}
              onChange={(e) => {
                setValues({ ...values, [id]: e.target.value });
                setDone(false);
              }}
              aria-invalid={!!errors[id]}
              aria-describedby={errors[id] ? `${id}-error` : undefined}
              className={`w-full rounded-lg border px-4 py-3 text-base ${errors[id] ? "border-red-600" : "border-slate-300"} focus:outline-2 focus:outline-[#141F3D]`}
            />
            {errors[id] && <p id={`${id}-error`} className="mt-1 text-base text-red-700">{t.errors[id]}</p>}
          </div>
        ))}
        <button type="submit" className="w-full rounded-full bg-[#F5B418] py-3 text-base font-bold text-[#141F3D] hover:bg-[#E5A50C]">
          {t.button}
        </button>
        {done && <p role="status" className="rounded-lg bg-green-50 p-3 text-base text-green-800">{t.done}</p>}
      </form>
      <p className="mt-4 text-center text-base">
        {t.haveAccount}{" "}
        <Link href="/login" className="font-semibold text-[#141F3D] underline">{t.login}</Link>
      </p>
    </div>
  );
}