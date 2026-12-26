export type Status = 'Live' | 'Built' | 'Designed';

export type Tag =
  | 'Email-triggered'
  | 'Chat bots'
  | 'Dashboards'
  | 'Pipelines'
  | 'Monitoring'
  | 'Gemini-powered';

export type SectionName = 'Applied AI automations' | 'Data and operations platforms' | 'Builder tools';

export type IconName =
  | 'mail' | 'tag' | 'brain' | 'eye' | 'check' | 'file' | 'list' | 'db' | 'chat' | 'globe'
  | 'key' | 'chart' | 'play' | 'search' | 'image' | 'upload' | 'download' | 'cloud' | 'phone'
  | 'user' | 'clock' | 'nfc' | 'table' | 'code' | 'link';

export interface JourneyStep {
  icon: IconName;
  label: string;
  detail: string;
}

export interface ArchNode {
  id: string;
  /** Trigger, Processing, AI layer, Storage, Output, Service ... */
  kind: string;
  title: string;
  note: string;
}

export interface ArchEdge {
  from: string;
  to: string;
}

export interface StackRow {
  component: string;
  role: string;
  why: string;
}

export interface Project {
  slug: string;
  title: string;
  section: SectionName;
  status: Status;
  /** One line, shown on the card and under the page title */
  outcome: string;
  problem: string;
  built: string;
  capabilities: string[];
  journey: JourneyStep[];
  architecture: { nodes: ArchNode[]; edges: ArchEdge[] };
  stack: StackRow[];
  businessImpact: string[];
  engineeringHighlights: string[];
  skills: string[];
  /** Drives the filter chips */
  tags: Tag[];
  /** Three or four short chips for the card */
  stackChips: string[];
}
