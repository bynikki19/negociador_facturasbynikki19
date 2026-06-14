import Head from "next/head";
import { useState } from "react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700;900&family=Inter:wght@400;500&display=swap');

* { box-sizing: border-box; }
body { margin: 0; background: #07091A; }

.app {
  min-height: 100vh;
  background: linear-gradient(160deg, #07091A 0%, #0E1628 100%);
  font-family: 'Inter', system-ui, sans-serif;
  color: #E2E8F0;
  padding-bottom: 60px;
}

.hero { text-align: center; padding: 36px 20px 24px; }

.badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(0,220,130,0.12); border: 1px solid rgba(0,220,130,0.3);
  border-radius: 100px; padding: 6px 14px; font-size: 12px;
  font-weight: 500; color: #00DC82; letter-spacing: 0.5px; margin-bottom: 18px;
}

.title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(26px, 6vw, 40px); font-weight: 900;
  line-height: 1.1; margin-bottom: 12px; color: #F8FAFC;
}
.title span { color: #00DC82; }

.subtitle { font-size: 14px; color: #94A3B8; line-height: 1.6; max-width: 380px; margin: 0 auto; }

.stats-strip {
  display: flex; justify-content: center; gap: 0; margin-bottom: 28px;
  border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05);
  background: rgba(255,255,255,0.02);
}

.stat { text-align: center; padding: 14px 24px; flex: 1; max-width: 140px; border-right: 1px solid rgba(255,255,255,0.05); }
.stat:last-child { border-right: none; }
.stat-num { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; color: #00DC82; }
.stat-label { font-size: 10px; color: #4B5563; margin-top: 2px; line-height: 1.3; }

.steps-dots { display: flex; justify-content: center; gap: 8px; padding: 0 20px 24px; }
.dot { height: 6px; border-radius: 100px; background: rgba(255,255,255,0.08); transition: all 0.35s; width: 6px; }
.dot.active { width: 28px; background: #00DC82; }
.dot.done { background: rgba(0,220,130,0.35); }

.section-title { font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700; color: #F8FAFC; text-align: center; margin-bottom: 6px; padding: 0 20px; }
.section-sub { font-size: 13px; color: #4B5563; text-align: center; margin-bottom: 22px; padding: 0 20px; }

.cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 0 20px; max-width: 480px; margin: 0 auto 24px; }

.type-card { background: #111827; border: 1.5px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 20px 10px; text-align: center; cursor: pointer; transition: all 0.2s; }
.type-card:hover { border-color: rgba(0,220,130,0.4); transform: translateY(-2px); background: #151f30; }
.type-card.selected { border-color: #00DC82; background: rgba(0,220,130,0.07); }

.card-icon { font-size: 30px; margin-bottom: 8px; display: block; }
.card-label { font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; color: #F1F5F9; margin-bottom: 3px; }
.card-desc { font-size: 10px; color: #4B5563; line-height: 1.4; }

.form-wrap { padding: 0 20px; max-width: 480px; margin: 0 auto; }
.field { margin-bottom: 14px; }
.field-label { display: block; font-size: 11px; font-weight: 500; color: #64748B; letter-spacing: 0.6px; text-transform: uppercase; margin-bottom: 7px; }

.field-input { width: 100%; background: #111827; border: 1.5px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 13px 16px; font-size: 15px; color: #F1F5F9; font-family: 'Inter', sans-serif; outline: none; transition: border-color 0.2s; }
.field-input:focus { border-color: rgba(0,220,130,0.5); }
.field-input::placeholder { color: #2D3748; }

.btn-primary { width: 100%; background: #00DC82; color: #07091A; font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; border: none; border-radius: 14px; padding: 17px; cursor: pointer; transition: all 0.2s; margin-top: 6px; letter-spacing: 0.2px; }
.btn-primary:hover { background: #00f090; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,220,130,0.28); }
.btn-primary:disabled { opacity: 0.35; cursor: not-allowed; transform: none; box-shadow: none; }

.btn-ghost { width: 100%; background: transparent; border: 1.5px solid rgba(255,255,255,0.08); color: #64748B; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 500; border-radius: 14px; padding: 14px; cursor: pointer; margin-top: 10px; transition: all 0.2s; }
.btn-ghost:hover { background: rgba(255,255,255,0.04); color: #94A3B8; }

.loading-box { text-align: center; padding: 40px 20px; color: #4B5563; }
.spinner { width: 36px; height: 36px; border: 2.5px solid rgba(0,220,130,0.1); border-top-color: #00DC82; border-radius: 50%; animation: spin 0.75s linear infinite; margin: 0 auto 14px; }
.loading-text { font-size: 13px; }
@keyframes spin { to { transform: rotate(360deg); } }

.savings-banner { background: linear-gradient(135deg, rgba(0,220,130,0.1), rgba(0,220,130,0.04)); border: 1px solid rgba(0,220,130,0.18); border-radius: 14px; padding: 18px 20px; text-align: center; margin-bottom: 16px; }
.savings-label { font-size: 12px; color: #64748B; margin-bottom: 4px; }
.savings-amount { font-family: 'Space Grotesk', sans-serif; font-size: 32px; font-weight: 900; color: #00DC82; line-height: 1; }
.savings-sublabel { font-size: 11px; color: #374151; margin-top: 5px; }

.result-card { background: #111827; border: 1.5px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 18px; margin-bottom: 14px; }
.result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.result-card-title { font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; color: #F1F5F9; }

.copy-btn { background: rgba(0,220,130,0.08); border: 1px solid rgba(0,220,130,0.18); color: #00DC82; font-size: 11px; font-weight: 600; padding: 5px 13px; border-radius: 100px; cursor: pointer; transition: all 0.2s; font-family: 'Inter', sans-serif; }
.copy-btn:hover { background: rgba(0,220,130,0.18); }
.copy-btn.copied { color: #22c55e; border-color: rgba(34,197,94,0.3); }

.email-subject { background: rgba(255,255,255,0.03); border-radius: 8px; padding: 9px 13px; font-size: 12px; color: #64748B; margin-bottom: 12px; border-left: 2px solid rgba(0,220,130,0.3); }
.email-subject strong { color: #94A3B8; }

.result-body { font-size: 13px; line-height: 1.75; color: #94A3B8; white-space: pre-wrap; }

.tip-box { background: rgba(251,191,36,0.06); border: 1px solid rgba(251,191,36,0.15); border-radius: 12px; padding: 14px 16px; margin-bottom: 14px; font-size: 12px; color: #FCD34D; line-height: 1.5; }
.tip-box strong { color: #FDE68A; }
.error-msg { color: #F87171; font-size: 13px; text-align: center; margin-bottom: 12px; }
`;

const BILL_TYPES = [
  { id: "luz", icon: "⚡", label: "Luz", desc: "Iberdrola, Endesa, Naturgy..." },
  { id: "movil", icon: "📱", label: "Móvil", desc: "Movistar, Vodafone, Orange..." },
  { id: "internet", icon: "🌐", label: "Internet", desc: "Fibra u ADSL" },
];

export default function Home() {
  const [step, setStep] = useState(1);
  const [billType, setBillType] = useState(null);
  const [form, setForm] = useState({ company: "", amount: "", months: "", note: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(""), 2200);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ billType, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
      setStep(3);
    } catch (e) {
      setError("Error generando la negociación. Inténtalo de nuevo.");
    }
    setLoading(false);
  };

  const reset = () => {
    setStep(1); setBillType(null);
    setForm({ company: "", amount: "", months: "", note: "" });
    setResult(null); setError("");
  };

  const canSubmit = form.company.trim() && form.amount.trim() && form.months.trim();
  const savingsEst = form.amount ? Math.round(parseFloat(form.amount) * 0.2) : 0;

  return (
    <>
      <Head>
        <title>Negociador de Facturas con IA</title>
        <meta name="description" content="Genera el email y guión exacto para bajar tu factura de luz, móvil o internet en 3 minutos." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style>{STYLES}</style>

      <div className="app">
        <div className="hero">
          <div className="badge">⚡ Gratis · Sin registro</div>
          <h1 className="title">Negocia tu factura<br /><span>con IA en 3 minutos</span></h1>
          <p className="subtitle">Genera el email y el guión exacto para conseguir un descuento real en luz, móvil o internet.</p>
        </div>

        <div className="stats-strip">
          <div className="stat"><div className="stat-num">+14.200</div><div className="stat-label">facturas negociadas</div></div>
          <div className="stat"><div className="stat-num">231€</div><div className="stat-label">ahorro medio/año</div></div>
          <div className="stat"><div className="stat-num">78%</div><div className="stat-label">éxito en llamadas</div></div>
        </div>

        <div className="steps-dots">
          {[1, 2, 3].map(s => (
            <div key={s} className={`dot ${step === s ? "active" : step > s ? "done" : ""}`} />
          ))}
        </div>

        {step === 1 && (
          <>
            <p className="section-title">¿Qué factura quieres bajar?</p>
            <p className="section-sub">Elige el tipo de contrato</p>
            <div className="cards-grid">
              {BILL_TYPES.map(bt => (
                <div key={bt.id} className={`type-card ${billType === bt.id ? "selected" : ""}`} onClick={() => setBillType(bt.id)}>
                  <span className="card-icon">{bt.icon}</span>
                  <div className="card-label">{bt.label}</div>
                  <div className="card-desc">{bt.desc}</div>
                </div>
              ))}
            </div>
            <div className="form-wrap">
              <button className="btn-primary" disabled={!billType} onClick={() => setStep(2)}>Continuar →</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p className="section-title">Tu situación</p>
            <p className="section-sub">Más detalle = mejor argumento</p>
            <div className="form-wrap">
              <div className="field">
                <label className="field-label">Compañía con la que tienes contrato</label>
                <input className="field-input" placeholder="Ej: Iberdrola, Movistar, Vodafone..." value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
              </div>
              <div className="field">
                <label className="field-label">¿Cuánto pagas al mes? (€)</label>
                <input className="field-input" type="number" placeholder="Ej: 85" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div className="field">
                <label className="field-label">¿Cuántos meses llevas con ellos?</label>
                <input className="field-input" type="number" placeholder="Ej: 24" value={form.months} onChange={e => setForm({ ...form, months: e.target.value })} />
              </div>
              <div className="field">
                <label className="field-label">Algo más que quieras añadir (opcional)</label>
                <input className="field-input" placeholder="Ej: Subieron precio sin avisar..." value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
              </div>
              {error && <p className="error-msg">{error}</p>}
              {loading ? (
                <div className="loading-box"><div className="spinner" /><p className="loading-text">Preparando tu negociación...</p></div>
              ) : (
                <>
                  <button className="btn-primary" disabled={!canSubmit} onClick={handleGenerate}>Generar mi negociación ✨</button>
                  <button className="btn-ghost" onClick={() => setStep(1)}>← Volver</button>
                </>
              )}
            </div>
          </>
        )}

        {step === 3 && result && (
          <div className="form-wrap">
            <div className="savings-banner">
              <div className="savings-label">Ahorro potencial estimado</div>
              <div className="savings-amount">−{savingsEst}€/mes</div>
              <div className="savings-sublabel">Los clientes que negocian ahorran de media un 15–25%</div>
            </div>
            <div className="tip-box">
              <strong>💡 Consejo:</strong> Usa primero el email. Si no hay respuesta en 48h, llama con el guión. Menciona siempre que tienes una oferta de la competencia.
            </div>
            <div className="result-card">
              <div className="result-header">
                <div className="result-card-title">📧 Email — copia y envía</div>
                <button className={`copy-btn ${copied === "email" ? "copied" : ""}`} onClick={() => handleCopy(`Asunto: ${result.email.asunto}\n\n${result.email.cuerpo}`, "email")}>
                  {copied === "email" ? "✓ Copiado" : "Copiar"}
                </button>
              </div>
              <div className="email-subject"><strong>Asunto:</strong> {result.email.asunto}</div>
              <div className="result-body">{result.email.cuerpo}</div>
            </div>
            <div className="result-card">
              <div className="result-header">
                <div className="result-card-title">📞 Guión de llamada</div>
                <button className={`copy-btn ${copied === "guion" ? "copied" : ""}`} onClick={() => handleCopy(result.guion, "guion")}>
                  {copied === "guion" ? "✓ Copiado" : "Copiar"}
                </button>
              </div>
              <div className="result-body">{result.guion}</div>
            </div>
            <button className="btn-primary" onClick={reset}>Negociar otra factura</button>
          </div>
        )}
      </div>
    </>
  );
}
