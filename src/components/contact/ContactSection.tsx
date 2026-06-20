"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Check } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const nextStep = () => {
    if (step === 1 && !formData.name.trim()) return;
    if (step === 2 && !formData.email.trim()) return;

    setStep((prev) => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      alert("Message Sent Successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setStep(1);
    } catch (error) {
      console.error(error);
      alert("Failed to send message");
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-10 md:py-20 flex justify-center"
    >
      <div className="w-full max-w-5xl px-4">
        <div
          className="
            rounded-[32px]
            border border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
            shadow-[0_0_60px_rgba(255,255,255,0.04)]
            p-5 md:p-12
          "
        >
          {/* Progress */}
          <div className="mb-10 md:mb-14">
            <div className="flex items-center justify-center">
              {[1, 2, 3].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center"
                >
                  <div
                    className={`
                    flex items-center justify-center
                    rounded-full font-semibold transition-all duration-300

                    w-10 h-10 text-sm
                    md:w-14 md:h-14 md:text-lg

                    ${
                      step >= item
                        ? "bg-white text-black"
                        : "bg-white/10 text-white"
                    }
                  `}
                  >
                    {step > item ? (
                      <Check size={18} />
                    ) : (
                      item
                    )}
                  </div>

                  {index !== 2 && (
                    <div
                      className={`
                        h-[2px]
                        w-10 md:w-40
                        transition-all
                        ${
                          step > item
                            ? "bg-cyan-400"
                            : "bg-white/10"
                        }
                      `}
                    />
                  )}
                </div>
              ))}
            </div>

            <p className="text-center text-zinc-400 mt-4 text-sm md:text-base">
              Step {step} of 3
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* STEP 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <h2 className="text-3xl md:text-5xl font-bold text-white">
                    What's your name?
                  </h2>

                  <p className="text-zinc-400 mt-3">
                    Let's start with an introduction.
                  </p>

                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="
                      mt-6
                      w-full
                      rounded-xl
                      bg-white/5
                      border border-white/10
                      px-4 py-4 md:px-5 md:py-5
                      text-white
                      outline-none
                      focus:border-cyan-400
                    "
                  />

                  <button
                    type="button"
                    onClick={nextStep}
                    className="
                      mt-6
                      w-full
                      py-4 md:py-5
                      rounded-xl
                      bg-white
                      text-black
                      font-semibold
                      hover:scale-[1.02]
                      transition
                    "
                  >
                    Continue
                  </button>
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <h2 className="text-3xl md:text-5xl font-bold text-white">
                    Your Email?
                  </h2>

                  <p className="text-zinc-400 mt-3">
                    I'll use this to reply.
                  </p>

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="
                      mt-6
                      w-full
                      rounded-xl
                      bg-white/5
                      border border-white/10
                      px-4 py-4 md:px-5 md:py-5
                      text-white
                      outline-none
                      focus:border-cyan-400
                    "
                  />

                  <div className="grid grid-cols-2 gap-3 md:gap-4 mt-6">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="
                        py-4 md:py-5
                        rounded-xl
                        bg-white/10
                        text-white
                      "
                    >
                      Back
                    </button>

                    <button
                      type="button"
                      onClick={nextStep}
                      className="
                        py-4 md:py-5
                        rounded-xl
                        bg-white
                        text-black
                        font-semibold
                      "
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <h2 className="text-3xl md:text-5xl font-bold text-white">
                    Send Message
                  </h2>

                  <p className="text-zinc-400 mt-3">
                    Tell me about your project.
                  </p>

                  <textarea
                    rows={6}
                    name="message"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="
                      mt-6
                      w-full
                      rounded-xl
                      bg-white/5
                      border border-white/10
                      px-4 py-4 md:px-5 md:py-5
                      text-white
                      outline-none
                      resize-none
                      focus:border-cyan-400
                    "
                  />

                  <div className="grid grid-cols-2 gap-3 md:gap-4 mt-6">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="
                        py-4 md:py-5
                        rounded-xl
                        bg-white/10
                        text-white
                      "
                    >
                      Back
                    </button>

                    <button
                      type="submit"
                      className="
                        py-4 md:py-5
                        rounded-xl
                        bg-white
                        text-black
                        font-semibold
                        hover:scale-[1.02]
                        transition
                      "
                    >
                      Send Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}