import { useState, useEffect, useRef } from "react";

// ──────────────────────────────────────────
// MOCK DATA
// ──────────────────────────────────────────
const INITIAL_STUDENTS = [
  { id: "JEC-001", name: "Ali Hassan", rollNo: "R-101", fatherName: "Hassan Ali", class: "Matric", phone: "0300-1234567", email: "ali@student.com", admissionDate: "2024-01-15", photo: null, attendance: { present: 82, absent: 8, late: 5 }, fees: [{ month: "May 2025", amount: 2500, paid: true }, { month: "Jun 2025", amount: 2500, paid: false }], fines: [{ reason: "Late submission", amount: 200, date: "2025-06-01" }], marks: [{ exam: "Mid Term", subject: "Math", marks: 88, total: 100 }, { exam: "Mid Term", subject: "Physics", marks: 76, total: 100 }] },
  { id: "JEC-002", name: "Sara Khan", rollNo: "R-102", fatherName: "Imran Khan", class: "Intermediate", phone: "0311-9876543", email: "sara@student.com", admissionDate: "2024-02-10", photo: null, attendance: { present: 90, absent: 3, late: 2 }, fees: [{ month: "May 2025", amount: 3000, paid: true }, { month: "Jun 2025", amount: 3000, paid: true }], fines: [], marks: [{ exam: "Mid Term", subject: "Chemistry", marks: 92, total: 100 }, { exam: "Mid Term", subject: "Biology", marks: 87, total: 100 }] },
  { id: "JEC-003", name: "Usman Malik", rollNo: "R-103", fatherName: "Asif Malik", class: "Matric", phone: "0321-5556677", email: "usman@student.com", admissionDate: "2024-03-05", photo: null, attendance: { present: 65, absent: 25, late: 10 }, fees: [{ month: "May 2025", amount: 2500, paid: false }, { month: "Jun 2025", amount: 2500, paid: false }], fines: [{ reason: "Absent without notice", amount: 500, date: "2025-05-20" }], marks: [{ exam: "Mid Term", subject: "Math", marks: 55, total: 100 }, { exam: "Mid Term", subject: "Physics", marks: 60, total: 100 }] },
  { id: "JEC-004", name: "Fatima Zahra", rollNo: "R-104", fatherName: "Zafar Iqbal", class: "Intermediate", phone: "0333-4445566", email: "fatima@student.com", admissionDate: "2024-01-20", photo: null, attendance: { present: 95, absent: 1, late: 1 }, fees: [{ month: "May 2025", amount: 3000, paid: true }, { month: "Jun 2025", amount: 3000, paid: false }], fines: [], marks: [{ exam: "Mid Term", subject: "Math", marks: 97, total: 100 }, { exam: "Mid Term", subject: "English", marks: 91, total: 100 }] },
  { id: "JEC-005", name: "Bilal Ahmed", rollNo: "R-105", fatherName: "Tahir Ahmed", class: "O-Level", phone: "0345-7788990", email: "bilal@student.com", admissionDate: "2024-04-12", photo: null, attendance: { present: 78, absent: 12, late: 7 }, fees: [{ month: "May 2025", amount: 4000, paid: true }, { month: "Jun 2025", amount: 4000, paid: true }], fines: [{ reason: "Dress code violation", amount: 100, date: "2025-06-02" }], marks: [{ exam: "Mid Term", subject: "Math", marks: 82, total: 100 }, { exam: "Mid Term", subject: "Science", marks: 79, total: 100 }] },
];

const INITIAL_TEACHERS = [
  { id: "T-001", name: "Prof. Ahmad Raza", subject: "Mathematics", phone: "0300-1111111", email: "ahmad@jec.edu.pk", qualification: "M.Sc Math", joinDate: "2023-01-01", attendance: { present: 92, absent: 3, late: 1 } },
  { id: "T-002", name: "Ms. Nadia Sultana", subject: "Physics", phone: "0311-2222222", email: "nadia@jec.edu.pk", qualification: "M.Sc Physics", joinDate: "2023-03-15", attendance: { present: 88, absent: 5, late: 2 } },
  { id: "T-003", name: "Mr. Kamran Ashraf", subject: "Chemistry", phone: "0321-3333333", email: "kamran@jec.edu.pk", qualification: "M.Sc Chemistry", joinDate: "2023-06-01", attendance: { present: 95, absent: 1, late: 0 } },
  { id: "T-004", name: "Mrs. Sobia Naz", subject: "Biology", phone: "0333-4444444", email: "sobia@jec.edu.pk", qualification: "M.Sc Biology", joinDate: "2022-11-01", attendance: { present: 90, absent: 4, late: 2 } },
];

const INITIAL_NOTICES = [
  { id: 1, title: "Mid-Term Exams Schedule", content: "Mid-term exams will commence from June 15, 2025. Students are advised to prepare accordingly.", date: "2025-06-01", target: "All" },
  { id: 2, title: "Fee Submission Deadline", content: "Last date for fee submission is June 10, 2025. Late fee fine of Rs. 200 will be applicable.", date: "2025-06-02", target: "All" },
  { id: 3, title: "Summer Vacation", content: "Center will remain closed from July 1 to July 15, 2025 for summer vacations.", date: "2025-05-28", target: "All" },
];

const SITE_CONFIG_DEFAULT = {
  centerName: "Jhatial Educational Coaching Center",
  tagline: "Shaping Futures, Building Brilliance",
  ownerName: "Prof. Jhatial Muhammad",
  address: "Main Bazaar, Jhatial, District Attock, Punjab, Pakistan",
  phone: "+92-300-1234567",
  whatsapp: "+92-300-1234567",
  email: "info@jhatialcoaching.edu.pk",
  facebook: "https://facebook.com/jhatialcoaching",
  youtube: "https://youtube.com/jhatialcoaching",
  about: "Jhatial Educational Coaching Center has been a beacon of academic excellence since 2010. We provide quality education to students from Matric to Intermediate and O/A Levels with highly qualified and experienced teachers. Our mission is to provide every student with the tools and guidance they need to succeed.",
  established: "2010",
};

const ACCOUNTS = [
  { role: "superadmin", email: "superadmin@jec.edu.pk", password: "admin123", name: "Super Admin" },
  { role: "admin", email: "admin@jec.edu.pk", password: "admin456", name: "Admin User" },
  // students use their own emails
];

// ──────────────────────────────────────────
// UTILITY HELPERS
// ──────────────────────────────────────────
function Avatar({ name, size = 40, bg = "#1a3c5e" }) {
  const initials = name?.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase() || "?";
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: size * 0.36, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function Badge({ children, color = "blue" }) {
  const colors = {
    blue: { bg: "#dbeafe", color: "#1e40af" },
    green: { bg: "#dcfce7", color: "#166534" },
    red: { bg: "#fee2e2", color: "#991b1b" },
    amber: { bg: "#fef3c7", color: "#92400e" },
    purple: { bg: "#ede9fe", color: "#5b21b6" },
    gray: { bg: "#f3f4f6", color: "#374151" },
  };
  const c = colors[color] || colors.blue;
  return <span style={{ background: c.bg, color: c.color, padding: "2px 8px", borderRadius: 999, fontSize: 11, fontWeight: 600 }}>{children}</span>;
}

function StatCard({ label, value, icon, accent = "#1a3c5e" }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, color: "#6b7280" }}>{label}</span>
        <span style={{ fontSize: 22, color: accent }}>{icon}</span>
      </div>
      <span style={{ fontSize: 28, fontWeight: 700, color: "#111827" }}>{value}</span>
    </div>
  );
}

function Modal({ title, onClose, children, width = 500 }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: width, maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#6b7280", lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text", placeholder, required }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{label}{required && <span style={{ color: "#ef4444" }}> *</span>}</label>}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required} style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", background: "#fff", boxSizing: "border-box" }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", small, danger }) {
  const styles = {
    primary: { background: "#1a3c5e", color: "#fff", border: "none" },
    secondary: { background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db" },
    outline: { background: "transparent", color: "#1a3c5e", border: "1px solid #1a3c5e" },
  };
  const s = danger ? { background: "#ef4444", color: "#fff", border: "none" } : styles[variant];
  return (
    <button onClick={onClick} style={{ ...s, padding: small ? "6px 12px" : "9px 18px", borderRadius: 8, fontSize: small ? 12 : 14, fontWeight: 600, cursor: "pointer", transition: "opacity .15s" }}
      onMouseOver={e => e.currentTarget.style.opacity = ".85"} onMouseOut={e => e.currentTarget.style.opacity = "1"}>
      {children}
    </button>
  );
}

// ──────────────────────────────────────────
// PAGES: HOMEPAGE (Landing)
// ──────────────────────────────────────────
function Homepage({ config, notices, onLogin }) {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f8fafc" }}>
      {/* NAVBAR */}
      <nav style={{ background: "#1a3c5e", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, background: "#f59e0b", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#1a3c5e", fontSize: 18 }}>J</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, lineHeight: 1.2 }}>{config.centerName}</div>
            <div style={{ color: "#94a3b8", fontSize: 11 }}>Est. {config.established}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <a href="#about" style={{ color: "#cbd5e1", fontSize: 13, textDecoration: "none" }}>About</a>
          <a href="#contact" style={{ color: "#cbd5e1", fontSize: 13, textDecoration: "none" }}>Contact</a>
          <button onClick={onLogin} style={{ background: "#f59e0b", color: "#1a3c5e", border: "none", padding: "7px 16px", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Login →</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg,#1a3c5e 0%,#0f2a42 60%,#1a3c5e 100%)", padding: "72px 24px 64px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 16, marginBottom: 24, background: "rgba(255,255,255,.08)", padding: "12px 24px", borderRadius: 50 }}>
          <Avatar name={config.ownerName} size={52} bg="#f59e0b" />
          <div style={{ textAlign: "left" }}>
            <div style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600 }}>FOUNDER & DIRECTOR</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{config.ownerName}</div>
          </div>
        </div>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px,5vw,48px)", fontWeight: 800, margin: "0 0 12px", lineHeight: 1.2 }}>{config.centerName}</h1>
        <p style={{ color: "#94a3b8", fontSize: "clamp(14px,2vw,18px)", margin: "0 0 32px", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>{config.tagline}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onLogin} style={{ background: "#f59e0b", color: "#1a3c5e", border: "none", padding: "13px 28px", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Student / Admin Login</button>
          <a href="#contact" style={{ color: "#fff", border: "1px solid rgba(255,255,255,.3)", padding: "13px 28px", borderRadius: 10, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Contact Us</a>
        </div>
      </section>

      {/* QUICK STATS */}
      <section style={{ background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 0 }}>
          {[["15+", "Years of Excellence"], ["500+", "Alumni"], ["12", "Expert Teachers"], ["4", "Academic Programs"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center", padding: "20px 16px", borderRight: "1px solid #e5e7eb" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#1a3c5e" }}>{v}</div>
              <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ maxWidth: 900, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{ color: "#f59e0b", fontWeight: 700, fontSize: 12, letterSpacing: 2, marginBottom: 8 }}>ABOUT US</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: "0 0 16px" }}>Excellence in Education Since {config.established}</h2>
            <p style={{ color: "#6b7280", lineHeight: 1.8, fontSize: 15 }}>{config.about}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["📚", "Matric", "Comprehensive prep"], ["🎓", "Intermediate", "Science & Arts"], ["🌐", "O/A Level", "Cambridge Board"], ["⭐", "Special Batches", "Weak student support"]].map(([icon, title, sub]) => (
              <div key={title} style={{ background: "#f0f7ff", borderRadius: 12, padding: 16, border: "1px solid #bfdbfe" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#1a3c5e" }}>{title}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTICES */}
      {notices.length > 0 && (
        <section style={{ background: "#fffbeb", borderTop: "1px solid #fde68a", borderBottom: "1px solid #fde68a" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#92400e", margin: "0 0 20px" }}>📢 Announcements</h2>
            <div style={{ display: "grid", gap: 12 }}>
              {notices.map(n => (
                <div key={n.id} style={{ background: "#fff", border: "1px solid #fde68a", borderRadius: 10, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ fontWeight: 700, color: "#111827", fontSize: 15 }}>{n.title}</div>
                    <span style={{ fontSize: 11, color: "#9ca3af" }}>{n.date}</span>
                  </div>
                  <p style={{ color: "#6b7280", fontSize: 14, margin: "6px 0 0" }}>{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" style={{ maxWidth: 900, margin: "0 auto", padding: "56px 24px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: "0 0 28px", textAlign: "center" }}>Contact Us</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
          {[
            ["📍", "Address", config.address],
            ["📞", "Phone", config.phone],
            ["💬", "WhatsApp", config.whatsapp],
            ["📧", "Email", config.email],
          ].map(([icon, label, val]) => (
            <div key={label} style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>{label}</div>
                <div style={{ fontSize: 14, color: "#111827", marginTop: 2 }}>{val}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 24, justifyContent: "center" }}>
          <a href={config.facebook} style={{ background: "#1877f2", color: "#fff", padding: "8px 20px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>Facebook</a>
          <a href={config.youtube} style={{ background: "#ff0000", color: "#fff", padding: "8px 20px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>YouTube</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a3c5e", color: "#94a3b8", textAlign: "center", padding: "20px 24px", fontSize: 13 }}>
        © {new Date().getFullYear()} {config.centerName}. All Rights Reserved.
      </footer>
    </div>
  );
}

// ──────────────────────────────────────────
// LOGIN PAGE
// ──────────────────────────────────────────
function LoginPage({ config, students, onAuth, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMsg, setResetMsg] = useState("");

  const handleLogin = () => {
    setError("");
    const admin = ACCOUNTS.find(a => a.email === email && a.password === password);
    if (admin) { onAuth(admin.role, admin); return; }
    const student = students.find(s => s.email === email && password === "student123");
    if (student) { onAuth("student", student); return; }
    setError("Invalid email or password. Please try again.");
  };

  const handleReset = () => {
    const admin = ACCOUNTS.find(a => a.email === resetEmail);
    const student = students.find(s => s.email === resetEmail);
    if (admin || student) {
      setResetMsg("✅ Password reset OTP sent to " + resetEmail + " (Demo: use original password to login)");
    } else {
      setResetMsg("❌ Email not found in our system.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#1a3c5e,#0f2a42)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: "40px 36px", width: "100%", maxWidth: 420, boxShadow: "0 24px 80px rgba(0,0,0,.25)" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: 13, marginBottom: 20, padding: 0 }}>← Back to Home</button>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 56, height: 56, background: "#1a3c5e", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 26, fontWeight: 900, color: "#f59e0b" }}>J</div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>{config.centerName}</h1>
          <p style={{ color: "#6b7280", fontSize: 13, margin: "4px 0 0" }}>Sign in to your account</p>
        </div>

        {!showReset ? (
          <>
            <Input label="Email Address" value={email} onChange={setEmail} type="email" placeholder="your@email.com" />
            <Input label="Password" value={password} onChange={setPassword} type="password" placeholder="••••••••" />
            {error && <div style={{ color: "#ef4444", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 14px", fontSize: 13, marginBottom: 12 }}>{error}</div>}
            <Btn onClick={handleLogin}>Sign In →</Btn>
            <div style={{ textAlign: "center", marginTop: 14 }}>
              <button onClick={() => setShowReset(true)} style={{ background: "none", border: "none", color: "#1a3c5e", cursor: "pointer", fontSize: 13, textDecoration: "underline" }}>Forgot Password?</button>
            </div>
            <div style={{ background: "#f0f7ff", borderRadius: 10, padding: 12, marginTop: 20, fontSize: 12, color: "#374151" }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>Demo Credentials:</div>
              <div>Super Admin: superadmin@jec.edu.pk / admin123</div>
              <div>Admin: admin@jec.edu.pk / admin456</div>
              <div>Student: ali@student.com / student123</div>
            </div>
          </>
        ) : (
          <>
            <h3 style={{ fontWeight: 700, color: "#111827", marginBottom: 16 }}>Password Recovery</h3>
            <Input label="Registered Email" value={resetEmail} onChange={setResetEmail} type="email" placeholder="Enter your email" />
            {resetMsg && <div style={{ padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 12, background: resetMsg.startsWith("✅") ? "#f0fdf4" : "#fef2f2", color: resetMsg.startsWith("✅") ? "#166534" : "#991b1b" }}>{resetMsg}</div>}
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={handleReset}>Send OTP</Btn>
              <Btn variant="secondary" onClick={() => { setShowReset(false); setResetMsg(""); }}>Back</Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────
// SIDEBAR
// ──────────────────────────────────────────
const ADMIN_NAV = [
  { key: "dashboard", label: "Dashboard", icon: "🏠" },
  { key: "students", label: "Students", icon: "👨‍🎓" },
  { key: "teachers", label: "Teachers", icon: "👩‍🏫" },
  { key: "attendance", label: "Attendance", icon: "📅" },
  { key: "exams", label: "Exams & Results", icon: "📝" },
  { key: "fees", label: "Fee Management", icon: "💰" },
  { key: "notices", label: "Notices", icon: "📢" },
  { key: "reports", label: "Reports", icon: "📊" },
  { key: "settings", label: "Settings", icon: "⚙️" },
];

const STUDENT_NAV = [
  { key: "profile", label: "My Profile", icon: "👤" },
  { key: "attendance", label: "Attendance", icon: "📅" },
  { key: "results", label: "Results", icon: "📝" },
  { key: "fees", label: "Fee Status", icon: "💰" },
  { key: "notices", label: "Notices", icon: "📢" },
];

function Sidebar({ nav, active, onSelect, user, role, onLogout, sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 199, display: "none" }} className="sidebar-overlay" />}
      <aside style={{ width: 240, background: "#1a3c5e", minHeight: "100vh", display: "flex", flexDirection: "column", flexShrink: 0, position: "relative", zIndex: 200 }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "#f59e0b", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#1a3c5e", fontSize: 18 }}>J</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, lineHeight: 1.2 }}>JEC</div>
              <div style={{ color: "#94a3b8", fontSize: 10 }}>Management System</div>
            </div>
          </div>
        </div>
        {/* User info */}
        <div style={{ padding: "14px 16px", borderBottom: "1px solid rgba(255,255,255,.1)", display: "flex", gap: 10, alignItems: "center" }}>
          <Avatar name={user?.name || user?.name} size={36} bg="#f59e0b" />
          <div style={{ overflow: "hidden" }}>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.name}</div>
            <div style={{ color: "#94a3b8", fontSize: 10, textTransform: "capitalize" }}>{role}</div>
          </div>
        </div>
        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 8px", overflowY: "auto" }}>
          {nav.map(item => (
            <button key={item.key} onClick={() => onSelect(item.key)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2, background: active === item.key ? "rgba(245,158,11,.2)" : "transparent", color: active === item.key ? "#f59e0b" : "#cbd5e1", fontWeight: active === item.key ? 700 : 400, fontSize: 13, textAlign: "left", transition: "all .15s" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        {/* Logout */}
        <div style={{ padding: 12, borderTop: "1px solid rgba(255,255,255,.1)" }}>
          <button onClick={onLogout} style={{ width: "100%", background: "rgba(255,255,255,.07)", border: "none", color: "#94a3b8", padding: "9px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>🚪 Logout</button>
        </div>
      </aside>
    </>
  );
}

// ──────────────────────────────────────────
// ADMIN: DASHBOARD
// ──────────────────────────────────────────
function AdminDashboard({ students, teachers, notices }) {
  const totalFees = students.reduce((sum, s) => sum + s.fees.filter(f => f.paid).reduce((a, f) => a + f.amount, 0), 0);
  const unpaidFees = students.reduce((sum, s) => sum + s.fees.filter(f => !f.paid).reduce((a, f) => a + f.amount, 0), 0);
  const totalFines = students.reduce((sum, s) => sum + s.fines.reduce((a, f) => a + f.amount, 0), 0);
  const avgAttendance = students.length ? Math.round(students.reduce((s, st) => s + (st.attendance.present / (st.attendance.present + st.attendance.absent + st.attendance.late) * 100), 0) / students.length) : 0;

  const classBreakdown = {};
  students.forEach(s => { classBreakdown[s.class] = (classBreakdown[s.class] || 0) + 1; });

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>Dashboard Overview</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Students" value={students.length} icon="👨‍🎓" accent="#3b82f6" />
        <StatCard label="Total Teachers" value={teachers.length} icon="👩‍🏫" accent="#8b5cf6" />
        <StatCard label="Avg. Attendance" value={avgAttendance + "%"} icon="📅" accent="#10b981" />
        <StatCard label="Fee Collected" value={"Rs. " + totalFees.toLocaleString()} icon="💰" accent="#f59e0b" />
        <StatCard label="Pending Fees" value={"Rs. " + unpaidFees.toLocaleString()} icon="⏳" accent="#ef4444" />
        <StatCard label="Total Fines" value={"Rs. " + totalFines.toLocaleString()} icon="⚠️" accent="#ef4444" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        {/* Class breakdown */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#111827" }}>Students by Class</h3>
          {Object.entries(classBreakdown).map(([cls, count]) => (
            <div key={cls} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span>{cls}</span><span style={{ fontWeight: 600 }}>{count}</span>
              </div>
              <div style={{ background: "#f3f4f6", borderRadius: 4, height: 8 }}>
                <div style={{ background: "#1a3c5e", borderRadius: 4, height: "100%", width: (count / students.length * 100) + "%" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Notices */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#111827" }}>Recent Notices</h3>
          {notices.slice(0, 3).map(n => (
            <div key={n.id} style={{ borderBottom: "1px solid #f3f4f6", paddingBottom: 10, marginBottom: 10 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>{n.title}</div>
              <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{n.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top students */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#111827" }}>Student Performance Overview</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e5e7eb" }}>
                {["ID", "Name", "Class", "Attendance %", "Fee Status", "Fines"].map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700, color: "#6b7280" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const att = Math.round(s.attendance.present / (s.attendance.present + s.attendance.absent + s.attendance.late) * 100);
                const unpaid = s.fees.filter(f => !f.paid).length;
                return (
                  <tr key={s.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "10px 12px", color: "#6b7280" }}>{s.id}</td>
                    <td style={{ padding: "10px 12px", fontWeight: 600, color: "#111827" }}>{s.name}</td>
                    <td style={{ padding: "10px 12px" }}>{s.class}</td>
                    <td style={{ padding: "10px 12px" }}><Badge color={att >= 80 ? "green" : att >= 60 ? "amber" : "red"}>{att}%</Badge></td>
                    <td style={{ padding: "10px 12px" }}><Badge color={unpaid === 0 ? "green" : "red"}>{unpaid === 0 ? "Clear" : unpaid + " Pending"}</Badge></td>
                    <td style={{ padding: "10px 12px" }}><Badge color={s.fines.length === 0 ? "green" : "amber"}>{s.fines.length === 0 ? "None" : "Rs. " + s.fines.reduce((a, f) => a + f.amount, 0)}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────
// ADMIN: STUDENT MANAGEMENT
// ──────────────────────────────────────────
function StudentManagement({ students, setStudents }) {
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);
  const [form, setForm] = useState({ name: "", rollNo: "", fatherName: "", class: "Matric", phone: "", email: "" });

  const classes = ["All", ...Array.from(new Set(students.map(s => s.class)))];
  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    return (filterClass === "All" || s.class === filterClass) && (s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q));
  });

  const openAdd = () => { setEditing(null); setForm({ name: "", rollNo: "", fatherName: "", class: "Matric", phone: "", email: "" }); setShowModal(true); };
  const openEdit = (s) => { setEditing(s.id); setForm({ name: s.name, rollNo: s.rollNo, fatherName: s.fatherName, class: s.class, phone: s.phone, email: s.email }); setShowModal(true); };
  const saveStudent = () => {
    if (!form.name || !form.email) { alert("Name and Email are required."); return; }
    if (editing) {
      setStudents(prev => prev.map(s => s.id === editing ? { ...s, ...form } : s));
    } else {
      const newId = "JEC-" + String(students.length + 1).padStart(3, "0");
      setStudents(prev => [...prev, { id: newId, admissionDate: new Date().toISOString().split("T")[0], photo: null, attendance: { present: 0, absent: 0, late: 0 }, fees: [], fines: [], marks: [], ...form }]);
    }
    setShowModal(false);
  };
  const deleteStudent = (id) => { if (window.confirm("Delete this student?")) setStudents(prev => prev.filter(s => s.id !== id)); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Student Management</h2>
        <Btn onClick={openAdd}>+ Add Student</Btn>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search by name, ID, roll no..." style={{ flex: 1, minWidth: 200, padding: "9px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none" }} />
        <select value={filterClass} onChange={e => setFilterClass(e.target.value)} style={{ padding: "9px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, background: "#fff", outline: "none" }}>
          {classes.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
                {["ID", "Name", "Roll No", "Class", "Father", "Phone", "Email", "Actions"].map(h => <th key={h} style={{ padding: "11px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ padding: 32, textAlign: "center", color: "#9ca3af" }}>No students found.</td></tr>
              ) : filtered.map(s => (
                <tr key={s.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "10px 14px", fontWeight: 600, color: "#1a3c5e" }}>{s.id}</td>
                  <td style={{ padding: "10px 14px" }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar name={s.name} size={28} bg="#1a3c5e" />{s.name}</div></td>
                  <td style={{ padding: "10px 14px", color: "#6b7280" }}>{s.rollNo}</td>
                  <td style={{ padding: "10px 14px" }}><Badge color="blue">{s.class}</Badge></td>
                  <td style={{ padding: "10px 14px", color: "#6b7280" }}>{s.fatherName}</td>
                  <td style={{ padding: "10px 14px", color: "#6b7280" }}>{s.phone}</td>
                  <td style={{ padding: "10px 14px", color: "#6b7280" }}>{s.email}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn small variant="outline" onClick={() => setViewStudent(s)}>View</Btn>
                      <Btn small variant="secondary" onClick={() => openEdit(s)}>Edit</Btn>
                      <Btn small danger onClick={() => deleteStudent(s.id)}>Del</Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD/EDIT MODAL */}
      {showModal && (
        <Modal title={editing ? "Edit Student" : "Add New Student"} onClose={() => setShowModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} required />
            <Input label="Roll Number" value={form.rollNo} onChange={v => setForm(f => ({ ...f, rollNo: v }))} />
            <Input label="Father's Name" value={form.fatherName} onChange={v => setForm(f => ({ ...f, fatherName: v }))} />
            <Select label="Class" value={form.class} onChange={v => setForm(f => ({ ...f, class: v }))} options={["Matric", "Intermediate", "O-Level", "A-Level"].map(c => ({ value: c, label: c }))} />
            <Input label="Phone" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} />
            <Input label="Email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} type="email" required />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn onClick={saveStudent}>{editing ? "Update" : "Add"} Student</Btn>
            <Btn variant="secondary" onClick={() => setShowModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}

      {/* VIEW STUDENT */}
      {viewStudent && <StudentDetail student={viewStudent} onClose={() => setViewStudent(null)} />}
    </div>
  );
}

function StudentDetail({ student: s, onClose }) {
  const att = s.attendance.present + s.attendance.absent + s.attendance.late;
  const attPct = att ? Math.round(s.attendance.present / att * 100) : 0;
  return (
    <Modal title={"Student Profile — " + s.name} onClose={onClose} width={620}>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0 20px", marginBottom: 20 }}>
        <Avatar name={s.name} size={72} bg="#1a3c5e" />
        <div>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#111827" }}>{s.name}</h3>
          <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 13 }}>{s.id} · {s.rollNo} · {s.class}</p>
          <p style={{ margin: "2px 0 0", color: "#6b7280", fontSize: 13 }}>Father: {s.fatherName} | Phone: {s.phone}</p>
          <p style={{ margin: "2px 0 0", color: "#6b7280", fontSize: 13 }}>Admitted: {s.admissionDate}</p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[["Present", s.attendance.present, "#10b981"], ["Absent", s.attendance.absent, "#ef4444"], ["Late", s.attendance.late, "#f59e0b"]].map(([l, v, c]) => (
          <div key={l} style={{ background: "#f9fafb", borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>Attendance: {attPct}%</div>
        <div style={{ background: "#e5e7eb", borderRadius: 4, height: 8 }}><div style={{ background: attPct >= 80 ? "#10b981" : attPct >= 60 ? "#f59e0b" : "#ef4444", height: "100%", borderRadius: 4, width: attPct + "%" }} /></div>
      </div>
      {s.marks.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>Marks & Results</div>
          {s.marks.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", background: "#f9fafb", borderRadius: 8, padding: "8px 12px", marginBottom: 6, fontSize: 13 }}>
              <span>{m.exam} — {m.subject}</span>
              <Badge color={m.marks >= 80 ? "green" : m.marks >= 60 ? "blue" : "red"}>{m.marks}/{m.total}</Badge>
            </div>
          ))}
        </div>
      )}
      {s.fees.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>Fee Status</div>
          {s.fees.map((f, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", background: "#f9fafb", borderRadius: 8, padding: "8px 12px", marginBottom: 6, fontSize: 13 }}>
              <span>{f.month}</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span>Rs. {f.amount}</span>
                <Badge color={f.paid ? "green" : "red"}>{f.paid ? "Paid" : "Unpaid"}</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
      {s.fines.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>Fines</div>
          {s.fines.map((f, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "8px 12px", marginBottom: 6, fontSize: 13 }}>
              <span>{f.reason} ({f.date})</span>
              <Badge color="red">Rs. {f.amount}</Badge>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

// ──────────────────────────────────────────
// ADMIN: TEACHER MANAGEMENT
// ──────────────────────────────────────────
function TeacherManagement({ teachers, setTeachers }) {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "", phone: "", email: "", qualification: "" });

  const openAdd = () => { setEditing(null); setForm({ name: "", subject: "", phone: "", email: "", qualification: "" }); setShowModal(true); };
  const openEdit = (t) => { setEditing(t.id); setForm({ name: t.name, subject: t.subject, phone: t.phone, email: t.email, qualification: t.qualification }); setShowModal(true); };
  const saveTeacher = () => {
    if (!form.name) { alert("Name is required."); return; }
    if (editing) {
      setTeachers(prev => prev.map(t => t.id === editing ? { ...t, ...form } : t));
    } else {
      const newId = "T-" + String(teachers.length + 1).padStart(3, "0");
      setTeachers(prev => [...prev, { id: newId, joinDate: new Date().toISOString().split("T")[0], attendance: { present: 0, absent: 0, late: 0 }, ...form }]);
    }
    setShowModal(false);
  };
  const deleteTeacher = (id) => { if (window.confirm("Delete this teacher?")) setTeachers(prev => prev.filter(t => t.id !== id)); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Teacher Management</h2>
        <Btn onClick={openAdd}>+ Add Teacher</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {teachers.map(t => (
          <div key={t.id} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14 }}>
              <Avatar name={t.name} size={48} bg="#7c3aed" />
              <div>
                <div style={{ fontWeight: 700, color: "#111827", fontSize: 15 }}>{t.name}</div>
                <Badge color="purple">{t.subject}</Badge>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#6b7280", display: "grid", gap: 4 }}>
              <div>📞 {t.phone}</div>
              <div>📧 {t.email}</div>
              <div>🎓 {t.qualification}</div>
              <div>📅 Joined: {t.joinDate}</div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <Btn small variant="secondary" onClick={() => openEdit(t)}>Edit</Btn>
              <Btn small danger onClick={() => deleteTeacher(t.id)}>Delete</Btn>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title={editing ? "Edit Teacher" : "Add Teacher"} onClose={() => setShowModal(false)}>
          <Input label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} required />
          <Input label="Subject" value={form.subject} onChange={v => setForm(f => ({ ...f, subject: v }))} />
          <Input label="Qualification" value={form.qualification} onChange={v => setForm(f => ({ ...f, qualification: v }))} />
          <Input label="Phone" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} />
          <Input label="Email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} type="email" />
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn onClick={saveTeacher}>{editing ? "Update" : "Add"} Teacher</Btn>
            <Btn variant="secondary" onClick={() => setShowModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ──────────────────────────────────────────
// ADMIN: ATTENDANCE
// ──────────────────────────────────────────
function AttendanceManagement({ students, setStudents }) {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [records, setRecords] = useState({});
  const [saved, setSaved] = useState(false);

  const markAll = (status) => {
    const r = {};
    students.forEach(s => r[s.id] = status);
    setRecords(r);
  };

  const saveAttendance = () => {
    setStudents(prev => prev.map(s => {
      const status = records[s.id];
      if (!status) return s;
      return {
        ...s,
        attendance: {
          present: s.attendance.present + (status === "present" ? 1 : 0),
          absent: s.attendance.absent + (status === "absent" ? 1 : 0),
          late: s.attendance.late + (status === "late" ? 1 : 0),
        }
      };
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>Attendance Management</h2>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4 }}>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <Btn small onClick={() => markAll("present")}>✅ All Present</Btn>
            <Btn small variant="secondary" onClick={() => markAll("absent")}>❌ All Absent</Btn>
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
              <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>Student</th>
              <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>Class</th>
              <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>Present</th>
              <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>Absent</th>
              <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>Late</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 14px", fontWeight: 600 }}>{s.name}</td>
                <td style={{ padding: "10px 14px", color: "#6b7280" }}>{s.class}</td>
                {["present", "absent", "late"].map(status => (
                  <td key={status} style={{ padding: "10px 14px" }}>
                    <input type="radio" name={"att-" + s.id} checked={records[s.id] === status} onChange={() => setRecords(r => ({ ...r, [s.id]: status }))} style={{ width: 18, height: 18, cursor: "pointer" }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 16, display: "flex", gap: 12, alignItems: "center" }}>
          <Btn onClick={saveAttendance}>💾 Save Attendance</Btn>
          {saved && <span style={{ color: "#10b981", fontWeight: 600, fontSize: 13 }}>✅ Attendance saved successfully!</span>}
        </div>
      </div>

      {/* Attendance Summary */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Attendance Summary (Cumulative)</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
              {["Student", "Present", "Absent", "Late", "Total", "Attendance %"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#374151" }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {students.map(s => {
              const total = s.attendance.present + s.attendance.absent + s.attendance.late;
              const pct = total ? Math.round(s.attendance.present / total * 100) : 0;
              return (
                <tr key={s.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "10px 14px", fontWeight: 600 }}>{s.name}</td>
                  <td style={{ padding: "10px 14px", color: "#10b981", fontWeight: 600 }}>{s.attendance.present}</td>
                  <td style={{ padding: "10px 14px", color: "#ef4444", fontWeight: 600 }}>{s.attendance.absent}</td>
                  <td style={{ padding: "10px 14px", color: "#f59e0b", fontWeight: 600 }}>{s.attendance.late}</td>
                  <td style={{ padding: "10px 14px" }}>{total}</td>
                  <td style={{ padding: "10px 14px" }}><Badge color={pct >= 80 ? "green" : pct >= 60 ? "amber" : "red"}>{pct}%</Badge></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────
// ADMIN: EXAMS & RESULTS
// ──────────────────────────────────────────
function ExamManagement({ students, setStudents }) {
  const [showModal, setShowModal] = useState(false);
  const [selStudent, setSelStudent] = useState(students[0]?.id || "");
  const [form, setForm] = useState({ exam: "Mid Term", subject: "", marks: "", total: "100" });

  const addMarks = () => {
    if (!form.subject || !form.marks) { alert("Please fill all fields."); return; }
    setStudents(prev => prev.map(s => s.id === selStudent ? { ...s, marks: [...s.marks, { exam: form.exam, subject: form.subject, marks: parseInt(form.marks), total: parseInt(form.total) }] } : s));
    setShowModal(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Exams & Results</h2>
        <Btn onClick={() => setShowModal(true)}>+ Add Marks</Btn>
      </div>

      {students.map(s => s.marks.length > 0 && (
        <div key={s.id} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
            <Avatar name={s.name} size={36} bg="#1a3c5e" />
            <div><div style={{ fontWeight: 700, color: "#111827" }}>{s.name}</div><div style={{ fontSize: 12, color: "#6b7280" }}>{s.id} · {s.class}</div></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 10 }}>
            {s.marks.map((m, i) => {
              const pct = Math.round(m.marks / m.total * 100);
              return (
                <div key={i} style={{ background: "#f9fafb", borderRadius: 10, padding: 14, border: "1px solid #e5e7eb" }}>
                  <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 2 }}>{m.exam}</div>
                  <div style={{ fontWeight: 700, color: "#111827", fontSize: 14 }}>{m.subject}</div>
                  <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 800, fontSize: 20, color: pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : "#ef4444" }}>{m.marks}</span>
                    <Badge color={pct >= 80 ? "green" : pct >= 60 ? "amber" : "red"}>{pct}%</Badge>
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>out of {m.total}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {showModal && (
        <Modal title="Add Marks" onClose={() => setShowModal(false)}>
          <Select label="Student" value={selStudent} onChange={setSelStudent} options={students.map(s => ({ value: s.id, label: s.name + " (" + s.id + ")" }))} />
          <Select label="Exam Type" value={form.exam} onChange={v => setForm(f => ({ ...f, exam: v }))} options={["Mid Term", "Final Term", "Test 1", "Test 2", "Mock Exam"].map(e => ({ value: e, label: e }))} />
          <Input label="Subject" value={form.subject} onChange={v => setForm(f => ({ ...f, subject: v }))} placeholder="e.g. Mathematics" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Marks Obtained" value={form.marks} onChange={v => setForm(f => ({ ...f, marks: v }))} type="number" />
            <Input label="Total Marks" value={form.total} onChange={v => setForm(f => ({ ...f, total: v }))} type="number" />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn onClick={addMarks}>Save Marks</Btn>
            <Btn variant="secondary" onClick={() => setShowModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ──────────────────────────────────────────
// ADMIN: FEE MANAGEMENT
// ──────────────────────────────────────────
function FeeManagement({ students, setStudents }) {
  const [showModal, setShowModal] = useState(false);
  const [selStudent, setSelStudent] = useState(students[0]?.id || "");
  const [form, setForm] = useState({ month: "June 2025", amount: "", paid: false });
  const [fineModal, setFineModal] = useState(false);
  const [fineForm, setFineForm] = useState({ studentId: students[0]?.id || "", reason: "", amount: "" });

  const addFee = () => {
    if (!form.month || !form.amount) { alert("Fill all fields."); return; }
    setStudents(prev => prev.map(s => s.id === selStudent ? { ...s, fees: [...s.fees, { month: form.month, amount: parseInt(form.amount), paid: form.paid }] } : s));
    setShowModal(false);
  };

  const addFine = () => {
    if (!fineForm.reason || !fineForm.amount) { alert("Fill all fields."); return; }
    setStudents(prev => prev.map(s => s.id === fineForm.studentId ? { ...s, fines: [...s.fines, { reason: fineForm.reason, amount: parseInt(fineForm.amount), date: new Date().toISOString().split("T")[0] }] } : s));
    setFineModal(false);
  };

  const togglePaid = (sid, fIdx) => {
    setStudents(prev => prev.map(s => s.id === sid ? { ...s, fees: s.fees.map((f, i) => i === fIdx ? { ...f, paid: !f.paid } : f) } : s));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Fee Management</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn onClick={() => setShowModal(true)}>+ Add Fee</Btn>
          <Btn variant="secondary" onClick={() => setFineModal(true)}>+ Add Fine</Btn>
        </div>
      </div>

      {students.map(s => (
        <div key={s.id} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
            <Avatar name={s.name} size={36} bg="#1a3c5e" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: "#111827" }}>{s.name}</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{s.id} · {s.class}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "#6b7280" }}>Total Fines</div>
              <div style={{ fontWeight: 700, color: s.fines.length ? "#ef4444" : "#10b981" }}>Rs. {s.fines.reduce((a, f) => a + f.amount, 0)}</div>
            </div>
          </div>
          {s.fees.length === 0 ? <p style={{ color: "#9ca3af", fontSize: 13 }}>No fee records.</p> : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 8 }}>
              {s.fees.map((f, i) => (
                <div key={i} style={{ background: f.paid ? "#f0fdf4" : "#fef2f2", border: `1px solid ${f.paid ? "#bbf7d0" : "#fecaca"}`, borderRadius: 8, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>{f.month}</div>
                    <div style={{ fontWeight: 700 }}>Rs. {f.amount}</div>
                  </div>
                  <button onClick={() => togglePaid(s.id, i)} style={{ background: f.paid ? "#10b981" : "#e5e7eb", color: f.paid ? "#fff" : "#374151", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                    {f.paid ? "Paid ✓" : "Unpaid"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {showModal && (
        <Modal title="Add Fee Record" onClose={() => setShowModal(false)}>
          <Select label="Student" value={selStudent} onChange={setSelStudent} options={students.map(s => ({ value: s.id, label: s.name }))} />
          <Input label="Month" value={form.month} onChange={v => setForm(f => ({ ...f, month: v }))} placeholder="e.g. June 2025" />
          <Input label="Amount (Rs.)" value={form.amount} onChange={v => setForm(f => ({ ...f, amount: v }))} type="number" />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, cursor: "pointer" }}>
              <input type="checkbox" checked={form.paid} onChange={e => setForm(f => ({ ...f, paid: e.target.checked }))} />
              Mark as Paid
            </label>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={addFee}>Add Fee</Btn>
            <Btn variant="secondary" onClick={() => setShowModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}

      {fineModal && (
        <Modal title="Add Fine" onClose={() => setFineModal(false)}>
          <Select label="Student" value={fineForm.studentId} onChange={v => setFineForm(f => ({ ...f, studentId: v }))} options={students.map(s => ({ value: s.id, label: s.name }))} />
          <Input label="Reason" value={fineForm.reason} onChange={v => setFineForm(f => ({ ...f, reason: v }))} placeholder="e.g. Late submission" />
          <Input label="Fine Amount (Rs.)" value={fineForm.amount} onChange={v => setFineForm(f => ({ ...f, amount: v }))} type="number" />
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn onClick={addFine}>Add Fine</Btn>
            <Btn variant="secondary" onClick={() => setFineModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ──────────────────────────────────────────
// NOTICES
// ──────────────────────────────────────────
function NoticesPanel({ notices, setNotices, isAdmin }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", target: "All" });

  const addNotice = () => {
    if (!form.title || !form.content) { alert("Fill all fields."); return; }
    setNotices(prev => [...prev, { id: Date.now(), date: new Date().toISOString().split("T")[0], ...form }]);
    setForm({ title: "", content: "", target: "All" });
    setShowModal(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Notices & Announcements</h2>
        {isAdmin && <Btn onClick={() => setShowModal(true)}>+ New Notice</Btn>}
      </div>
      {notices.length === 0 ? <p style={{ color: "#9ca3af" }}>No notices yet.</p> : notices.map(n => (
        <div key={n.id} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <div style={{ fontWeight: 700, color: "#111827", fontSize: 15 }}>📢 {n.title}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Badge color="gray">{n.target}</Badge>
              <span style={{ fontSize: 12, color: "#9ca3af" }}>{n.date}</span>
              {isAdmin && <button onClick={() => setNotices(prev => prev.filter(x => x.id !== n.id))} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16 }}>✕</button>}
            </div>
          </div>
          <p style={{ color: "#6b7280", fontSize: 14, margin: 0 }}>{n.content}</p>
        </div>
      ))}
      {showModal && (
        <Modal title="Add Notice" onClose={() => setShowModal(false)}>
          <Input label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v }))} required />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Content</label>
            <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={4} style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
          </div>
          <Select label="Target" value={form.target} onChange={v => setForm(f => ({ ...f, target: v }))} options={["All", "Students", "Teachers"].map(x => ({ value: x, label: x }))} />
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn onClick={addNotice}>Publish</Btn>
            <Btn variant="secondary" onClick={() => setShowModal(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ──────────────────────────────────────────
// REPORTS
// ──────────────────────────────────────────
function ReportsPanel({ students, teachers }) {
  const totalFees = students.reduce((s, st) => s + st.fees.filter(f => f.paid).reduce((a, f) => a + f.amount, 0), 0);
  const unpaidFees = students.reduce((s, st) => s + st.fees.filter(f => !f.paid).reduce((a, f) => a + f.amount, 0), 0);
  const totalFines = students.reduce((s, st) => s + st.fines.reduce((a, f) => a + f.amount, 0), 0);

  const topStudents = [...students].sort((a, b) => {
    const avgA = a.marks.length ? a.marks.reduce((s, m) => s + m.marks / m.total, 0) / a.marks.length : 0;
    const avgB = b.marks.length ? b.marks.reduce((s, m) => s + m.marks / m.total, 0) / b.marks.length : 0;
    return avgB - avgA;
  });

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>Reports & Analytics</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard label="Fee Collected" value={"Rs. " + totalFees.toLocaleString()} icon="💰" accent="#10b981" />
        <StatCard label="Fee Pending" value={"Rs. " + unpaidFees.toLocaleString()} icon="⏳" accent="#f59e0b" />
        <StatCard label="Fine Collected" value={"Rs. " + totalFines.toLocaleString()} icon="⚠️" accent="#ef4444" />
        <StatCard label="Total Students" value={students.length} icon="👨‍🎓" accent="#3b82f6" />
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>🏆 Student Rankings (by Academic Performance)</h3>
        {topStudents.map((s, i) => {
          const avg = s.marks.length ? Math.round(s.marks.reduce((sum, m) => sum + m.marks / m.total * 100, 0) / s.marks.length) : 0;
          const attTotal = s.attendance.present + s.attendance.absent + s.attendance.late;
          const att = attTotal ? Math.round(s.attendance.present / attTotal * 100) : 0;
          return (
            <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f3f4f6" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === 0 ? "#fef3c7" : i === 1 ? "#f3f4f6" : "#fff7ed", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: i === 0 ? "#92400e" : i === 1 ? "#374151" : "#c2410c" }}>{i + 1}</div>
                <Avatar name={s.name} size={32} bg="#1a3c5e" />
                <div><div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div><div style={{ fontSize: 12, color: "#6b7280" }}>{s.class}</div></div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Badge color={avg >= 80 ? "green" : avg >= 60 ? "amber" : "red"}>Avg: {avg}%</Badge>
                <Badge color={att >= 80 ? "green" : "amber"}>Att: {att}%</Badge>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>📊 Fee Collection Bar Chart</h3>
        <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 120 }}>
          {students.map(s => {
            const paid = s.fees.filter(f => f.paid).reduce((a, f) => a + f.amount, 0);
            const maxFee = Math.max(...students.map(st => st.fees.reduce((a, f) => a + f.amount, 0)), 1);
            const h = Math.round((paid / maxFee) * 100);
            return (
              <div key={s.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 10, color: "#6b7280" }}>Rs.{(paid / 1000).toFixed(1)}k</div>
                <div style={{ width: "100%", background: "#1a3c5e", borderRadius: "4px 4px 0 0", height: h + "%" }} />
                <div style={{ fontSize: 9, color: "#9ca3af", textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", width: "100%", whiteSpace: "nowrap" }}>{s.name.split(" ")[0]}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────
// SETTINGS
// ──────────────────────────────────────────
function SettingsPanel({ config, setConfig }) {
  const [form, setForm] = useState({ ...config });
  const [saved, setSaved] = useState(false);

  const save = () => { setConfig(form); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const fields = [
    ["centerName", "Center Name"], ["tagline", "Tagline"], ["ownerName", "Owner/Director Name"],
    ["established", "Established Year"], ["address", "Address"], ["phone", "Phone"],
    ["whatsapp", "WhatsApp"], ["email", "Email"], ["facebook", "Facebook URL"], ["youtube", "YouTube URL"],
  ];

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>Website & Center Settings</h2>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
          {fields.map(([key, label]) => (
            <Input key={key} label={label} value={form[key]} onChange={v => setForm(f => ({ ...f, [key]: v }))} />
          ))}
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 5 }}>About Section</label>
          <textarea value={form.about} onChange={e => setForm(f => ({ ...f, about: e.target.value }))} rows={4} style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Btn onClick={save}>💾 Save Settings</Btn>
          {saved && <span style={{ color: "#10b981", fontWeight: 600 }}>✅ Settings saved!</span>}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────
// STUDENT PORTAL
// ──────────────────────────────────────────
function StudentPortal({ student, notices }) {
  const [page, setPage] = useState("profile");
  const nav = STUDENT_NAV;

  const att = student.attendance.present + student.attendance.absent + student.attendance.late;
  const attPct = att ? Math.round(student.attendance.present / att * 100) : 0;
  const unpaidFees = student.fees.filter(f => !f.paid);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar nav={nav} active={page} onSelect={setPage} user={student} role="student" onLogout={() => window.location.reload()} sidebarOpen={false} setSidebarOpen={() => {}} />
      <main style={{ flex: 1, background: "#f8fafc", padding: 28, overflowY: "auto" }}>
        {/* PROFILE */}
        {page === "profile" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>My Profile</h2>
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24 }}>
                <Avatar name={student.name} size={80} bg="#1a3c5e" />
                <div>
                  <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{student.name}</h2>
                  <div style={{ color: "#6b7280", marginTop: 4 }}>{student.id} · Roll No: {student.rollNo}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <Badge color="blue">{student.class}</Badge>
                    <Badge color={attPct >= 80 ? "green" : "red"}>Attendance: {attPct}%</Badge>
                    <Badge color={unpaidFees.length === 0 ? "green" : "red"}>{unpaidFees.length === 0 ? "Fee Clear" : unpaidFees.length + " Fee Pending"}</Badge>
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
                {[["Father's Name", student.fatherName], ["Phone", student.phone], ["Email", student.email], ["Admission Date", student.admissionDate], ["Class/Program", student.class]].map(([l, v]) => (
                  <div key={l} style={{ background: "#f9fafb", borderRadius: 10, padding: "12px 16px" }}>
                    <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>{l}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ATTENDANCE */}
        {page === "attendance" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>My Attendance</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16, marginBottom: 20 }}>
              <StatCard label="Present Days" value={student.attendance.present} icon="✅" accent="#10b981" />
              <StatCard label="Absent Days" value={student.attendance.absent} icon="❌" accent="#ef4444" />
              <StatCard label="Late Arrivals" value={student.attendance.late} icon="⏰" accent="#f59e0b" />
              <StatCard label="Attendance %" value={attPct + "%"} icon="📊" accent={attPct >= 80 ? "#10b981" : "#ef4444"} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
              <div style={{ marginBottom: 8, fontWeight: 600, color: "#374151" }}>Overall Attendance: {attPct}%</div>
              <div style={{ background: "#e5e7eb", borderRadius: 8, height: 16, overflow: "hidden" }}>
                <div style={{ background: attPct >= 80 ? "#10b981" : attPct >= 60 ? "#f59e0b" : "#ef4444", height: "100%", borderRadius: 8, width: attPct + "%", transition: "width .5s" }} />
              </div>
              <div style={{ marginTop: 8, fontSize: 13, color: "#6b7280" }}>
                {attPct >= 80 ? "✅ Good attendance! Keep it up." : attPct >= 60 ? "⚠️ Attendance below 80%. Improvement needed." : "🚨 Critical! Attendance is very low."}
              </div>
            </div>
          </div>
        )}

        {/* RESULTS */}
        {page === "results" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>My Results</h2>
            {student.marks.length === 0 ? <p style={{ color: "#9ca3af" }}>No results available yet.</p> : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
                {student.marks.map((m, i) => {
                  const pct = Math.round(m.marks / m.total * 100);
                  return (
                    <div key={i} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 18 }}>
                      <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>{m.exam}</div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: "#111827", marginTop: 4 }}>{m.subject}</div>
                      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 28, fontWeight: 800, color: pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : "#ef4444" }}>{m.marks}</span>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 11, color: "#9ca3af" }}>out of {m.total}</div>
                          <Badge color={pct >= 80 ? "green" : pct >= 60 ? "amber" : "red"}>{pct}%</Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* FEES */}
        {page === "fees" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: "0 0 20px" }}>Fee Status</h2>
            {student.fees.length === 0 ? <p style={{ color: "#9ca3af" }}>No fee records.</p> : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12, marginBottom: 20 }}>
                {student.fees.map((f, i) => (
                  <div key={i} style={{ background: f.paid ? "#f0fdf4" : "#fef2f2", border: `1px solid ${f.paid ? "#bbf7d0" : "#fecaca"}`, borderRadius: 12, padding: 18 }}>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>{f.month}</div>
                    <div style={{ fontWeight: 800, fontSize: 22, color: "#111827", margin: "6px 0" }}>Rs. {f.amount}</div>
                    <Badge color={f.paid ? "green" : "red"}>{f.paid ? "✅ Paid" : "❌ Unpaid"}</Badge>
                  </div>
                ))}
              </div>
            )}
            {student.fines.length > 0 && (
              <div>
                <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700 }}>⚠️ Fines</h3>
                {student.fines.map((f, i) => (
                  <div key={i} style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{f.reason}</div>
                      <div style={{ fontSize: 12, color: "#9ca3af" }}>{f.date}</div>
                    </div>
                    <Badge color="red">Rs. {f.amount}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* NOTICES */}
        {page === "notices" && <NoticesPanel notices={notices} setNotices={() => {}} isAdmin={false} />}
      </main>
    </div>
  );
}

// ──────────────────────────────────────────
// ADMIN SHELL
// ──────────────────────────────────────────
function AdminShell({ role, user, students, setStudents, teachers, setTeachers, notices, setNotices, config, setConfig, onLogout }) {
  const [page, setPage] = useState("dashboard");
  const isSuperAdmin = role === "superadmin";

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar nav={ADMIN_NAV} active={page} onSelect={setPage} user={user} role={role} onLogout={onLogout} sidebarOpen={false} setSidebarOpen={() => {}} />
      <main style={{ flex: 1, background: "#f8fafc", padding: 28, overflowY: "auto" }}>
        {page === "dashboard" && <AdminDashboard students={students} teachers={teachers} notices={notices} />}
        {page === "students" && <StudentManagement students={students} setStudents={setStudents} />}
        {page === "teachers" && <TeacherManagement teachers={teachers} setTeachers={setTeachers} />}
        {page === "attendance" && <AttendanceManagement students={students} setStudents={setStudents} />}
        {page === "exams" && <ExamManagement students={students} setStudents={setStudents} />}
        {page === "fees" && <FeeManagement students={students} setStudents={setStudents} />}
        {page === "notices" && <NoticesPanel notices={notices} setNotices={setNotices} isAdmin={true} />}
        {page === "reports" && <ReportsPanel students={students} teachers={teachers} />}
        {page === "settings" && (isSuperAdmin ? <SettingsPanel config={config} setConfig={setConfig} /> : <div style={{ color: "#6b7280" }}>⛔ Super Admin access required for Settings.</div>)}
      </main>
    </div>
  );
}

// ──────────────────────────────────────────
// ROOT APP
// ──────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home"); // home | login | app
  const [auth, setAuth] = useState(null); // { role, user }
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [config, setConfig] = useState(SITE_CONFIG_DEFAULT);

  const handleAuth = (role, user) => {
    setAuth({ role, user });
    setView("app");
  };

  const handleLogout = () => {
    setAuth(null);
    setView("home");
  };

  if (view === "home") return <Homepage config={config} notices={notices} onLogin={() => setView("login")} />;
  if (view === "login") return <LoginPage config={config} students={students} onAuth={handleAuth} onBack={() => setView("home")} />;
  if (!auth) return null;

  if (auth.role === "student") {
    const liveStudent = students.find(s => s.id === auth.user.id) || auth.user;
    return <StudentPortal student={liveStudent} notices={notices} />;
  }

  return (
    <AdminShell
      role={auth.role}
      user={auth.user}
      students={students}
      setStudents={setStudents}
      teachers={teachers}
      setTeachers={setTeachers}
      notices={notices}
      setNotices={setNotices}
      config={config}
      setConfig={setConfig}
      onLogout={handleLogout}
    />
  );
}
