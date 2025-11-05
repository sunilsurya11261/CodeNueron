// import React from "react";
import React, { useState, useEffect } from "react";


const PrivacyPolicy = () => {
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  return (
    <section className="bg-gray-950 text-gray-300 min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 text-center">
          Privacy Policy
        </h1>
        <p className="text-center text-gray-400 mb-12">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        {/* Content */}
        <div className="space-y-8 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Introduction</h2>
            <p>
              Welcome to <span className="text-indigo-400 font-semibold">CodeNeuron SoftTech</span>.
              We value your trust and are committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, and safeguard your information when you use our website
              or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email address, phone number,
              and any details you provide when contacting us or registering for our services.
            </p>
            <p className="mt-2">
              Additionally, we may collect non-personal data such as browser type, IP address, and
              usage patterns to improve our platform experience.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>To provide and improve our educational services</li>
              <li>To communicate important updates or offers</li>
              <li>To respond to queries and support requests</li>
              <li>To maintain platform security and prevent fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Data Protection</h2>
            <p>
              We implement strong security measures to protect your data against unauthorized
              access, alteration, disclosure, or destruction. However, please note that no method of
              transmission over the internet is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Third-Party Services</h2>
            <p>
              Our website may contain links to third-party services such as payment gateways or
              analytics tools. We are not responsible for the privacy practices of these external
              sites and encourage you to review their respective policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Your Rights</h2>
            <p>
              You have the right to access, update, or delete your personal data. To exercise these
              rights, please contact us at{" "}
              <span className="text-indigo-400">support@codeneuron.in</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. Any changes will be reflected on this
              page with an updated “Last Updated” date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">8. Contact Us</h2>
            <p>
              If you have any questions about our privacy practices, please contact us at:{" "}
              <span className="text-indigo-400">support@codeneuron.in</span>.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-semibold">CodeNeuron SoftTech</span>. All rights
          reserved.
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
