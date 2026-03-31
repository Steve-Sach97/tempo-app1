import { Deal, Creator } from "./types";

export const DEALS: Deal[] = [
  { id:"D-001", creator:"Emma Chen",     handle:"@emmachen",  platform:"Instagram", campaign:"Summer Essentials",  amount:8500,  status:"IN_ESCROW",     milestone:2, totalMilestones:3, nextDue:"Apr 12", avatarColor:"#7C3AED", followers:"842K",  content:"3 posts + 6 stories" },
  { id:"D-002", creator:"Marcus Rivera", handle:"@marcusriv", platform:"YouTube",   campaign:"Product Deep Dive",  amount:12000, status:"FUNDED",         milestone:0, totalMilestones:2, nextDue:"Apr 20", avatarColor:"#2563EB", followers:"1.2M",  content:"1 video + pinned comment" },
  { id:"D-003", creator:"Zoe Park",      handle:"@zoepark",   platform:"TikTok",    campaign:"Brand Awareness",    amount:5500,  status:"UNDER_REVIEW",   milestone:3, totalMilestones:3, nextDue:"Apr 5",  avatarColor:"#059669", followers:"2.1M",  content:"4 videos" },
  { id:"D-004", creator:"James Wu",      handle:"@jameswu_",  platform:"Instagram", campaign:"Holiday Preview",    amount:9200,  status:"DRAFT",           milestone:0, totalMilestones:3, nextDue:"May 1",  avatarColor:"#D97706", followers:"380K",  content:"5 posts + reel" },
];

export const CREATORS: Creator[] = [
  { id:"C-001", name:"Emma Chen",     handle:"@emmachen",  platform:"Instagram", followers:"842K",  niche:"Lifestyle & Beauty", avatarColor:"#7C3AED", totalDeals:3, totalPaid:24500, lastDeal:"Mar 2025", status:"ACTIVE",       avgEngagement:"4.8%", rating:5,
    deals:[{campaign:"Summer Essentials",amount:8500,date:"Mar 2025",status:"IN_ESCROW"},{campaign:"Spring Refresh",amount:7200,date:"Jan 2025",status:"COMPLETED"},{campaign:"Holiday Glow",amount:8800,date:"Nov 2024",status:"COMPLETED"}] },
  { id:"C-002", name:"Marcus Rivera", handle:"@marcusriv", platform:"YouTube",   followers:"1.2M", niche:"Tech & Reviews",     avatarColor:"#2563EB", totalDeals:2, totalPaid:22000, lastDeal:"Mar 2025", status:"ACTIVE",       avgEngagement:"6.1%", rating:5,
    deals:[{campaign:"Product Deep Dive",amount:12000,date:"Mar 2025",status:"FUNDED"},{campaign:"Q4 Tech Showcase",amount:10000,date:"Oct 2024",status:"COMPLETED"}] },
  { id:"C-003", name:"Zoe Park",      handle:"@zoepark",   platform:"TikTok",    followers:"2.1M", niche:"Fashion & Trends",   avatarColor:"#059669", totalDeals:4, totalPaid:19800, lastDeal:"Apr 2025", status:"UNDER_REVIEW", avgEngagement:"8.3%", rating:4,
    deals:[{campaign:"Brand Awareness",amount:5500,date:"Apr 2025",status:"UNDER_REVIEW"},{campaign:"Winter Drop",amount:4800,date:"Dec 2024",status:"COMPLETED"},{campaign:"Fall Collection",amount:5100,date:"Sep 2024",status:"COMPLETED"},{campaign:"Summer Viral",amount:4400,date:"Jun 2024",status:"COMPLETED"}] },
  { id:"C-004", name:"James Wu",      handle:"@jameswu_",  platform:"Instagram", followers:"380K", niche:"Fitness & Health",   avatarColor:"#D97706", totalDeals:1, totalPaid:0,     lastDeal:"—",        status:"DRAFT",        avgEngagement:"5.2%", rating:null,
    deals:[{campaign:"Holiday Preview",amount:9200,date:"May 2025",status:"DRAFT"}] },
  { id:"C-005", name:"Priya Nair",    handle:"@priyanair", platform:"Instagram", followers:"620K", niche:"Food & Travel",      avatarColor:"#DB2777", totalDeals:2, totalPaid:14600, lastDeal:"Feb 2025", status:"COMPLETED",    avgEngagement:"3.9%", rating:4,
    deals:[{campaign:"Taste of Spring",amount:7800,date:"Feb 2025",status:"COMPLETED"},{campaign:"Holiday Feasts",amount:6800,date:"Dec 2024",status:"COMPLETED"}] },
  { id:"C-006", name:"Dev Sharma",    handle:"@devsharma", platform:"YouTube",   followers:"890K", niche:"Gaming & Tech",      avatarColor:"#0891B2", totalDeals:3, totalPaid:31200, lastDeal:"Jan 2025", status:"COMPLETED",    avgEngagement:"7.4%", rating:5,
    deals:[{campaign:"New Year Launch",amount:11200,date:"Jan 2025",status:"COMPLETED"},{campaign:"Black Friday",amount:10500,date:"Nov 2024",status:"COMPLETED"},{campaign:"Back to School",amount:9500,date:"Aug 2024",status:"COMPLETED"}] },
];

export const CHART_DATA = [
  { m:"Oct", e:12,   r:9.8  },
  { m:"Nov", e:18.5, r:14.2 },
  { m:"Dec", e:22,   r:19.5 },
  { m:"Jan", e:15,   r:12.8 },
  { m:"Feb", e:28.5, r:21   },
  { m:"Mar", e:35.2, r:28   },
];

export const ACTIVITY = [
  { icon:"✓", color:"#22C55E", label:"Zoe Park — Milestone 3 submitted for review",  time:"2h ago" },
  { icon:"→", color:"#60A5FA", label:"Marcus Rivera — Deal funded, escrow locked",    time:"5h ago" },
  { icon:"↓", color:"#F5C000", label:"Emma Chen — Milestone 2 approved & released",  time:"1d ago" },
  { icon:"◎", color:"#FB923C", label:"James Wu — Contract sent, awaiting signature", time:"2d ago" },
];
