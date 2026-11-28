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
    title: "Target careers",
    text: "Civilian jobs that match your military job, from a U.S. government occupation database called O*NET. You choose the ones you want.",
  },
  {
    title: "Resume",
    text: "The app writes a resume for a target career from what you entered. You can edit it.",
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
    a: "It sees your target career, your jobs and what you did in them, your education and certifications, and anything you type into the boxes that say they go to the AI. It never receives your name, phone number, email, address, or profile links. We add your contact details to the resume ourselves, after the AI is done.",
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
            STAR Civilian is a web app that helps military veterans turn their experience into a
            civilian resume and interview answers. You enter your military job and your experience,
            choose the civilian careers you are interested in, and the app uses AI to write a resume
            tailored to each one, using only what you entered. It also gives you example interview
            answers and a neutral comparison of how your experience fits a job. STAR stands for
            Situation, Task, Action, Result, a common way to answer interview questions.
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
            translates your experience into civilian language, shows which careers it connects to,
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
                <section aria-labelledby="tips-h">
          <h2 id="tips-h">Tips for getting the best results</h2>

          <h3>Using STAR Civilian</h3>
          <ul className="about-steps">
            <li>
              <strong>Write more than you think you need.</strong> Add as much detail as you can to each
              position, in your own words. Rambling is fine. The AI turns it into resume language.
            </li>
            <li>
              <strong>Include things that don't seem important.</strong> Training someone, covering a
              shift, fixing a process, or running a small project can matter to a civilian employer
              even if it was just part of the job.
            </li>
            <li>
              <strong>Split your military career into separate positions.</strong> If your
              responsibilities or level changed, add each one as its own position. An E-2 medic and an
              E-7 NCOIC do very different work. Separate entries show how you grew and keep each
              accomplishment with the role where it happened.
            </li>
            <li>
              <strong>The AI only uses what you wrote.</strong> It is told not to invent anything, but
              read every line and check the dates, numbers, and job titles against your own records.
            </li>
            <li>
              <strong>Use the comparison to find gaps.</strong> It shows where your experience matches a
              job and where it may not. If it points to something you have done but did not write down,
              add it to that position and create a new resume.
            </li>
            <li>
              <strong>Run Update Comparison after adding experience.</strong> New details will not show
              up until you run it again.
            </li>
            <li>
              <strong>Use My Words.</strong> It rewrites your own interview answer into a clear STAR
              structure.
            </li>
            <li>
              <strong>STAR answers are examples.</strong> They are pulled from your resume to show how
              you could answer a question. In a real interview, use your own stories and your own words.
            </li>
            <li>
              <strong>Read real job postings for the job you want.</strong> If a posting asks for
              something you have done, add it to your experience, or write it in "Anything else to
              include" when you generate your resume. Describe what you did in your own words. 
            </li>
            <li>
              <strong>Want more detail on a job?</strong> STAR Civilian gets its career information from
              O*NET, a free career database sponsored by the U.S. Department of Labor. For more detail,
              including career outlook, visit{" "}
              <a href="https://www.onetonline.org" target="_blank" rel="noopener noreferrer">O*NET OnLine</a>.
            </li>
          </ul>

          <h3>General Resume tips</h3>
          <ul className="about-steps">
            <li>Use numbers where you can: team size, budget, time saved.</li>
            <li>Usually include the last 10 to 15 years. Older experience can be one short line.</li>
            <li>Take your time. No one knows your experience like you do. Building a
              strong resume is a marathon, not a sprint, and the effort you put in now pays off in
              every application you send later.
            </li>
             <li>
              Ask a veteran who has made a similar move, or someone who works in the field, to read
              your resume.
            </li>
          </ul>

          <h3>General Interview tips</h3>
          <ul className="about-steps">
            <li>Prepare five or six stories you can adapt to different questions.</li>
            <li>Say what you did, not just what the team did.</li>
            <li>Research the company, and prepare two or three questions to ask them.</li>
            <li>Practice out loud, and time yourself.</li>
            <li>Send a short thank-you afterward.</li>

          </ul>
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