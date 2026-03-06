import { ZINGARO_COLORS } from "../lib/zingaro-colors";

// Black & White mockup palette
export const COLORS = {
  ...ZINGARO_COLORS,

  // Primary accent - black
  accent: "#111111",
  accentLight: "#333333",

  // Sidebar
  sidebarBg: "#111111",
  sidebarText: "#888888",
  sidebarTextActive: "#FFFFFF",
  sidebarHover: "rgba(255, 255, 255, 0.05)",
  sidebarBorder: "#222222",

  // General
  inputBorder: "#D1D5DB",
  inputBorderFocus: "#111111",
  cardBg: "#FFFFFF",
  cardBorder: "#E5E7EB",
  pageBg: "#F5F5F5",
  hoverBg: "#FAFAFA",

  // Status (kept minimal)
  statusActive: "#555555",
  statusBg: "#F0F0F0",

  // Warning / Info banners (muted)
  warningBg: "#F5F5F0",
  warningBorder: "#D4D4D0",
  warningText: "#555555",
  infoBg: "#F0F5F0",
  infoBorder: "#C0D0C0",
  infoText: "#444444",

  // WhatsApp chat (muted grays)
  whatsappGreen: "#666666",
  whatsappDarkGreen: "#333333",
  whatsappChatBg: "#E8E8E8",

  // Button
  btnPrimary: "#111111",
  btnSecondary: "#FFFFFF",
} as const;

export const NAV_ITEMS = [
  { label: "Dashboard", icon: "dashboard" },
  { label: "My Agents", icon: "agents" },
  { label: "Leads", icon: "leads" },
  { label: "Projects & Knowledge", icon: "projects" },
  { label: "Phone", icon: "phone" },
  { label: "Inbound", icon: "inbound" },
  { label: "WhatsApp", icon: "whatsapp" },
  { label: "Web Embeddings", icon: "web" },
  { label: "Outbound Campaigns", icon: "outbound", beta: true },
  { label: "Static Campaigns", icon: "static", beta: true },
  { label: "My Webhooks", icon: "webhooks" },
  { label: "Developer API", icon: "devapi" },
  { label: "Integrations", icon: "integrations" },
] as const;

export const CONNECTED_NUMBERS = [
  {
    name: "+919573815961",
    phone: "+919573815961",
    metaId: "758066290715099",
    voice: "Enabled",
    status: "Active",
  },
  {
    name: "Property Planners",
    phone: "+919411233098",
    metaId: "676642335542082",
    voice: "Enabled",
    status: "Active",
  },
] as const;

export const WHATSAPP_TEMPLATES = [
  { name: "Welcome Message", status: "Active", category: "Greeting" },
  { name: "Follow-up", status: "Active", category: "Marketing" },
  { name: "Appointment Confirmation", status: "Active", category: "Utility" },
  { name: "Payment Reminder", status: "Draft", category: "Utility" },
] as const;

export const CHAT_MESSAGES = [
  { text: "Hi, I want to book an appointment", isUser: true },
  { text: "Hello! I'd be happy to help you book an appointment. What service are you looking for?", isUser: false },
  { text: "Tomorrow at 3pm please", isUser: true },
  { text: "I've booked your appointment for tomorrow at 3:00 PM. You'll receive a confirmation shortly!", isUser: false },
] as const;

export const SCENE_DURATIONS = {
  intro: 180,
  whatsappLanding: 300,
  addNumber: 390,
  configureSettings: 390,
  messageTemplates: 330,
  livePreview: 390,
  cta: 180,
} as const;

export const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);
