import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import KpiCards from "@/components/dashboard/KpiCards";
import TransactionCharts from "@/components/dashboard/TransactionCharts";
import LiveTransactions from "@/components/dashboard/LiveTransactions";
import FraudAlerts from "@/components/dashboard/FraudAlerts";

export default function Dashboard() {
  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <Header />

        {/* Scrollable Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gradient">Overview</h1>
              <p className="text-sm text-muted-foreground mt-1">Real-time UPI payment monitoring and analytics</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
              Live Sync Active
            </div>
          </div>

          <KpiCards />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-1 lg:col-span-2 space-y-6">
              <TransactionCharts />
              <LiveTransactions />
            </div>
            <div className="col-span-1">
              <FraudAlerts />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}