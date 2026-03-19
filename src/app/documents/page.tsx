"use client";

import { useRef } from "react";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function DocumentsPage() {
  const { documents, uploadDocument } = useAppState();
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon comms">DC</span>
          <div>
            <div className="aw-agent-label">Workspace</div>
            <h2 className="aw-name">Documents</h2>
          </div>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Upload document</div>
            <p className="aw-card-sub">
              Add PDFs, Excel files, or Word notes to expand the shared knowledge base.
            </p>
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
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Indexed documents</div>
            {documents.length === 0 ? (
              <div className="empty-state">
                No documents have been added yet. Upload a file to start building the
                shared research and reporting context.
              </div>
            ) : (
              <div className="aw-uploaded-files">
                {documents.map((document) => (
                  <div key={document.id} className="aw-file-item">
                    <span>
                      {document.name}
                      <small className="file-meta">{document.kind}</small>
                    </span>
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
      </div>
    </ProtectedShell>
  );
}
