// Mock service layer and realistic data models for enterprise dashboard

export interface Transaction {
  id: string;
  upiId: string;
  bank: string;
  amount: number;
  time: string;
  status: 'success' | 'failed' | 'pending';
  riskScore: number;
}

export interface FraudAlert {
  id: string;
  type: 'critical' | 'warning';
  title: string;
  desc: string;
  upiId: string;
  risk: number;
  time: string;
}

export interface ChartDataPoint {
  time: string;
  volume?: number;
  success?: number;
  failed?: number;
}

export const mockTransactions: Transaction[] = [
  { id: "TXN98237482", upiId: "rajesh.k@okicici", bank: "HDFC Bank", amount: 15400, time: "14:23:45", status: "success", riskScore: 12 },
  { id: "TXN98237483", upiId: "sneha.m@oksbi", bank: "SBI", amount: 250, time: "14:23:42", status: "success", riskScore: 5 },
  { id: "TXN98237484", upiId: "unknown77@ybl", bank: "Axis Bank", amount: 95000, time: "14:23:38", status: "failed", riskScore: 89 },
  { id: "TXN98237485", upiId: "merchant.pay@paytm", bank: "ICICI Bank", amount: 45, time: "14:23:31", status: "success", riskScore: 2 },
  { id: "TXN98237486", upiId: "vikas.d@okaxis", bank: "Kotak", amount: 12500, time: "14:23:25", status: "pending", riskScore: 45 },
  { id: "TXN98237487", upiId: "pooja.r@okhdfcbank", bank: "Bank of Baroda", amount: 3400, time: "14:23:19", status: "success", riskScore: 8 },
  { id: "TXN98237488", upiId: "vendor.x@ibl", bank: "IndusInd", amount: 120000, time: "14:23:05", status: "critical", riskScore: 95 } as any,
];

export const mockAlerts: FraudAlert[] = [
  {
    id: "ALT-001",
    type: "critical",
    title: "High Frequency Transfers",
    desc: "Multiple high-value transfers to newly registered UPI ID within 5 mins.",
    upiId: "unknown77@ybl",
    risk: 94,
    time: "2 mins ago"
  },
  {
    id: "ALT-002",
    type: "warning",
    title: "Location Anomaly",
    desc: "Transaction originating from blacklisted IP range.",
    upiId: "rahul.test@oksbi",
    risk: 76,
    time: "15 mins ago"
  },
  {
    id: "ALT-003",
    type: "warning",
    title: "Velocity Rule Breach",
    desc: "Exceeded daily transaction volume limit for merchant category.",
    upiId: "store.xyz@paytm",
    risk: 68,
    time: "1 hr ago"
  },
  {
    id: "ALT-004",
    type: "critical",
    title: "Velocity Attack Pattern",
    desc: "Consecutive micro-transactions followed by large value request.",
    upiId: "fake.acc@okaxis",
    risk: 91,
    time: "2 hrs ago"
  }
];

export const volumeData: ChartDataPoint[] = [
  { time: '00:00', volume: 1200 },
  { time: '04:00', volume: 800 },
  { time: '08:00', volume: 3200 },
  { time: '12:00', volume: 6800 },
  { time: '16:00', volume: 5400 },
  { time: '20:00', volume: 7200 },
  { time: '24:00', volume: 2100 },
];

export const successData: ChartDataPoint[] = [
  { time: '00:00', success: 1150, failed: 50 },
  { time: '04:00', success: 780, failed: 20 },
  { time: '08:00', success: 3100, failed: 100 },
  { time: '12:00', success: 6600, failed: 200 },
  { time: '16:00', success: 5200, failed: 200 },
  { time: '20:00', success: 7000, failed: 200 },
  { time: '24:00', success: 2050, failed: 50 },
];