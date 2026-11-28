import { MdArrowOutward, MdCopyright, MdSend } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
    sendContactMessage,
    validateContactForm,
    type ContactErrors,
    type ContactValues
} from "../utils/contactForm";

gsap.registerPlugin(ScrollTrigger);

type SubmitStatus = "idle" | "sending" | "success" | "error";

const EMPTY_VALUES: ContactValues = { name: "", email: "", message: "" };

const Contact = () => {
    const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
    const [errors, setErrors] = useState<ContactErrors>({});
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const timers = useRef<number[]>([]);
    const sendingRef = useRef(false);

    const schedule = (callback: () => void, delay: number) => {
        const id = window.setTimeout(callback, delay);
        timers.current.push(id);
    };

    useEffect(() => {
        const contactTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: ".contact-section",
                start: "top 80%",
                end: "bottom center",
                toggleActions: "play none none none",
            },
        });

        // Animate title from bottom
        contactTimeline.fromTo(
            ".contact-section h3",
            {
                opacity: 0,
                y: 50,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
            }
        );

        // Animate contact boxes with stagger from bottom
        contactTimeline.fromTo(
            ".contact-box",
            {
                opacity: 0,
                y: 50,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: "power3.out",
            },
            "-=0.4"
        );

        // Clean up
        return () => {
            contactTimeline.kill();
        };
    }, []);

    useEffect(() => {
        const pendingTimers = timers.current;
        return () => {
            pendingTimers.forEach((id) => window.clearTimeout(id));
        };
    }, []);

    useEffect(() => {
        if (!toast) return;
        const id = window.setTimeout(() => setToast(null), 3000);
        return () => window.clearTimeout(id);
    }, [toast]);

    const updateField =
        (field: keyof ContactValues) =>
        (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const value = event.target.value;
            setValues((previous) => ({ ...previous, [field]: value }));
            setErrors((previous) => ({ ...previous, [field]: undefined }));
        };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (sendingRef.current) return;

        const foundErrors = validateContactForm(values);
        if (Object.keys(foundErrors).length > 0) {
            setErrors(foundErrors);
            setToast({ type: "error", text: "Please check the highlighted fields." });
            return;
        }

        sendingRef.current = true;
        setStatus("sending");
        try {
            await sendContactMessage(config.contact.formEndpoint, values);
            setStatus("success");
            setToast({ type: "success", text: "Message sent successfully!" });
            schedule(() => setValues(EMPTY_VALUES), 300);
            schedule(() => setStatus("idle"), 2000);
        } catch (error) {
            const message =
                error instanceof Error && error.message
                    ? error.message
                    : "Oops! Something went wrong.";
            setStatus("error");
            setToast({ type: "error", text: message });
            schedule(() => setStatus("idle"), 2000);
        } finally {
            sendingRef.current = false;
        }
    };

    const buttonLabel =
        status === "sending" ? "Sending..." :
        status === "success" ? "Sent!" :
        status === "error" ? "Error!" :
        "Send";

    return (
        <div className="contact-section section-container" id="contact">
            <div className="contact-container">
                <h3>{config.developer.fullName}</h3>
                <div className="contact-flex">
                    <div className="contact-box contact-form-box">
                        <h4>Send a message</h4>
                        <form
                            className="contact-form"
                            action={config.contact.formAction}
                            method="POST"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            <input type="hidden" name="_subject" value="New message from portfolio website" />
                            <input type="hidden" name="_captcha" value="false" />

                            <div className="form-field">
                                <label htmlFor="contact-name">Name</label>
                                <input
                                    id="contact-name"
                                    className={`form-control${errors.name ? " error" : ""}`}
                                    type="text"
                                    name="name"
                                    value={values.name}
                                    onChange={updateField("name")}
                                    required
                                    aria-invalid={Boolean(errors.name)}
                                />
                                {errors.name && <span className="form-error">{errors.name}</span>}
                            </div>

                            <div className="form-field">
                                <label htmlFor="contact-email">Email</label>
                                <input
                                    id="contact-email"
                                    className={`form-control${errors.email ? " error" : ""}`}
                                    type="email"
                                    name="email"
                                    value={values.email}
                                    onChange={updateField("email")}
                                    required
                                    aria-invalid={Boolean(errors.email)}
                                />
                                {errors.email && <span className="form-error">{errors.email}</span>}
                            </div>

                            <div className="form-field">
                                <label htmlFor="contact-message">Message</label>
                                <textarea
                                    id="contact-message"
                                    className={`form-control${errors.message ? " error" : ""}`}
                                    name="message"
                                    rows={3}
                                    value={values.message}
                                    onChange={updateField("message")}
                                    required
                                    aria-invalid={Boolean(errors.message)}
                                />
                                {errors.message && <span className="form-error">{errors.message}</span>}
                            </div>

                            <button
                                type="submit"
                                className={`submit-btn ${status}`}
                                disabled={status === "sending"}
                                aria-busy={status === "sending"}
                            >
                                <span>{buttonLabel}</span>
                                <MdSend className={status === "sending" ? "spinning" : undefined} />
                            </button>
                        </form>
                    </div>

                    <div className="contact-box">
                        <h4>Email</h4>
                        <p>
                            <a href={`mailto:${config.contact.email}`} data-cursor="disable">
                                {config.contact.email}
                            </a>
                        </p>
                        <h4>Location</h4>
                        <p>
                            <span>{config.social.location}</span>
                        </p>
                    </div>
                    <div className="contact-box">
                        <h4>Social</h4>
                        <a
                            href={config.contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Github <MdArrowOutward />
                        </a>
                        <a
                            href={config.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Linkedin <MdArrowOutward />
                        </a>
                    </div>
                    <div className="contact-box">
                        <h2>
                            Designed and Developed <br /> by <span>{config.developer.fullName}</span>
                        </h2>
                        <h5>
                            <MdCopyright /> {new Date().getFullYear()}
                        </h5>
                    </div>
                </div>
            </div>

            {toast && (
                <div
                    key={`${toast.type}-${toast.text}`}
                    className={`contact-toast ${toast.type}`}
                    role="status"
                    aria-live="polite"
                >
                    {toast.text}
                </div>
            )}
        </div>
    );
};

export default Contact;
