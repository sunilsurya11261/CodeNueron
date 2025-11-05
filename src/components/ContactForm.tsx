import React, { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // ✅ Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Handle form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("📩 Form submitted:", formData);
    alert("Thank you! We’ll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Get in Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions or suggestions? We’d love to hear from you.
          </p>
        </div>

        {/* ---------- Main Contact Section ---------- */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left SVG Image */}
          <motion.img
            src="https://ineuron.ai/images/contactUs/employeesHelpingCustomers.svg"
            alt="Contact Illustration"
            className="w-full md:w-1/2 max-h-[400px] object-contain"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* Right Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
          >
            <Input
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <Input
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="md:col-span-2"
            />
            <Textarea
              name="message"
              placeholder="Your Message..."
              value={formData.message}
              onChange={handleChange}
              className="md:col-span-2"
            />
            <Button
              type="submit"
              className="w-full md:col-span-2 bg-gray-900 text-white py-2 rounded-xl hover:bg-gray-800"
            >
              Send Message
            </Button>
          </form>
        </div>

        {/* ---------- Footer ---------- */}
        <footer className="py-8 border-t text-center text-sm text-gray-600 mt-16">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold">CodeNeuron SoftTech</span>. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default ContactForm;
