const features = [
  {
    title: "Adaptive security",
    description: "Device-aware sign in and real-time risk scoring."
  },
  {
    title: "Single-tap access",
    description: "Use Google, Apple, or passkeys with a single click."
  },
  {
    title: "Privacy-first",
    description: "Encrypted sessions with revocable access tokens."
  }
];

const socialProviders = [
  { name: "Google", action: "Continue with Google" },
  { name: "Apple", action: "Continue with Apple" },
  { name: "Microsoft", action: "Continue with Microsoft" }
];

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "48px 24px"
      }}
    >
      <section
        style={{
          width: "min(1200px, 100%)",
          display: "grid",
          gap: "32px",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
            padding: "12px"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#6366f1"
              }}
            >
              SafeShift Access
            </span>
            <h1 style={{ fontSize: "clamp(2.4rem, 3vw, 3.5rem)", margin: 0 }}>
              Welcome back to the future of secure sign in.
            </h1>
            <p style={{ margin: 0, color: "#64748b", fontSize: "1.05rem" }}>
              A modern login and registration experience built for speed, trust, and
              delightful onboarding.
            </p>
          </div>
          <div style={{ display: "grid", gap: "16px" }}>
            {features.map((feature) => (
              <div
                key={feature.title}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "18px",
                  boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
                  border: "1px solid rgba(148, 163, 184, 0.2)"
                }}
              >
                <h3 style={{ margin: "0 0 6px", fontSize: "1.1rem" }}>{feature.title}</h3>
                <p style={{ margin: 0, color: "#64748b" }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "linear-gradient(140deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))",
            borderRadius: "28px",
            padding: "28px",
            boxShadow: "0 20px 60px rgba(15, 23, 42, 0.15)",
            border: "1px solid rgba(148, 163, 184, 0.25)",
            backdropFilter: "blur(16px)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: "1.8rem" }}>Sign in</h2>
                <p style={{ margin: "6px 0 0", color: "#64748b" }}>
                  New here? <span style={{ color: "#4f46e5", fontWeight: 600 }}>Create account</span>
                </p>
              </div>
              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  background: "rgba(79, 70, 229, 0.12)",
                  color: "#4f46e5",
                  fontWeight: 600,
                  fontSize: "0.85rem"
                }}
              >
                Beta
              </span>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {socialProviders.map((provider) => (
                <button
                  key={provider.name}
                  type="button"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "14px",
                    border: "1px solid rgba(148, 163, 184, 0.4)",
                    background: "white",
                    cursor: "pointer",
                    fontWeight: 600
                  }}
                >
                  <span>{provider.action}</span>
                  <span style={{ color: "#94a3b8" }}>&rarr;</span>
                </button>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#94a3b8"
              }}
            >
              <span style={{ flex: 1, height: "1px", background: "rgba(148, 163, 184, 0.4)" }} />
              or
              <span style={{ flex: 1, height: "1px", background: "rgba(148, 163, 184, 0.4)" }} />
            </div>

            <form style={{ display: "grid", gap: "14px" }}>
              <label style={{ display: "grid", gap: "6px", fontSize: "0.95rem" }}>
                Work email
                <input
                  type="email"
                  placeholder="you@company.com"
                  style={{
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "1px solid rgba(148, 163, 184, 0.5)",
                    background: "rgba(248, 250, 252, 0.8)"
                  }}
                />
              </label>
              <label style={{ display: "grid", gap: "6px", fontSize: "0.95rem" }}>
                Password
                <input
                  type="password"
                  placeholder="••••••••"
                  style={{
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "1px solid rgba(148, 163, 184, 0.5)",
                    background: "rgba(248, 250, 252, 0.8)"
                  }}
                />
              </label>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.9rem",
                  color: "#64748b"
                }}
              >
                <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input type="checkbox" defaultChecked />
                  Remember me
                </label>
                <span style={{ color: "#4f46e5", fontWeight: 600 }}>Forgot password?</span>
              </div>
              <button
                type="submit"
                style={{
                  padding: "14px",
                  borderRadius: "14px",
                  border: "none",
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  color: "white",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 12px 24px rgba(79, 70, 229, 0.3)"
                }}
              >
                Sign in securely
              </button>
            </form>

            <div
              style={{
                display: "grid",
                gap: "10px",
                padding: "16px",
                borderRadius: "16px",
                background: "rgba(79, 70, 229, 0.08)",
                color: "#4338ca",
                fontSize: "0.9rem"
              }}
            >
              <strong>Security tip</strong>
              <span>
                Use passkeys to remove passwords entirely. We support biometric logins on all
                devices.
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
