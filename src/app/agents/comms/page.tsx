"use client";

import { useRef, useState } from "react";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function CommunicationAgentPage() {
  const {
    selectedTone,
    setTone,
    generateReport,
    reportReady,
    documents,
    uploadDocument,
    ragMessages,
    sendRagMessage,
  } = useAppState();
  const [question, setQuestion] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon comms">CM</span>
          <div>
            <div className="aw-agent-label">
              Agent 04 | Intelligent Client Communications
            </div>
            <h2 className="aw-name">Communication Agent</h2>
          </div>
          <span className="aw-badge running">Running</span>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Generate investor report</div>
            <div className="aw-field">
              <label>Tone</label>
              <div className="aw-toggle-btns">
                {["Professional", "Friendly", "Formal"].map((tone) => (
                  <button
                    key={tone}
                    className={`aw-toggle${selectedTone === tone ? " active" : ""}`}
                    onClick={() => setTone(tone)}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>
            <button className="aw-btn-run" onClick={generateReport}>
              Generate report
            </button>
            {reportReady ? (
              <div className="aw-report-preview">
                <div className="aw-rp-header">
                  Report generated | Pending compliance review
                </div>
                <div className="aw-rp-body">
                  Dear Investor,
                  <br />
                  <br />
                  Your <strong>Mid-Cap Growth Fund</strong> delivered a return of{" "}
                  <strong>+14.2%</strong> this quarter, outperforming the benchmark
                  by <strong>+2.8%</strong>.
                </div>
              </div>
            ) : (
              <div className="empty-state">
                Generate a report to preview investor-ready communication before it
                goes through compliance review.
              </div>
            )}
          </div>
          <div className="aw-card">
            <div className="aw-card-title">Upload document for RAG Q and A</div>
            <input
              ref={inputRef}
              type="file"
              className="file-input"
              accept=".pdf,.xlsx,.xls,.doc,.docx"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (file) {
                  uploadDocument(file.name);
                }
                event.currentTarget.value = "";
              }}
            />
            <button className="aw-btn-run" onClick={() => inputRef.current?.click()}>
              Choose file
            </button>
            {documents.length === 0 ? (
              <div className="empty-state">
                No source documents attached yet. Add factsheets, reports, or notes to enable source-backed Q and A.
              </div>
            ) : (
              <div className="aw-uploaded-files">
                {documents.slice(0, 4).map((document) => (
                  <div key={document.id} className="aw-file-item">
                    <span>{document.name}</span>
                    <span
                      className={`aw-file-badge${document.status === "Indexed" ? " indexed" : ""}`}
                    >
                      {document.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card aw-card-chat">
            <div className="aw-card-title">RAG document Q and A</div>
            <div className="aw-chat-window">
              {ragMessages.map((message) => (
                <div key={message.id} className={`aw-chat-msg ${message.role}`}>
                  <div
                    className="aw-chat-bubble"
                    dangerouslySetInnerHTML={{ __html: message.html }}
                  />
                </div>
              ))}
            </div>
            <div className="aw-chat-input-row">
              <input
                type="text"
                className="aw-chat-input"
                value={question}
                placeholder="Ask a question about your documents..."
                onChange={(event) => setQuestion(event.currentTarget.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && question.trim()) {
                    sendRagMessage(question);
                    setQuestion("");
                  }
                }}
              />
              <button
                className="aw-chat-send"
                onClick={() => {
                  if (!question.trim()) {
                    return;
                  }
                  sendRagMessage(question);
                  setQuestion("");
                }}
              >
                Go
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
