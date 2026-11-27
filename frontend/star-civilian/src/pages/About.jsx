// src/pages/About.jsx
// Public "About" page: what the app is, how it works, and how the AI is used.
// It needs no login, so veterans can read it before they sign up.
import { Link } from "react-router-dom";
import "../css-styling/About.css";

const STEPS = [
  {
    title: "Profile",
    text: "Your name, contact details, branch, and military job code.",
  },
  {
    title: "Experience",
    text: "Your military and civilian jobs, plus education, training, and certifications.",
  },
  {
    title: "Target jobs",
    text: "Civilian jobs that match your military job, from a U.S. government occupation database called O*NET. You choose the ones you want.",
  },
  {
    title: "Resume",
    text: "The app writes a resume for a target job from what you entered. You can edit it.",
  },
  {
    title: "STAR answers",
    text: "Example interview answers based on your resume, and a way to turn your own story into a STAR answer.",
  },
];

const AI_QUESTIONS = [
  {
    q: "What does the AI do here?",
    a: "An AI (Anthropic's Claude) writes the resume and the interview examples, and rewrites your own answers when you ask it to. It also writes the optional \"How do I fit?\" comparison. Job matches, salary, and school search come from public databases, not the AI.",
  },
  {
    q: "What does the AI see, and what does it never see?",
    a: "It sees your target job, your jobs and what you did in them, your education and certifications, and anything you type into the boxes that say they go to the AI. It never receives your name, phone number, email, address, or profile links. We add your contact details to the resume ourselves, after the AI is done.",
  },
  {
    q: "What should I never type into the boxes?",
    a: "Personal or confidential information such as phone numbers, addresses, ID numbers, or classified or controlled military information. What you type in those boxes is sent to an AI service as written.",
  },
  {
    q: "Can the AI make mistakes?",
    a: "Yes. It is told to use only your facts and never invent numbers or results, and it leaves a [bracket] when something is missing. It can still get things wrong. Read every line, and check each date, number, and job title against your own records before you use anything.",
  },
  {
    q: "Are the interview answers scripts?",
    a: "No. They are examples based on your resume, to show you which of your experiences could answer each question. Your real interview answers come from your own stories. The \"Use My Words\" button helps you shape your own story into STAR form.",
  },
  {
    q: "Will the app tell me whether to apply for a job?",
    a: "No. It shows how your experience connects to a job and how to close any gaps. The decision is yours.",
  },
];

export default function About() {
  // Logged in? Back goes to the dashboard. Otherwise back goes to the login page.
  const backTo = localStorage.getItem("token") ? "/dashboard" : "/";

  return (
    <div className="exp">
      <main className="exp-main about">
        <div className="exp-head">
          <h1>About STAR Civilian</h1>
        </div>

        <section aria-labelledby="what-h">
          <h2 id="what-h">What is STAR Civilian?</h2>
          <p>
            STAR Civilian helps military veterans move into civilian jobs. You enter your
            military job and your experience, choose civilian jobs you are interested in, and
            the app helps you write a tailored resume and practice interview answers. STAR
            stands for Situation, Task, Action, Result, a common way to answer interview
            questions.
          </p>
            <p>
            <strong>Is this an official VA or military site?</strong> No. STAR Civilian is an
            independent capstone project developed by four women veterans. It is not affiliated
            with or endorsed by the U.S. Department of Veterans Affairs or the Department of
            Defense.
          </p>
        </section>

        <section aria-labelledby="problem-h">
          <h2 id="problem-h">What problem does it solve?</h2>
          <p>
            Military experience is hard to explain to a civilian hiring manager. Job codes,
            ranks, and acronyms do not mean much outside the service, and many veterans do not
            realize how much of what they did applies to civilian work. STAR Civilian
            translates your experience into civilian language, shows which jobs it connects to,
            and helps you prepare to talk about it.
          </p>
        </section>

        <section aria-labelledby="how-h">
          <h2 id="how-h">How does it work?</h2>
          <ol className="about-steps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <strong>{s.title}:</strong> {s.text}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ai-h">
          <h2 id="ai-h">Questions about the AI</h2>
          {AI_QUESTIONS.map(({ q, a }) => (
            <details key={q} className="about-q">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <Link to={backTo} className="btn btn-outline">
          Back
        </Link>
      </main>
    </div>
  );
}