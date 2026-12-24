import Ion, { type IonName } from "./Ion";

// Example app screens drawn in HTML inside an iPhone frame, one per tab, so each tab
// shows its own screen. Figures are illustrative examples, not real user data.

export type ScreenKey = "dashboard" | "coach" | "goals" | "budgets";

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function IPhone({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19.3] rounded-[2.6rem] bg-[#0b0b0d] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-[#0b0f19] text-white">
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 z-20 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        <div className="flex items-center justify-between px-6 pt-2.5 text-[9px] font-semibold">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-[7px] w-[12px] rounded-[2px] border border-white/80" />
          </span>
        </div>
        <div className="flex h-[calc(100%-22px)] flex-col">{children}</div>
      </div>
    </div>
  );
}

function AppHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-4 pt-4 pb-2">
      <span className="text-[13px] font-semibold">{title}</span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
        <Ion name="notifications" size={12} />
      </span>
    </div>
  );
}

function TabBar({ active }: { active: ScreenKey }) {
  const tabs: { key: ScreenKey | "insights"; icon: IonName }[] = [
    { key: "dashboard", icon: "home" },
    { key: "insights", icon: "analytics" },
    { key: "coach", icon: "chatbubbles" },
    { key: "goals", icon: "flag" },
  ];
  const on = active === "budgets" ? "dashboard" : active;
  return (
    <div className="mt-auto flex items-center justify-around border-t border-white/10 bg-[#0e1320] px-2 pt-2 pb-4">
      {tabs.map((t) => (
        <span key={t.key} className={t.key === on ? "text-[#5b8cff]" : "text-white/35"}>
          <Ion name={t.icon} size={16} />
        </span>
      ))}
    </div>
  );
}

function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <AppHeader title="Pocketwize" />
      <div className="mx-4 rounded-2xl bg-gradient-to-br from-[#2a5fd6] to-[#14274d] p-3.5">
        <p className="text-[9px] text-white/70">Total balance, all banks</p>
        <p className="mt-1 text-[20px] font-bold tracking-tight">{naira(248750)}</p>
        <div className="mt-2.5 flex gap-1.5 text-[8px]">
          <span className="rounded-full bg-white/15 px-2 py-0.5">OPay</span>
          <span className="rounded-full bg-white/15 px-2 py-0.5">Moniepoint</span>
          <span className="rounded-full bg-white/15 px-2 py-0.5">GTBank</span>
        </div>
      </div>
      <div className="mx-4 mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white/[0.06] p-2.5">
          <p className="text-[8px] text-white/55">Money in</p>
          <p className="mt-0.5 text-[12px] font-semibold text-[#3ddc97]">{naira(320000)}</p>
        </div>
        <div className="rounded-xl bg-white/[0.06] p-2.5">
          <p className="text-[8px] text-white/55">Spent</p>
          <p className="mt-0.5 text-[12px] font-semibold">{naira(187400)}</p>
        </div>
      </div>
      <p className="mx-4 mt-3.5 text-[9px] font-semibold text-white/60">Recent</p>
      {[
        ["Chicken Republic", "Food", -6500],
        ["MTN airtime", "Airtime & data", -2000],
        ["Salary", "Income", 320000],
        ["Bolt", "Transport", -4300],
      ].map(([name, cat, amt]) => (
        <div key={name as string} className="mx-4 flex items-center justify-between border-b border-white/5 py-2">
          <div>
            <p className="text-[10px] font-medium">{name}</p>
            <p className="text-[8px] text-white/45">{cat}</p>
          </div>
          <p className={`text-[10px] font-semibold ${(amt as number) > 0 ? "text-[#3ddc97]" : ""}`}>
            {(amt as number) > 0 ? "+" : "-"}
            {naira(Math.abs(amt as number))}
          </p>
        </div>
      ))}
      <TabBar active="dashboard" />
    </>
  );
}

function Coach() {
  return (
    <>
      <AppHeader title="AI Coach" />
      <div className="flex flex-1 flex-col gap-2.5 px-3.5 pt-1">
        <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-[#2a5fd6] px-3 py-2 text-[10px] leading-snug">
          How much did I spend on food this month?
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.07] px-3 py-2.5 text-[10px] leading-snug text-white/90">
          You spent <b>{naira(42300)}</b> on food so far this month, across 14 payments. That is
          about {naira(8000)} more than last month.
          <div className="mt-2 space-y-1.5">
            {[
              ["Restaurants", 58],
              ["Groceries", 30],
              ["Snacks", 12],
            ].map(([l, p]) => (
              <div key={l as string}>
                <div className="mb-0.5 flex justify-between text-[8px] text-white/60">
                  <span>{l}</span>
                  <span>{p}%</span>
                </div>
                <Bar pct={p as number} color="#5b8cff" />
              </div>
            ))}
          </div>
        </div>
        <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-[#2a5fd6] px-3 py-2 text-[10px] leading-snug">
          Can I afford a ₦25k weekend trip?
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.07] px-3 py-2 text-[10px] leading-snug text-white/90">
          Yes, if you keep food under {naira(15000)} until month end. Want me to set that budget?
        </div>
      </div>
      <div className="mx-3.5 mb-2 flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-2 text-[9px] text-white/40">
        Ask about your money…
        <span className="ml-auto text-[#5b8cff]">
          <Ion name="send" size={11} />
        </span>
      </div>
      <TabBar active="coach" />
    </>
  );
}

function Goals() {
  const goals = [
    { name: "Rent 2027", saved: 540000, target: 900000, color: "#5b8cff", due: "Due March" },
    { name: "New laptop", saved: 310000, target: 450000, color: "#3ddc97", due: "Due June" },
    { name: "Emergency fund", saved: 120000, target: 500000, color: "#f5a319", due: "Ongoing" },
  ];
  return (
    <>
      <AppHeader title="Goals" />
      <div className="mx-4 rounded-2xl bg-white/[0.06] p-3">
        <p className="text-[9px] text-white/55">Saved towards goals</p>
        <p className="mt-0.5 text-[18px] font-bold">{naira(970000)}</p>
        <p className="mt-1 text-[8px] text-[#3ddc97]">On track for 2 of 3 goals</p>
      </div>
      <div className="mt-3 space-y-2.5 px-4">
        {goals.map((g) => {
          const pct = Math.round((g.saved / g.target) * 100);
          return (
            <div key={g.name} className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/5">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-lg"
                  style={{ background: `${g.color}26`, color: g.color }}
                >
                  <Ion name="flag" size={11} />
                </span>
                <div className="flex-1">
                  <p className="text-[10px] font-semibold">{g.name}</p>
                  <p className="text-[8px] text-white/45">{g.due}</p>
                </div>
                <span className="text-[10px] font-semibold">{pct}%</span>
              </div>
              <div className="mt-2">
                <Bar pct={pct} color={g.color} />
              </div>
              <p className="mt-1 text-[8px] text-white/50">
                {naira(g.saved)} of {naira(g.target)}
              </p>
            </div>
          );
        })}
      </div>
      <TabBar active="goals" />
    </>
  );
}

function Budgets() {
  const rows = [
    { name: "Food", used: 42300, limit: 60000, color: "#5b8cff" },
    { name: "Transport", used: 21800, limit: 25000, color: "#f5a319" },
    { name: "Airtime & data", used: 6000, limit: 10000, color: "#3ddc97" },
    { name: "Shopping", used: 33500, limit: 30000, color: "#ff6666" },
  ];
  return (
    <>
      <AppHeader title="Budget" />
      <div className="mx-4 rounded-2xl bg-white/[0.06] p-3">
        <p className="text-[9px] text-white/55">December budget</p>
        <div className="mt-0.5 flex items-baseline gap-1">
          <p className="text-[18px] font-bold">{naira(103600)}</p>
          <p className="text-[9px] text-white/50">of {naira(125000)}</p>
        </div>
        <div className="mt-2">
          <Bar pct={83} color="#5b8cff" />
        </div>
        <p className="mt-1.5 text-[8px] text-white/55">{naira(21400)} left for 8 days</p>
      </div>
      <div className="mt-3 space-y-2 px-4">
        {rows.map((r) => {
          const pct = Math.min(100, Math.round((r.used / r.limit) * 100));
          const over = r.used > r.limit;
          return (
            <div key={r.name} className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold">{r.name}</p>
                <p className={`text-[9px] ${over ? "text-[#ff6666]" : "text-white/55"}`}>
                  {over ? `${naira(r.used - r.limit)} over` : `${naira(r.limit - r.used)} left`}
                </p>
              </div>
              <div className="mt-1.5">
                <Bar pct={pct} color={over ? "#ff6666" : r.color} />
              </div>
            </div>
          );
        })}
      </div>
      <TabBar active="budgets" />
    </>
  );
}

export function PhoneScreen({ screen }: { screen: ScreenKey }) {
  if (screen === "coach") return <Coach />;
  if (screen === "goals") return <Goals />;
  if (screen === "budgets") return <Budgets />;
  return <Dashboard />;
}
