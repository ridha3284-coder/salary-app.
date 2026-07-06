import React, { useState, useMemo } from "react";
import {
  Wallet,
  Users,
  HeartHandshake,
  CreditCard,
  Landmark,
  PiggyBank,
  ShieldAlert,
  Plus,
  Trash2,
  Scale,
} from "lucide-react";

const fmt = (n) => {
  const v = Number.isFinite(n) ? n : 0;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
    Math.round(v)
  );
};

let uid = 100;
const nextId = () => uid++;

export default function SalaryLedger() {
  const [salary, setSalary] = useState(111000);
  const [mother, setMother] = useState(10000);
  const [alimony, setAlimony] = useState(5000);

  const [installments, setInstallments] = useState([
    { id: nextId(), entity: "", monthly: 12600, total: 12, remaining: 12 },
  ]);

  const [debts, setDebts] = useState([
    { id: nextId(), entity: "", totalAmount: 0, monthly: 0, paid: 0 },
  ]);

  const [rows, setRows] = useState([
    { id: nextId(), label: "مصاريف الأسرة", percent: 58.6 },
    { id: nextId(), label: "القسط الشهري", percent: 11.4 },
    { id: nextId(), label: "سداد الدين المنفصل", percent: 18.0 },
    { id: nextId(), label: "ادخار للطوارئ", percent: 4.5 },
    { id: nextId(), label: "احتياطي للمصاريف غير المتوقعة", percent: 7.5 },
  ]);

  const installmentsTotal = useMemo(
    () => installments.reduce((s, i) => s + (Number(i.monthly) || 0), 0),
    [installments]
  );
  const debtsMonthlyTotal = useMemo(
    () => debts.reduce((s, d) => s + (Number(d.monthly) || 0), 0),
    [debts]
  );

  const totalFixed = mother + alimony + installmentsTotal + debtsMonthlyTotal;
  const remaining = salary - totalFixed;

  const percentTotal = rows.reduce((s, r) => s + (Number(r.percent) || 0), 0);
  const amountTotal = rows.reduce(
    (s, r) => s + (salary * (Number(r.percent) || 0)) / 100,
    0
  );

  const updateInstallment = (id, field, value) =>
    setInstallments((list) =>
      list.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  const addInstallment = () =>
    setInstallments((l) => [
      ...l,
      { id: nextId(), entity: "", monthly: 0, total: 0, remaining: 0 },
    ]);
  const removeInstallment = (id) =>
    setInstallments((l) => l.filter((i) => i.id !== id));

  const updateDebt = (id, field, value) =>
    setDebts((list) =>
      list.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  const addDebt = () =>
    setDebts((l) => [
      ...l,
      { id: nextId(), entity: "", totalAmount: 0, monthly: 0, paid: 0 },
    ]);
  const removeDebt = (id) => setDebts((l) => l.filter((d) => d.id !== id));

  const updateRow = (id, value) =>
    setRows((list) =>
      list.map((r) => (r.id === id ? { ...r, percent: value } : r))
    );

  const percentOk = Math.abs(percentTotal - 100) < 0.05;

  return (
    <div dir="rtl" lang="ar" className="ledger-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400..700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');

        .ledger-root {
          --ink: #16241F;
          --bg: #F2F5EF;
          --panel: #FFFFFF;
          --emerald: #0F5C46;
          --emerald-dark: #0B4536;
          --gold: #B8912E;
          --brick: #A5432B;
          --line: #D9DECB;
          --muted: #667066;
          font-family: 'IBM Plex Sans Arabic', sans-serif;
          background: var(--bg);
          color: var(--ink);
          min-height: 100vh;
          padding: 28px 16px 60px;
        }
        .ledger-root * { box-sizing: border-box; }
        .kufi { font-family: 'Reem Kufi', sans-serif; }
        .tab-num { font-variant-numeric: tabular-nums; }

        .wrap { max-width: 880px; margin: 0 auto; }

        .eyebrow {
          font-size: 12px;
          letter-spacing: 0.12em;
          color: var(--emerald);
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 6px;
        }
        .title {
          font-size: 30px;
          font-weight: 700;
          color: var(--emerald-dark);
          margin: 0 0 22px;
        }

        .receipt {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 18px;
          padding: 26px 26px 22px;
          position: relative;
          box-shadow: 0 10px 30px -18px rgba(15,92,70,0.35);
          margin-bottom: 14px;
        }
        .receipt::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: -11px;
          height: 22px;
          background-image: radial-gradient(circle at 12px 0, transparent 10px, var(--bg) 10.5px);
          background-size: 24px 22px;
          background-repeat: repeat-x;
        }

        .salary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .salary-label { font-size: 13px; color: var(--muted); font-weight: 600; }
        .salary-input {
          font-family: 'IBM Plex Sans Arabic', sans-serif;
          font-size: 34px;
          font-weight: 700;
          color: var(--emerald-dark);
          border: none;
          outline: none;
          background: transparent;
          width: 220px;
          text-align: right;
        }
        .salary-input:focus { border-bottom: 2px solid var(--emerald); }
        .unit { font-size: 15px; color: var(--muted); font-weight: 500; }

        .divider-strip {
          margin-top: 26px;
          padding-top: 16px;
          border-top: 1px dashed var(--line);
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .stat { text-align: center; flex: 1; min-width: 140px; }
        .stat-label { font-size: 12px; color: var(--muted); margin-bottom: 4px; }
        .stat-value { font-size: 20px; font-weight: 700; }
        .stat-value.pos { color: var(--emerald); }
        .stat-value.neg { color: var(--brick); }

        .section { margin-top: 34px; }
        .section-head {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }
        .section-head h2 {
          font-size: 17px;
          font-weight: 700;
          margin: 0;
          color: var(--emerald-dark);
        }
        .section-head svg { color: var(--emerald); flex-shrink: 0; }

        .card {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 14px;
          padding: 16px 18px;
          margin-bottom: 10px;
        }
        .card.accent-gold { border-right: 4px solid var(--gold); }
        .card.accent-brick { border-right: 4px solid var(--brick); }
        .card.accent-emerald { border-right: 4px solid var(--emerald); }

        .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .row-3 { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 10px; }

        label.f-label {
          font-size: 11.5px;
          color: var(--muted);
          font-weight: 600;
          display: block;
          margin-bottom: 4px;
        }
        input.f-input, input.f-text {
          width: 100%;
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 8px 10px;
          font-size: 14px;
          font-family: inherit;
          color: var(--ink);
          background: #FBFCFA;
        }
        input.f-input:focus, input.f-text:focus {
          outline: none;
          border-color: var(--emerald);
          background: #fff;
        }

        .fixed-simple {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }
        .fixed-simple .who { display: flex; align-items: center; gap: 10px; font-weight: 600; }
        .fixed-simple input { width: 140px; text-align: left; }

        .list-title-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .list-title-row .who { display: flex; gap: 8px; align-items: center; font-weight: 700; font-size: 14px; }
        .add-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 600;
          color: var(--emerald);
          background: #EAF3EE;
          border: none;
          border-radius: 8px;
          padding: 6px 10px;
          cursor: pointer;
        }
        .add-btn:hover { background: #DCEBE2; }
        .remove-btn {
          background: none;
          border: none;
          color: var(--brick);
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          border-radius: 6px;
        }
        .remove-btn:hover { background: #F5E6E1; }

        .entity-remaining {
          margin-top: 8px;
          font-size: 12.5px;
          color: var(--muted);
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .entity-remaining b { color: var(--ink); }

        table.plan {
          width: 100%;
          border-collapse: collapse;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 14px;
          overflow: hidden;
        }
        table.plan th {
          background: var(--emerald-dark);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          padding: 10px 12px;
          text-align: right;
        }
        table.plan td {
          padding: 9px 12px;
          border-bottom: 1px solid var(--line);
          font-size: 13.5px;
        }
        table.plan tr:last-child td { border-bottom: none; }
        table.plan input.pct-input {
          width: 64px;
          text-align: center;
          border: 1px solid var(--line);
          border-radius: 6px;
          padding: 4px 6px;
          font-size: 13px;
        }
        table.plan tfoot td {
          font-weight: 700;
          background: #F3F6F0;
          color: var(--emerald-dark);
        }
        .warn-badge {
          display: inline-block;
          margin-right: 8px;
          font-size: 11.5px;
          color: var(--brick);
          font-weight: 600;
        }

        @media (max-width: 640px) {
          .row-2, .row-3 { grid-template-columns: 1fr; }
          .divider-strip { justify-content: flex-start; }
          .salary-input { width: 160px; font-size: 26px; }
        }
      `}</style>

      <div className="wrap">
        <div className="eyebrow kufi">مسيّر الراتب الشخصي</div>
        <h1 className="title kufi">توزيع الراتب والالتزامات</h1>

        {/* Hero receipt */}
        <div className="receipt">
          <div className="salary-row">
            <div>
              <div className="salary-label">الراتب الشهري</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <input
                  className="salary-input tab-num"
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value) || 0)}
                />
                <span className="unit">دج</span>
              </div>
            </div>
            <Wallet size={34} color="#0F5C46" />
          </div>

          <div className="divider-strip">
            <div className="stat">
              <div className="stat-label">إجمالي الالتزامات الثابتة</div>
              <div className="stat-value tab-num">{fmt(totalFixed)} دج</div>
            </div>
            <div className="stat">
              <div className="stat-label">المتبقي بعد الالتزامات</div>
              <div className={`stat-value tab-num ${remaining >= 0 ? "pos" : "neg"}`}>
                {fmt(remaining)} دج
              </div>
            </div>
          </div>
        </div>

        {/* Fixed obligations */}
        <div className="section">
          <div className="section-head">
            <Scale size={18} />
            <h2>الالتزامات الشهرية الثابتة</h2>
          </div>

          <div className="card accent-gold">
            <div className="fixed-simple">
              <div className="who">
                <Users size={16} color="#B8912E" />
                مبلغ للأم
              </div>
              <input
                className="f-input tab-num"
                type="number"
                value={mother}
                onChange={(e) => setMother(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="card accent-brick">
            <div className="fixed-simple">
              <div className="who">
                <HeartHandshake size={16} color="#A5432B" />
                مبلغ النفقة
              </div>
              <input
                className="f-input tab-num"
                type="number"
                value={alimony}
                onChange={(e) => setAlimony(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          {/* Installments */}
          <div className="list-title-row">
            <div className="who">
              <CreditCard size={16} color="#0F5C46" />
              أقساط التقسيط
            </div>
            <button className="add-btn" onClick={addInstallment}>
              <Plus size={14} /> إضافة جهة
            </button>
          </div>

          {installments.map((it) => (
            <div className="card accent-emerald" key={it.id}>
              <div className="row-3">
                <div>
                  <label className="f-label">الجهة</label>
                  <input
                    className="f-text"
                    type="text"
                    placeholder="مثال: بنك القرض الشعبي"
                    value={it.entity}
                    onChange={(e) => updateInstallment(it.id, "entity", e.target.value)}
                  />
                </div>
                <div>
                  <label className="f-label">القسط الشهري (دج)</label>
                  <input
                    className="f-input tab-num"
                    type="number"
                    value={it.monthly}
                    onChange={(e) =>
                      updateInstallment(it.id, "monthly", Number(e.target.value) || 0)
                    }
                  />
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
                  <button className="remove-btn" onClick={() => removeInstallment(it.id)} title="حذف">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="row-2" style={{ marginTop: 10 }}>
                <div>
                  <label className="f-label">عدد الأقساط الإجمالي</label>
                  <input
                    className="f-input tab-num"
                    type="number"
                    value={it.total}
                    onChange={(e) =>
                      updateInstallment(it.id, "total", Number(e.target.value) || 0)
                    }
                  />
                </div>
                <div>
                  <label className="f-label">عدد الأقساط المتبقي</label>
                  <input
                    className="f-input tab-num"
                    type="number"
                    value={it.remaining}
                    onChange={(e) =>
                      updateInstallment(it.id, "remaining", Number(e.target.value) || 0)
                    }
                  />
                </div>
              </div>
              <div className="entity-remaining">
                <span>
                  المتبقي من الدين الإجمالي التقديري:{" "}
                  <b className="tab-num">
                    {fmt((Number(it.monthly) || 0) * (Number(it.remaining) || 0))} دج
                  </b>
                </span>
              </div>
            </div>
          ))}

          {/* Debts */}
          <div className="list-title-row" style={{ marginTop: 18 }}>
            <div className="who">
              <Landmark size={16} color="#A5432B" />
              الديون
            </div>
            <button className="add-btn" onClick={addDebt}>
              <Plus size={14} /> إضافة دين
            </button>
          </div>

          {debts.map((d) => {
            const rem = (Number(d.totalAmount) || 0) - (Number(d.paid) || 0);
            return (
              <div className="card accent-brick" key={d.id}>
                <div className="row-3">
                  <div>
                    <label className="f-label">الجهة المدينة</label>
                    <input
                      className="f-text"
                      type="text"
                      placeholder="مثال: قريب / زميل"
                      value={d.entity}
                      onChange={(e) => updateDebt(d.id, "entity", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="f-label">المبلغ الإجمالي (دج)</label>
                    <input
                      className="f-input tab-num"
                      type="number"
                      value={d.totalAmount}
                      onChange={(e) => updateDebt(d.id, "totalAmount", Number(e.target.value) || 0)}
                    />
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
                    <button className="remove-btn" onClick={() => removeDebt(d.id)} title="حذف">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="row-2" style={{ marginTop: 10 }}>
                  <div>
                    <label className="f-label">دفعة السداد الشهرية (دج)</label>
                    <input
                      className="f-input tab-num"
                      type="number"
                      value={d.monthly}
                      onChange={(e) => updateDebt(d.id, "monthly", Number(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="f-label">إجمالي ما تم دفعه (دج)</label>
                    <input
                      className="f-input tab-num"
                      type="number"
                      value={d.paid}
                      onChange={(e) => updateDebt(d.id, "paid", Number(e.target.value) || 0)}
                    />
                  </div>
                </div>
                <div className="entity-remaining">
                  <span>
                    المبلغ المتبقي: <b className="tab-num">{fmt(rem)} دج</b>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Percentage plan table */}
        <div className="section">
          <div className="section-head">
            <PiggyBank size={18} />
            <h2>خطة توزيع الراتب حسب النسب</h2>
          </div>

          <table className="plan">
            <thead>
              <tr>
                <th>البند</th>
                <th>النسبة</th>
                <th>المبلغ (دج)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.label}</td>
                  <td>
                    <input
                      className="pct-input tab-num"
                      type="number"
                      step="0.1"
                      value={r.percent}
                      onChange={(e) => updateRow(r.id, Number(e.target.value) || 0)}
                    />
                    <span style={{ marginRight: 4 }}>%</span>
                  </td>
                  <td className="tab-num">{fmt((salary * (Number(r.percent) || 0)) / 100)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>
                  المجموع
                  {!percentOk && (
                    <span className="warn-badge">
                      <ShieldAlert size={12} style={{ verticalAlign: "-2px" }} /> النسب لا تساوي 100%
                    </span>
                  )}
                </td>
                <td className="tab-num">{percentTotal.toFixed(1)}%</td>
                <td className="tab-num">{fmt(amountTotal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
