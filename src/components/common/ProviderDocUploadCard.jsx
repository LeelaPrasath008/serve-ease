import { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Upload, FileText, CheckCircle2, Trash2, AlertCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

const DOC_TYPES = [
  "Aadhaar Card (Demo)",
  "PAN Card (Demo)",
  "Driving Licence",
  "Trade / Skill Certificate",
  "Address Proof",
  "Business Registration"
];

export default function ProviderDocUploadCard({ compact = false }) {
  const { user, submitProviderVerification } = useApp();
  const status = user?.verificationStatus || "Not Submitted";
  const isVerified = status === "Verified" && Boolean(user?.verifiedProviderId);

  const [docs, setDocs] = useState(user?.verificationDocuments || []);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [docRef, setDocRef] = useState("");
  const [fileName, setFileName] = useState("");
  const [note, setNote] = useState(user?.verificationEvidence || "");
  const [error, setError] = useState("");

  if (isVerified) return null;

  const handleAddDoc = () => {
    setError("");
    if (!fileName.trim()) {
      setError("Please choose a file to upload for this document.");
      return;
    }
    const newDoc = {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type: docType,
      fileName: fileName.trim(),
      refNumber: docRef.trim() || `DEMO-DOC-${Math.floor(100 + Math.random() * 900)}`,
      uploadedAt: new Date().toISOString().slice(0, 10)
    };
    setDocs((old) => [...old, newDoc]);
    setFileName("");
    setDocRef("");
  };

  const removeDoc = (id) => {
    setDocs((old) => old.filter((d) => d.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (docs.length < 2) {
      setError("Please upload at least 2 documents (e.g., Aadhaar Card + Trade License / Address Proof) to submit for verification.");
      return;
    }
    submitProviderVerification(
      note.trim() || `${docs.length} verification documents uploaded (Demo)`,
      docs
    );
  };

  if (status === "Pending Verification" || status === "Under Review") {
    return (
      <motion.div
        className="panel doc-upload-banner"
        style={{ padding: compact ? 18 : 22, marginBottom: 22 }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span className="admin-action-icon gold-bg"><ShieldCheck size={20} /></span>
          <div style={{ flex: 1, minWidth: 220 }}>
            <span className="section-topline" style={{ marginBottom: 4 }}>VERIFICATION IN PROGRESS</span>
            <strong>{status} — {user?.verificationDocuments?.length || docs.length} document(s) under Admin review</strong>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "0.86rem" }}>
              Once Admin reviews your uploaded documents and approves your profile, your permanent <code>SE-PRV-YYYY-XXXX</code> Provider ID and Verified Badge will appear automatically.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="panel doc-upload-banner"
      style={{ padding: compact ? 20 : 24, marginBottom: 24 }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <span className="section-topline" style={{ marginBottom: 4 }}>
            ACTION REQUIRED · UPLOAD 2 DOCUMENTS TO GET VERIFIED
          </span>
          <h3 style={{ margin: "0 0 4px" }}>Verify Your Provider Identity (SVPI)</h3>
          <p className="muted" style={{ margin: 0, fontSize: "0.86rem" }}>
            {status === "Rejected"
              ? `Previous submission was rejected: "${user?.verificationReason || "Please re-upload clear documents"}". Upload 2 documents and resubmit.`
              : "Upload at least 2 verification documents (such as Aadhaar Card, PAN Card, Driving Licence, or Trade Certificate) so Admin can verify your account and issue your Provider ID."}
          </p>
        </div>
        <span className={`status-pill ${docs.length >= 2 ? "status-completed" : "status-requested"}`}>
          {docs.length} / 2 Documents Ready
        </span>
      </div>

      <div className="form-two-col" style={{ marginBottom: 12 }}>
        <label style={{ display: "grid", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
          Document Type
          <select className="filter-input-sm" value={docType} onChange={(e) => setDocType(e.target.value)}>
            {DOC_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
          Document Label / Note (Demo)
          <input
            className="filter-input-sm"
            value={docRef}
            onChange={(e) => setDocRef(e.target.value)}
            placeholder="e.g., Front & Back copy (do not enter real ID digits)"
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginBottom: 14 }}>
        <label className="btn btn-outline" style={{ cursor: "pointer", padding: "10px 14px", fontSize: "0.85rem" }}>
          <Upload size={15} /> {fileName ? fileName : "Choose Document File (PDF / Image)"}
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.webp"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setFileName(f.name);
            }}
          />
        </label>
        <button type="button" className="btn btn-outline" style={{ padding: "10px 14px", fontSize: "0.85rem" }} onClick={handleAddDoc}>
          + Attach Document
        </button>
      </div>

      {docs.length > 0 && (
        <div style={{ display: "grid", gap: 8, marginBottom: 14 }}>
          {docs.map((d, idx) => (
            <div key={d.id} className="inspect-doc-row">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <FileText size={16} className="gold" />
                <div>
                  <strong>{idx + 1}. {d.type}</strong>
                  <small className="muted" style={{ display: "block" }}>{d.fileName} · {d.refNumber}</small>
                </div>
              </div>
              <button type="button" className="action-reject" onClick={() => removeDoc(d.id)} aria-label="Remove document">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <input
          className="filter-input-sm"
          style={{ flex: 1, minWidth: 220 }}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional note for Admin reviewer..."
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={docs.length < 2}
          style={{ opacity: docs.length >= 2 ? 1 : 0.5, cursor: docs.length >= 2 ? "pointer" : "not-allowed" }}
        >
          <CheckCircle2 size={16} /> Submit {docs.length >= 2 ? `(${docs.length})` : "(Need 2 Docs)"} for Verification
        </button>
      </div>

      {error && (
        <p className="form-error" style={{ margin: "10px 0 0", display: "flex", alignItems: "center", gap: 6 }}>
          <AlertCircle size={14} /> {error}
        </p>
      )}

      <small className="muted" style={{ display: "block", marginTop: 10, fontSize: "0.75rem" }}>
        Frontend demo only: Files are stored as metadata in browser localStorage. Do not upload real sensitive personal documents.
      </small>
    </motion.form>
  );
}
