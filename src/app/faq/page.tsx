"use client";

import { useMemo, useState } from "react";

const faqs = [
  {
    q: "How does the portfolio agent work?",
    a: "It runs optimization scenarios, proposes rebalances, and leaves every recommendation reviewable before execution.",
  },
  {
    q: "Can the compliance agent block risky language?",
    a: "Yes. It flags wording that may imply promises or guaranteed returns and keeps the audit trail visible.",
  },
  {
    q: "Does Chanakya support investor reporting?",
    a: "Yes. The communication workspace supports report generation, document uploads, and source-backed Q&A.",
  },
  {
    q: "Can teams use their own internal data?",
    a: "Yes. The platform is designed to sit on top of existing AMC systems and internal APIs.",
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(
    () =>
      faqs.filter((item) =>
        `${item.q} ${item.a}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  return (
    <section className="page active page-shell">
      <div className="faq-hero">
        <h1>Frequently Asked Questions</h1>
        <p>Everything you need to know about Chanakya and the AMC workflow.</p>
        <div className="faq-search">
          <input
            type="text"
            value={query}
            placeholder="Search questions..."
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
          <button type="button" onClick={() => setQuery("")}>
            {query ? "Clear" : "Search"}
          </button>
        </div>
      </div>

      <div className="faq-content">
        {filtered.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
              <button
                type="button"
                className="faq-q"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <h4>{item.q}</h4>
                <div className="faq-icon">{isOpen ? "-" : "+"}</div>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          );
        })}
        {filtered.length === 0 ? (
          <p className="faq-no-results">No questions matched your search.</p>
        ) : null}
      </div>
    </section>
  );
}
