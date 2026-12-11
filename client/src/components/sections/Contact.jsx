import { useRef, useState } from "react";
import { ArrowUpRight as FiArrowUpRight, Check as FiCheck, Github as FiGithub, Linkedin as FiLinkedin, Mail as FiMail, Phone as FiPhone, Send as FiSend } from "lucide-react";
import { profile, socials } from "../../data/portfolio.js";
import { sendContactMessage } from "../../services/api.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

const initialForm = { name: "", email: "", message: "" };
export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);
  const submissionInProgress = useRef(false);
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function handleSubmit(event) {
    event.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      const result = await sendContactMessage(form);
      setStatus({ type: "success", message: result.message || "Thanks for reaching out. Your message has been saved successfully." });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again or email me directly." });
    } finally {
      submissionInProgress.current = false;
      setSending(false);
    }
  }
  return (
    <section className="section-shell contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal><SectionHeading id="contact-title" eyebrow="Have something in mind?" title={<>Let’s make <span>it real.</span></>} copy="A role, an idea, or just a hello — my inbox is open." /></Reveal>
        <div className="contact-panel">
          <Reveal className="contact-intro">
            <span className="contact-big-mark">✳</span><h3>Good things start<br />with a conversation.</h3>
            <p>I’m always glad to hear about thoughtful teams and interesting problems. Tell me a little about yours.</p>
            <a className="contact-email" href={socials.email}><FiMail />{profile.email}<FiArrowUpRight /></a>
            <a className="contact-phone" href={`tel:${profile.phone.replace(/\s+/g, "")}`}><FiPhone />{profile.phone}<FiArrowUpRight /></a>
            <div className="contact-socials"><a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a><a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a><span>BASED IN {profile.location.toUpperCase()}</span></div>
            <a className="contact-resume" href={profile.resumePath}>Download resume <FiArrowUpRight /></a>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.08}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>WRITE A NOTE</span><span className="form-secure"><i />PRIVATE &amp; SECURE</span></div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" value={form.name} onChange={updateField} placeholder="How should I address you?" required minLength="2" maxLength="80" autoComplete="name" />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@company.com" required maxLength="254" autoComplete="email" />
              <label htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" value={form.message} onChange={updateField} placeholder="A little about what you have in mind..." required minLength="10" maxLength="3000" rows="4" />
              <div className="form-footer"><span>Usually replies within 1–2 days</span><button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? "Sending…" : <>Send message <FiSend /></>}</button></div>
              {status.message && <p className={"form-status " + status.type} role="status" aria-live="polite">{status.type === "success" && <FiCheck />}{status.message}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
