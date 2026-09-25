import React from "react";
import { Link } from "react-router-dom";
import { Tag } from "../components/UI";
import SEO from "../components/SEO";

export default function ContactSuccess() {
  return (
    <div className="container-page py-24 text-center">
      <SEO
        title="Message Sent"
        description="Thanks for reaching out to Sociesto — we'll be in touch within 24 hours."
        path="/contact/success"
        noIndex
      />
      <Tag>Success</Tag>
      <h1 className="font-georgia mt-6 text-4xl font-bold text-ink">Thanks — your message is on its way.</h1>
      <p className="mt-4 max-w-2xl mx-auto text-ink/70">
        We received your message and will respond within 24 hours. Meanwhile, feel free to explore our services or check out recent work.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link to="/" className="btn-outline">Home</Link>
        <Link to="/services" className="btn-primary">Explore Services</Link>
        <Link to="/contact" className="btn-ghost">Send Another Message</Link>
      </div>
    </div>
  );
}
