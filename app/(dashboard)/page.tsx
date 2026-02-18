"use client";

import { NotionHeader } from "@/components/ui/NotionHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ImageCard } from "@/components/ui/ImageCard";
import { DraggableGrid } from "@/components/ui/DraggableGrid";

import { 
  Building2, 
  Wallet, 
  Megaphone, 
  ShoppingBag, 
  LifeBuoy,
  Settings,
  Shield,
  BookOpen,
  LineChart,
  BarChart,
  Users,
  Calendar,
  FileText,
  Newspaper,
  Plane,
  FolderOpen
} from "lucide-react";
import { useState } from "react";
import { WeeklyCalendar } from "@/components/ui/WeeklyCalendar";
import { TasksBoard } from "@/components/ui/TasksBoard";

export default function Dashboard() {
  const [homeView, setHomeView] = useState<"schedule" | "tasks" | "news" | "trips" | "events" | "files" | "company">("schedule");
  const [adminView, setAdminView] = useState<"plan" | "strategy" | "activities" | "partners" | "channels" | "resources" | "relations">("plan");
  const [opsView, setOpsView] = useState<"offices" | "branches" | "franchise">("offices");
  const [financeView, setFinanceView] = useState<"budget" | "accounts" | "invoices" | "payee" | "transactions" | "investors" | "shareholders">("budget");
  const [peopleView, setPeopleView] = useState<"employees" | "teams" | "attendance" | "payroll" | "recruitment" | "performance">("employees");
  const [marketingView, setMarketingView] = useState<"market" | "campaign" | "content" | "competitors">("market");
  const [salesView, setSalesView] = useState<"clients" | "deals" | "leads">("clients");
  const [softwareView, setSoftwareView] = useState<"inventory" | "development" | "licenses">("inventory");
  const [supportView, setSupportView] = useState<"tickets" | "knowledge" | "contact">("tickets");
  
  // Helper to determine active tab name
  const getActiveTabName = (view: typeof homeView) => {
    switch (view) {
      case "schedule": return "Schedule";
      case "tasks": return "Tasks";
      case "news": return "News";
      case "trips": return "Trips";
      case "events": return "Events";
      case "files": return "Files";
      case "company": return "Company";
      default: return "Schedule";
    }
  };

  // Mock Data for Tabs
  const companyItems = [
    { id: "1", title: "Schedule", imageSrc: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=300&auto=format&fit=crop" },
    { id: "2", title: "Tasks", imageSrc: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=300&auto=format&fit=crop" },
    { id: "3", title: "News", imageSrc: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=300&auto=format&fit=crop" },
    { id: "4", title: "Trips", imageSrc: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=300&auto=format&fit=crop" },
    { id: "5", title: "Files", imageSrc: "https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=300&auto=format&fit=crop" },
    { id: "6", title: "Company", imageSrc: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=300&auto=format&fit=crop" },
  ];

  const newsItems = [
    { id: "n1", title: "Product Launch", imageSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=300&auto=format&fit=crop" },
    { id: "n2", title: "Press Release", imageSrc: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=300&auto=format&fit=crop" },
    { id: "n3", title: "Q1 Update", imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300&auto=format&fit=crop" },
    { id: "n4", title: "Team Spotlight", imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop" },
  ];

  const tripsItems = [
    { id: "t1", title: "Dubai Conference", imageSrc: "https://images.unsplash.com/photo-1512453979798-5ea936a79402?q=80&w=300&auto=format&fit=crop" },
    { id: "t2", title: "London Office", imageSrc: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=300&auto=format&fit=crop" },
    { id: "t3", title: "NYC Summit", imageSrc: "https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?q=80&w=300&auto=format&fit=crop" },
    { id: "t4", title: "Tokyo Visit", imageSrc: "https://images.unsplash.com/photo-1503899036084-c55cdd92a804?q=80&w=300&auto=format&fit=crop" },
  ];

  const eventsItems = [
    { id: "e1", title: "Town Hall", imageSrc: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=300&auto=format&fit=crop" },
    { id: "e2", title: "Hackathon", imageSrc: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=300&auto=format&fit=crop" },
    { id: "e3", title: "Holiday Party", imageSrc: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=300&auto=format&fit=crop" },
    { id: "e4", title: "Workshop", imageSrc: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=300&auto=format&fit=crop" },
  ];

  const filesItems = [
    { id: "f1", title: "Brand Assets", imageSrc: "https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=300&auto=format&fit=crop" },
    { id: "f2", title: "Contracts", imageSrc: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300&auto=format&fit=crop" },
    { id: "f3", title: "Policies", imageSrc: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=300&auto=format&fit=crop" },
    { id: "f4", title: "Reports", imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop" },
  ];

  // Administrator Data
  const adminPlanItems = [
    { id: "ap1", title: "Executive Summary", imageSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=300&auto=format&fit=crop" },
    { id: "ap2", title: "Mission Statement", imageSrc: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=300&auto=format&fit=crop" },
    { id: "ap3", title: "SWOT Analysis", imageSrc: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=300&auto=format&fit=crop" },
    { id: "ap4", title: "Financial Projections", imageSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminStrategyItems = [
    { id: "as1", title: "Market Penetration", imageSrc: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?q=80&w=300&auto=format&fit=crop" },
    { id: "as2", title: "Product Development", imageSrc: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=300&auto=format&fit=crop" },
    { id: "as3", title: "Diversification", imageSrc: "https://images.unsplash.com/photo-1553877607-2e88cbff9d33?q=80&w=300&auto=format&fit=crop" },
    { id: "as4", title: "Acquisition", imageSrc: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminActivitiesItems = [
    { id: "aa1", title: "Daily Standup", imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop" },
    { id: "aa2", title: "Weekly Review", imageSrc: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=300&auto=format&fit=crop" },
    { id: "aa3", title: "Quarterly Planning", imageSrc: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=300&auto=format&fit=crop" },
    { id: "aa4", title: "Team Building", imageSrc: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminPartnersItems = [
    { id: "apr1", title: "Suppliers", imageSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=300&auto=format&fit=crop" },
    { id: "apr2", title: "Distributors", imageSrc: "https://images.unsplash.com/photo-1566576912902-192dd01ae131?q=80&w=300&auto=format&fit=crop" },
    { id: "apr3", title: "Tech Partners", imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=300&auto=format&fit=crop" },
    { id: "apr4", title: "Consultants", imageSrc: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminChannelsItems = [
    { id: "ac1", title: "Direct Sales", imageSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=300&auto=format&fit=crop" },
    { id: "ac2", title: "Online Store", imageSrc: "https://images.unsplash.com/photo-1472851294608-415522f96319?q=80&w=300&auto=format&fit=crop" },
    { id: "ac3", title: "Retail Partners", imageSrc: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=300&auto=format&fit=crop" },
    { id: "ac4", title: "Social Media", imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminResourcesItems = [
    { id: "ar1", title: "Human Resources", imageSrc: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=300&auto=format&fit=crop" },
    { id: "ar2", title: "Capital", imageSrc: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=300&auto=format&fit=crop" },
    { id: "ar3", title: "Technology", imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300&auto=format&fit=crop" },
    { id: "ar4", title: "Infrastructure", imageSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=300&auto=format&fit=crop" },
  ];

  const adminRelationsItems = [
    { id: "arl1", title: "Public Relations", imageSrc: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=300&auto=format&fit=crop" },
    { id: "arl2", title: "Investor Relations", imageSrc: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=300&auto=format&fit=crop" },
    { id: "arl3", title: "Customer Relations", imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=300&auto=format&fit=crop" },
    { id: "arl4", title: "Gov Relations", imageSrc: "https://images.unsplash.com/photo-1526304640152-d4619684e484?q=80&w=300&auto=format&fit=crop" },
  ];

  // Operations Data
  const opsOfficesItems = [
    { id: "oo1", title: "Global HQ (USA)", imageSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=300&auto=format&fit=crop" },
    { id: "oo2", title: "London Office", imageSrc: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=300&auto=format&fit=crop" },
    { id: "oo3", title: "Dubai Office", imageSrc: "https://images.unsplash.com/photo-1512453979798-5ea936a79402?q=80&w=300&auto=format&fit=crop" },
    { id: "oo4", title: "Singapore Office", imageSrc: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=300&auto=format&fit=crop" },
  ];

  const opsBranchesItems = [
    { id: "ob1", title: "North America Ops", imageSrc: "https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?q=80&w=300&auto=format&fit=crop" },
    { id: "ob2", title: "MENA Ops", imageSrc: "https://images.unsplash.com/photo-1542259681-d4cd7a9a7dd4?q=80&w=300&auto=format&fit=crop" },
    { id: "ob3", title: "APAC Ops", imageSrc: "https://images.unsplash.com/photo-1535139262971-c51845709a48?q=80&w=300&auto=format&fit=crop" },
    { id: "ob4", title: "Europe Ops", imageSrc: "https://images.unsplash.com/photo-1471623432079-b009d30b6729?q=80&w=300&auto=format&fit=crop" },
  ];

  const opsFranchiseItems = [
    { id: "of1", title: "Dubai Mall Outlet", imageSrc: "https://images.unsplash.com/photo-1567449303078-57a63695666b?q=80&w=300&auto=format&fit=crop" },
    { id: "of2", title: "London High St", imageSrc: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=300&auto=format&fit=crop" },
    { id: "of3", title: "NYC Times Square", imageSrc: "https://images.unsplash.com/photo-1534234828563-02f5e7188f8d?q=80&w=300&auto=format&fit=crop" },
    { id: "of4", title: "Tokyo Ginza", imageSrc: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=300&auto=format&fit=crop" },
  ];

// Finance Data
  const financeBudgetItems = [
    { id: "fb1", title: "Global Budget", imageSrc: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300&auto=format&fit=crop" },
    { id: "fb2", title: "Dept Budgets", imageSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=300&auto=format&fit=crop" },
    { id: "fb3", title: "Forecasting", imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop" },
    { id: "fb4", title: "Cost Analysis", imageSrc: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=300&auto=format&fit=crop" },
  ];
  const financeAccountsItems = [
    { id: "fa1", title: "Checking (Chase)", imageSrc: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=300&auto=format&fit=crop" },
    { id: "fa2", title: "Savings (Boa)", imageSrc: "https://images.unsplash.com/photo-1563198804-b144dfc783ab?q=80&w=300&auto=format&fit=crop" },
    { id: "fa3", title: "Credit Line", imageSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=300&auto=format&fit=crop" },
    { id: "fa4", title: "Petty Cash", imageSrc: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=300&auto=format&fit=crop" },
  ];
  const financeInvoicesItems = [
    { id: "fi1", title: "Receivable", imageSrc: "https://images.unsplash.com/photo-1554224154-260312cb396c?q=80&w=300&auto=format&fit=crop" },
    { id: "fi2", title: "Payable", imageSrc: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=300&auto=format&fit=crop" },
    { id: "fi3", title: "Overdue", imageSrc: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=300&auto=format&fit=crop" },
    { id: "fi4", title: "Drafts", imageSrc: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=300&auto=format&fit=crop" },
  ];
  const financePayeeItems = [
    { id: "fp1", title: "Vendors", imageSrc: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=300&auto=format&fit=crop" },
    { id: "fp2", title: "Contractors", imageSrc: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=300&auto=format&fit=crop" },
    { id: "fp3", title: "Employees", imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop" },
  ];
  const financeTransactionsItems = [
    { id: "ft1", title: "Recent", imageSrc: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?q=80&w=300&auto=format&fit=crop" },
    { id: "ft2", title: "Pending", imageSrc: "https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?q=80&w=300&auto=format&fit=crop" },
    { id: "ft3", title: "Recurring", imageSrc: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=300&auto=format&fit=crop" },
  ];
  const financeInvestorsItems = [
    { id: "fin1", title: "Seed Round", imageSrc: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=300&auto=format&fit=crop" },
    { id: "fin2", title: "Series A", imageSrc: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=300&auto=format&fit=crop" },
    { id: "fin3", title: "Updates", imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop" },
  ];
  const financeShareholdersItems = [
    { id: "fsh1", title: "Equity Cap Table", imageSrc: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=300&auto=format&fit=crop" },
    { id: "fsh2", title: "Dividends", imageSrc: "https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?q=80&w=300&auto=format&fit=crop" },
  ];

  // People Data
  const peopleEmployeesItems = [
    { id: "pe1", title: "Directory", imageSrc: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=300&auto=format&fit=crop" },
    { id: "pe2", title: "Org Chart", imageSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=300&auto=format&fit=crop" },
    { id: "pe3", title: "Contracts", imageSrc: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=300&auto=format&fit=crop" },
  ];
  const peopleTeamsItems = [
    { id: "pt1", title: "Engineering", imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop" },
    { id: "pt2", title: "C-Suite", imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=300&auto=format&fit=crop" },
    { id: "pt3", title: "Product", imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=300&auto=format&fit=crop" },
  ];
  const peopleAttendanceItems = [
    { id: "pa1", title: "Timesheets", imageSrc: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=300&auto=format&fit=crop" },
    { id: "pa2", title: "Leave Requests", imageSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=300&auto=format&fit=crop" },
    { id: "pa3", title: "Holidays", imageSrc: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=300&auto=format&fit=crop" },
  ];
  const peoplePayrollItems = [
    { id: "pp1", title: "Run Payroll", imageSrc: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300&auto=format&fit=crop" },
    { id: "pp2", title: "Payslips", imageSrc: "https://images.unsplash.com/photo-1554224154-260312cb396c?q=80&w=300&auto=format&fit=crop" },
    { id: "pp3", title: "Tax Docs", imageSrc: "https://images.unsplash.com/photo-1586483777278-22da95561a0c?q=80&w=300&auto=format&fit=crop" },
  ];
  const peopleRecruitmentItems = [
    { id: "pr1", title: "Open Roles", imageSrc: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=300&auto=format&fit=crop" },
    { id: "pr2", title: "Candidates", imageSrc: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=300&auto=format&fit=crop" },
    { id: "pr3", title: "Interviews", imageSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop" },
  ];
  const peoplePerformanceItems = [
    { id: "pper1", title: "Reviews", imageSrc: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=300&auto=format&fit=crop" },
    { id: "pper2", title: "Goals (OKRs)", imageSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=300&auto=format&fit=crop" },
    { id: "pper3", title: "Feedback", imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=300&auto=format&fit=crop" },
  ];

  // Marketing Data
  const marketingMarketItems = [
    { id: "mm1", title: "Research", imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300&auto=format&fit=crop" },
    { id: "mm2", title: "Demographics", imageSrc: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=300&auto=format&fit=crop" },
    { id: "mm3", title: "Trends", imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop" },
  ];
  const marketingCampaignItems = [
    { id: "mc1", title: "Email Blast", imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=300&auto=format&fit=crop" },
    { id: "mc2", title: "PPC Ads", imageSrc: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=300&auto=format&fit=crop" },
    { id: "mc3", title: "Social Ads", imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&auto=format&fit=crop" },
  ];
  const marketingContentItems = [
    { id: "mcont1", title: "Blog Posts", imageSrc: "https://images.unsplash.com/photo-1499750310159-52fddf33e5ea?q=80&w=300&auto=format&fit=crop" },
    { id: "mcont2", title: "Graphics", imageSrc: "https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=300&auto=format&fit=crop" },
    { id: "mcont3", title: "Videos", imageSrc: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=300&auto=format&fit=crop" },
  ];
  const marketingCompetitorsItems = [
    { id: "mcont1", title: "ThirdWave", imageSrc: "https://images.unsplash.com/photo-1499750310159-52fddf33e5ea?q=80&w=300&auto=format&fit=crop" },
    { id: "mcont2", title: "Starbucks", imageSrc: "https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=300&auto=format&fit=crop" },
    { id: "mcont3", title: "Tim Hortons", imageSrc: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=300&auto=format&fit=crop" },
  ];

  // Sales Data
  const salesClientsItems = [
    { id: "sc1", title: "Enterprise", imageSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=300&auto=format&fit=crop" },
    { id: "sc2", title: "SMB", imageSrc: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=300&auto=format&fit=crop" },
    { id: "sc3", title: "VIP", imageSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=300&auto=format&fit=crop" },
  ];
  const salesDealsItems = [
    { id: "sd1", title: "Pipeline", imageSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=300&auto=format&fit=crop" },
    { id: "sd2", title: "Closed Won", imageSrc: "https://images.unsplash.com/photo-1574607383476-f517f260d30b?q=80&w=300&auto=format&fit=crop" },
    { id: "sd3", title: "Negotiation", imageSrc: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=300&auto=format&fit=crop" },
  ];
  const salesLeadsItems = [
    { id: "sl1", title: "Inbound", imageSrc: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=300&auto=format&fit=crop" },
    { id: "sl2", title: "Outbound", imageSrc: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&auto=format&fit=crop" },
    { id: "sl3", title: "Referrals", imageSrc: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=300&auto=format&fit=crop" },
  ];

  // Software Data
  const softwareInventoryItems = [
    { id: "sin1", title: "SaaS Apps", imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300&auto=format&fit=crop" },
    { id: "sin2", title: "Hardware", imageSrc: "https://images.unsplash.com/photo-1517430816045-df4b7de8db98?q=80&w=300&auto=format&fit=crop" },
    { id: "sin3", title: "Access Control", imageSrc: "https://images.unsplash.com/photo-1614064641938-3e858a915f32?q=80&w=300&auto=format&fit=crop" },
  ];
  const softwareDevItems = [
    { id: "sdev1", title: "Github Repos", imageSrc: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=300&auto=format&fit=crop" },
    { id: "sdev2", title: "CI/CD Pipelines", imageSrc: "https://images.unsplash.com/photo-1667372393119-c81c0c275399?q=80&w=300&auto=format&fit=crop" },
    { id: "sdev3", title: "API Stats", imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300&auto=format&fit=crop" },
  ];
  const softwareLicensesItems = [
    { id: "slic1", title: "Active Licenses", imageSrc: "https://images.unsplash.com/photo-1568205612837-0172ef5d9d6f?q=80&w=300&auto=format&fit=crop" },
    { id: "slic2", title: "Renewals", imageSrc: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=300&auto=format&fit=crop" },
    { id: "slic3", title: "Compliance", imageSrc: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=300&auto=format&fit=crop" },
  ];

  // Support Data
  const supportTicketsItems = [
    { id: "st1", title: "Open Tickets", imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=300&auto=format&fit=crop" },
    { id: "st2", title: "Resolved", imageSrc: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=300&auto=format&fit=crop" },
    { id: "st3", title: "Escalated", imageSrc: "https://images.unsplash.com/photo-1599658880436-c61792e70672?q=80&w=300&auto=format&fit=crop" },
  ];
  const supportKnowledgeItems = [
    { id: "sk1", title: "FAQs", imageSrc: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=300&auto=format&fit=crop" },
    { id: "sk2", title: "Guides", imageSrc: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=300&auto=format&fit=crop" },
    { id: "sk3", title: "Video Tutorials", imageSrc: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=300&auto=format&fit=crop" },
  ];
  const supportContactItems = [
    { id: "scon1", title: "Call Center", imageSrc: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=300&auto=format&fit=crop" },
    { id: "scon2", title: "Live Chat", imageSrc: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=300&auto=format&fit=crop" },
    { id: "scon3", title: "Social Support", imageSrc: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=300&auto=format&fit=crop" },
  ];

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <NotionHeader />
      
      {/* Home Section */}
      <div className="mb-12">
         <SectionHeader 
           title="Home" 
           icon={Building2} 
           colorClass="text-muted-foreground"
           activeTab={getActiveTabName(homeView)}
           items={[
             { 
               name: "Schedule", 
               href: "#", 
               icon: Calendar,
               onClick: () => setHomeView("schedule") 
             },
             { 
               name: "Tasks", 
               href: "#", 
               icon: FileText,
               onClick: () => setHomeView("tasks")
             },
             { 
               name: "Files", 
               href: "#", 
               icon: FolderOpen,
               onClick: () => setHomeView("files")
             },
             {
                name: "Events",
                href: "#",
                icon: Megaphone, // Using Megaphone or similar if Calendar is taken
                onClick: () => setHomeView("events")
             },
             { 
               name: "Trips", 
               href: "#", 
               icon: Plane,
               onClick: () => setHomeView("trips")
             },
             { 
               name: "News", 
               href: "#", 
               icon: Newspaper,
               onClick: () => setHomeView("news")
             },
             { 
               name: "Company", 
               href: "#", 
               icon: Building2,
               onClick: () => setHomeView("company")
             },
           ]} 
         />
         
         {homeView === "schedule" ? (
           <WeeklyCalendar />
         ) : homeView === "tasks" ? (
           <TasksBoard />
         ) : homeView === "news" ? (
            <DraggableGrid key="news" initialItems={newsItems} />
         ) : homeView === "trips" ? (
            <DraggableGrid key="trips" initialItems={tripsItems} />
         ) : homeView === "events" ? (
            <DraggableGrid key="events" initialItems={eventsItems} />
         ) : homeView === "files" ? (
            <DraggableGrid key="files" initialItems={filesItems} />
         ) : (
           <DraggableGrid key="company" initialItems={companyItems} />
         )}
      </div>

      {/* Operations Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Operations" 
           icon={Settings} 
           colorClass="text-emerald-500"
           activeTab={opsView.charAt(0).toUpperCase() + opsView.slice(1)}
           items={[
             { name: "Franchise", href: "#", onClick: () => setOpsView("franchise") },
             { name: "Branches", href: "#", onClick: () => setOpsView("branches") },
             { name: "Offices", href: "#", onClick: () => setOpsView("offices") },
           ]} 
        />
        {opsView === "offices" ? (
           <DraggableGrid key="offices" initialItems={opsOfficesItems} />
        ) : opsView === "branches" ? (
           <DraggableGrid key="branches" initialItems={opsBranchesItems} />
        ) : (
           <DraggableGrid key="franchise" initialItems={opsFranchiseItems} />
        )}
      </div>

      {/* Administrator Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Administrator" 
           icon={Shield} 
           colorClass="text-orange-500"
           activeTab={adminView.charAt(0).toUpperCase() + adminView.slice(1)}
           items={[
             { name: "Plan", href: "#", onClick: () => setAdminView("plan") },
             { name: "Strategy", href: "#", onClick: () => setAdminView("strategy") },
             { name: "Activities", href: "#", onClick: () => setAdminView("activities") },
             { name: "Partners", href: "#", onClick: () => setAdminView("partners") },
             { name: "Channels", href: "#", onClick: () => setAdminView("channels") },
             { name: "Resources", href: "#", onClick: () => setAdminView("resources") },
             { name: "Relations", href: "#", onClick: () => setAdminView("relations") },
           ]} 
         />
         {adminView === "plan" ? (
            <DraggableGrid key="plan" initialItems={adminPlanItems} />
         ) : adminView === "strategy" ? (
            <DraggableGrid key="strategy" initialItems={adminStrategyItems} />
         ) : adminView === "activities" ? (
            <DraggableGrid key="activities" initialItems={adminActivitiesItems} />
         ) : adminView === "partners" ? (
            <DraggableGrid key="partners" initialItems={adminPartnersItems} />
         ) : adminView === "channels" ? (
            <DraggableGrid key="channels" initialItems={adminChannelsItems} />
         ) : adminView === "resources" ? (
            <DraggableGrid key="resources" initialItems={adminResourcesItems} />
         ) : (
            <DraggableGrid key="relations" initialItems={adminRelationsItems} />
         )}
      </div>

      {/* Finance Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Finance" 
           icon={Wallet} 
           colorClass="text-purple-500"
           activeTab={financeView.charAt(0).toUpperCase() + financeView.slice(1)}
           items={[
             { name: "Budget", href: "#", onClick: () => setFinanceView("budget") },
             { name: "Accounts", href: "#", onClick: () => setFinanceView("accounts") },
             { name: "Invoices", href: "#", onClick: () => setFinanceView("invoices") },
             { name: "Payee", href: "#", onClick: () => setFinanceView("payee") },
             { name: "Transactions", href: "#", onClick: () => setFinanceView("transactions") },
             { name: "Investors", href: "#", onClick: () => setFinanceView("investors") },
             { name: "Shareholders", href: "#", onClick: () => setFinanceView("shareholders") },
           ]} 
        />
        {financeView === "budget" ? (
           <DraggableGrid key="finance-budget" initialItems={financeBudgetItems} />
        ) : financeView === "accounts" ? (
           <DraggableGrid key="finance-accounts" initialItems={financeAccountsItems} />
        ) : financeView === "invoices" ? (
           <DraggableGrid key="finance-invoices" initialItems={financeInvoicesItems} />
        ) : financeView === "payee" ? (
           <DraggableGrid key="finance-payee" initialItems={financePayeeItems} />
        ) : financeView === "transactions" ? (
           <DraggableGrid key="finance-transactions" initialItems={financeTransactionsItems} />
        ) : financeView === "investors" ? (
           <DraggableGrid key="finance-investors" initialItems={financeInvestorsItems} />
        ) : (
           <DraggableGrid key="finance-shareholders" initialItems={financeShareholdersItems} />
        )}
      </div>

      {/* People Section (Full Width) */}
      <div className="mb-12">
        <SectionHeader 
           title="People" 
           icon={Users} 
           colorClass="text-pink-500"
           activeTab={peopleView.charAt(0).toUpperCase() + peopleView.slice(1)}
           items={[
             { name: "Employees", href: "#", onClick: () => setPeopleView("employees") },
             { name: "Teams", href: "#", onClick: () => setPeopleView("teams") },
             { name: "Attendance", href: "#", onClick: () => setPeopleView("attendance") },
             { name: "Payroll", href: "#", onClick: () => setPeopleView("payroll") },
             { name: "Recruitment", href: "#", onClick: () => setPeopleView("recruitment") },
             { name: "Performance", href: "#", onClick: () => setPeopleView("performance") },
           ]} 
        />
        {peopleView === "employees" ? (
           <DraggableGrid key="people-employees" initialItems={peopleEmployeesItems} />
        ) : peopleView === "teams" ? (
           <DraggableGrid key="people-teams" initialItems={peopleTeamsItems} />
        ) : peopleView === "attendance" ? (
           <DraggableGrid key="people-attendance" initialItems={peopleAttendanceItems} />
        ) : peopleView === "payroll" ? (
           <DraggableGrid key="people-payroll" initialItems={peoplePayrollItems} />
        ) : peopleView === "recruitment" ? (
           <DraggableGrid key="people-recruitment" initialItems={peopleRecruitmentItems} />
        ) : (
           <DraggableGrid key="people-performance" initialItems={peoplePerformanceItems} />
        )}
      </div>

      {/* Marketing Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Marketing" 
           icon={Megaphone} 
           colorClass="text-orange-500"
           activeTab={marketingView.charAt(0).toUpperCase() + marketingView.slice(1)}
           items={[
             { name: "Market", href: "#", onClick: () => setMarketingView("market") },
             { name: "Campaign", href: "#", onClick: () => setMarketingView("campaign") },
             { name: "Content", href: "#", onClick: () => setMarketingView("content") },
             { name: "Competitors", href: "#", onClick: () => setMarketingView("competitors") },
           ]}
        />
        {marketingView === "market" ? (
           <DraggableGrid key="marketing-market" initialItems={marketingMarketItems} />
         ) : marketingView === "campaign" ? (
           <DraggableGrid key="marketing-campaign" initialItems={marketingCampaignItems} />
         ) : marketingView === "competitors" ? (
           <DraggableGrid key="marketing-competitors" initialItems={marketingCompetitorsItems} />
         ) : (
           <DraggableGrid key="marketing-content" initialItems={marketingContentItems} />
        )}
      </div>
      
      {/* Sales Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Sales" 
           icon={Megaphone} 
           colorClass="text-orange-500"
           activeTab={salesView.charAt(0).toUpperCase() + salesView.slice(1)}
           items={[
             { name: "Clients", href: "#", onClick: () => setSalesView("clients") },
             { name: "Deals", href: "#", onClick: () => setSalesView("deals") },
             { name: "Leads", href: "#", onClick: () => setSalesView("leads") },
           ]}
        />
        {salesView === "clients" ? (
           <DraggableGrid key="sales-clients" initialItems={salesClientsItems} />
        ) : salesView === "deals" ? (
           <DraggableGrid key="sales-deals" initialItems={salesDealsItems} />
        ) : (
           <DraggableGrid key="sales-leads" initialItems={salesLeadsItems} />
        )}
      </div>

      {/* Software Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Software" 
           icon={Megaphone} 
           colorClass="text-orange-500"
           activeTab={softwareView.charAt(0).toUpperCase() + softwareView.slice(1)}
           items={[
             { name: "Inventory", href: "#", onClick: () => setSoftwareView("inventory") },
             { name: "Development", href: "#", onClick: () => setSoftwareView("development") },
             { name: "Licenses", href: "#", onClick: () => setSoftwareView("licenses") },
           ]}
        />
        {softwareView === "inventory" ? (
           <DraggableGrid key="software-inventory" initialItems={softwareInventoryItems} />
        ) : softwareView === "development" ? (
           <DraggableGrid key="software-development" initialItems={softwareDevItems} />
        ) : (
           <DraggableGrid key="software-licenses" initialItems={softwareLicensesItems} />
        )}
      </div>

      {/* Support Section */}
      <div className="mb-12">
        <SectionHeader 
           title="Support" 
           icon={LifeBuoy} 
           colorClass="text-orange-500"
           activeTab={supportView.charAt(0).toUpperCase() + supportView.slice(1)}
           items={[
             { name: "Tickets", href: "#", onClick: () => setSupportView("tickets") },
             { name: "Knowledge", href: "#", onClick: () => setSupportView("knowledge") },
             { name: "Contact", href: "#", onClick: () => setSupportView("contact") },
           ]}
        />
        {supportView === "tickets" ? (
           <DraggableGrid key="support-tickets" initialItems={supportTicketsItems} />
        ) : supportView === "knowledge" ? (
           <DraggableGrid key="support-knowledge" initialItems={supportKnowledgeItems} />
        ) : (
           <DraggableGrid key="support-contact" initialItems={supportContactItems} />
        )}
      </div>

    </div>
  );
}
