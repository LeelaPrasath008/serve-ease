import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ShieldCheck, Upload, FileText, CheckCircle2, Trash2,
  AlertCircle, Clock, LogOut, Sparkles
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import Logo from "../../components/common/Logo";
import { FloatingParticles } from "../../components/common/MotionPrimitives";

const DOC_TYPES = [
  "Aadhaar Card (Demo)",
  "PAN Card (Demo)",
  "Driving Licence",
  "Trade / Skill Certificate",
  "Address Proof",
  "Business Registration"
];

export default function ProviderVerificationGate() {
  const { user, logout, submitProviderVerification } = useApp();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "provider") return <Navigate to={`/${user.role}`} replace />;

  const status = user.verificationStatus || "Not Submitted";
  const isVerified = status === "Verified" && Boolean(user.verifiedProviderId);

  // Once Admin approves, automatically unlock the full Provider Dashboard
  if (isVerified) return <Navigate to="/provider" replace />;

  const [docs, setDocs] = useState(user.verificationDocuments || []);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [docRef, setDocRef] = useState("");
  const [fileName, setFileName] = useState("");
  const [filePreview, setFilePreview] = useState("");
  const [fileMime, setFileMime] = useState("");
  const [note, setNote] = useState(user.verificationEvidence || "");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setError("");
    if (f.size > 3_500_000) {
      setError("File is too large for browser demo storage. Please choose a file under 3.5 MB.");
      return;
    }
    setFileName(f.name);
    setFileMime(f.type || "");
    const reader = new FileReader();
    reader.onload = () => setFilePreview(typeof reader.result === "string" ? reader.result : "");
    reader.readAsDataURL(f);
  };

  const handleAddDoc = () => {
    setError("");
    if (!fileName.trim()) {
      setError("Please choose a document file (PDF or image) first.");
      return;
    }
    const newDoc = {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type: docType,
      fileName: fileName.trim(),
      refNumber: docRef.trim() || `DEMO-DOC-${Math.floor(100 + Math.random() * 900)}`,
      previewUrl: filePreview || "",
      mimeType: fileMime || "",
      uploadedAt: new Date().toISOString().slice(0, 10)
    };
    setDocs((old) => [...old, newDoc]);
    setFileName("");
    setFilePreview("");
    setFileMime("");
    setDocRef("");
  };

  const removeDoc = (id) => setDocs((old) => old.filter((d) => d.id !== id));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (docs.length < 2) {
      setError("Please upload at least 2 verification documents before submitting.");
      return;
    }
    submitProviderVerification(
      note.trim() || `${docs.length} verification documents uploaded (Demo)`,
      docs
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isPending = status === "Pending Verification" || status === "Under Review";

  return (
    <div className="public-verify-shell" style={{ position: "relative", overflow: "hidden" }}>
      <FloatingParticles count={10} />

      <header className="auth-v2-topbar" style={{ position: "relative", zIndex: 2 }}>
        <Logo />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="muted" style={{ fontSize: "0.85rem" }}>{user.name}</span>
          <button type="button" className="auth-v2-back" onClick={handleLogout}>
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </header>

      <div className="container" style={{ maxWidth: 780, position: "relative", zIndex: 2, paddingBottom: 60 }}>
        {isPending ? (
          <motion.div
            className="panel doc-upload-banner"
            style={{ padding: "36px 28px", textAlign: "center" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="admin-action-icon gold-bg" style={{ width: 64, height: 64, margin: "0 auto 16px", borderRadius: 20 }}>
              <Clock size={30} />
            </div>
            <span className="section-topline">VERIFICATION UNDER ADMIN REVIEW</span>
            <h1 style={{ margin: "0 0 10px", fontFamily: "Manrope, sans-serif" }}>Documents Submitted!</h1>
            <p className="muted" style={{ maxWidth: 520, margin: "0 auto 22px", lineHeight: 1.65 }}>
              Thank you, <strong>{user.name}</strong>. Your {user.verificationDocuments?.length || docs.length} verification documents are now with the ServeEase Admin team.
              Once Admin verifies your documents and approves your profile, your permanent <code>SE-PRV-YYYY-XXXX</code> Provider ID will be issued and your full Provider Dashboard will unlock automatically.
            </p>

            {(user.verificationDocuments?.length > 0) && (
              <div style={{ display: "grid", gap: 8, maxWidth: 540, margin: "0 auto 24px", textAlign: "left" }}>
                {user.verificationDocuments.map((d, i) => (
                  <div key={d.id} className="inspect-doc-row">
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <FileText size={16} className="gold" />
                      <div>
                        <strong>{i + 1}. {d.type}</strong>
                        <small className="muted" style={{ display: "block" }}>{d.fileName} · {d.refNumber}</small>
                      </div>
                    </div>
                    <span className="status-pill status-requested">Pending</span>
                  </div>
                ))}
              </div>
            )}

            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              <LogOut size={15} /> Sign out (or log in as Admin to approve)
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="panel doc-upload-banner"
            style={{ padding: "32px 28px" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 14, flexWrap: "wrap", marginBottom: 18 }}>
              <div>
                <span className="section-topline" style={{ marginBottom: 6 }}>
                  <Sparkles size={13} style={{ display: "inline", marginRight: 5 }} />
                  STEP REQUIRED BEFORE DASHBOARD ACCESS
                </span>
                <h1 style={{ margin: "0 0 6px", fontFamily: "Manrope, sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.1rem)" }}>
                  Verify Your Provider Identity
                </h1>
                <p className="muted" style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.6 }}>
                  {status === "Rejected"
                    ? `Your previous verification was rejected: "${user.verificationReason || "Please re-upload clear documents"}". Upload 2 documents below to resubmit.`
                    : "Upload at least 2 verification documents (e.g., Aadhaar Card, PAN Card, Driving Licence, or Trade Certificate). After Admin reviews and approves your documents, your Provider Dashboard will unlock."}
                </p>
              </div>
              <span className={`status-pill ${docs.length >= 2 ? "status-completed" : "status-requested"}`}>
                {docs.length} / 2 Documents Ready
              </span>
            </div>

            <div className="form-two-col" style={{ marginBottom: 14 }}>
              <label style={{ display: "grid", gap: 6, fontSize: "0.86rem", fontWeight: 600 }}>
                Document Type
                <select className="filter-input-sm" value={docType} onChange={(e) => setDocType(e.target.value)}>
                  {DOC_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label style={{ display: "grid", gap: 6, fontSize: "0.86rem", fontWeight: 600 }}>
                Document Label / Note (Demo)
                <input
                  className="filter-input-sm"
                  value={docRef}
                  onChange={(e) => setDocRef(e.target.value)}
                  placeholder="e.g., Front & back copy (demo label)"
                />
              </label>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
              <label className="btn btn-outline" style={{ cursor: "pointer", padding: "10px 16px", fontSize: "0.86rem" }}>
                <Upload size={16} /> {fileName || "Choose File (Image / PDF)"}
                <input type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" style={{ display: "none" }} onChange={handleFileChange} />
              </label>
              <button type="button" className="btn btn-outline" style={{ padding: "10px 16px", fontSize: "0.86rem" }} onClick={handleAddDoc}>
                + Attach Document
              </button>
            </div>

            {docs.length > 0 && (
              <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
                {docs.map((d, idx) => (
                  <div key={d.id} className="inspect-doc-row">
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      {d.previewUrl ? (
                        <img src={d.previewUrl} alt={d.type} style={{ width: 46, height: 34, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
                      ) : (
                        <FileText size={18} className="gold" />
                      )}
                      <div>
                        <strong>{idx + 1}. {d.type}</strong>
                        <small className="muted" style={{ display: "block" }}>{d.fileName} · {d.refNumber}</small>
                      </div>
                    </div>
                    <button type="button" className="action-reject" onClick={() => removeDoc(d.id)} aria-label="Remove">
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
                style={{ opacity: docs.length >= 2 ? 1 : 0.45, cursor: docs.length >= 2 ? "pointer" : "not-allowed" }}
              >
                <CheckCircle2 size={16} /> Submit {docs.length >= 2 ? `(${docs.length} Docs)` : "(Need 2 Docs)"} for Verification
              </button>
            </div>

            {error && (
              <p className="form-error" style={{ margin: "12px 0 0", display: "flex", alignItems: "center", gap: 6 }}>
                <AlertCircle size={15} /> {error}
              </p>
            )}

            <small className="muted" style={{ display: "block", marginTop: 14, fontSize: "0.76rem" }}>
              Frontend demo only: Do not upload real sensitive personal documents.
            </small>
          </motion.form>
        )}
      </div>
    </div>
  );
}
