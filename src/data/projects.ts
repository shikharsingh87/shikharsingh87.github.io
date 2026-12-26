// All portfolio content lives here. To add a project, add one entry to this array.
// Keep every entry generic: no vendor names, internal URLs, IDs, emails or employee names.
import type { Project } from './types';

export const projects: Project[] = [
  {
    "slug": "brn",
    "title": "BRN Generation Service",
    "section": "Applied AI automations",
    "status": "Live",
    "outcome": "Turns a vendor email thread into an approved, filed purchase request PDF without anyone retyping a line.",
    "problem": "Raising a purchase request meant reading long email threads and PDFs, copying vendor and line-item details into a template, chasing an approver, and saving the result by hand. It was slow, error-prone, and hard to audit.",
    "built": "A serverless workflow that starts from a forwarded email and ends with a filed, approved PDF.",
    "capabilities": [
      "Reads whole threads and attached PDFs, with OCR for scanned files",
      "Extracts vendor and line items into structured data",
      "Generates an HTML draft preview before anything is final",
      "Runs a maker-checker approval loop",
      "Saves the final PDF to the requester's own Drive workspace"
    ],
    "journey": [
      {
        "icon": "mail",
        "label": "Send the thread",
        "detail": "A user sends or forwards the thread to a dedicated bot mailbox."
      },
      {
        "icon": "tag",
        "label": "Label and pick up",
        "detail": "A Gmail label catches it and a one-minute trigger picks it up."
      },
      {
        "icon": "brain",
        "label": "Gemini extracts",
        "detail": "Reads the thread and PDFs, with OCR for scans, into structured vendor and line-item data."
      },
      {
        "icon": "eye",
        "label": "Draft preview",
        "detail": "An HTML draft preview is generated."
      },
      {
        "icon": "check",
        "label": "Approver signs off",
        "detail": "A maker-checker loop sends it to an approver."
      },
      {
        "icon": "file",
        "label": "Final PDF filed",
        "detail": "On approval, the PDF is saved to the requester's own Drive workspace."
      },
      {
        "icon": "list",
        "label": "Everything logged",
        "detail": "Every step is logged to a user-level and an admin-level master sheet."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Gmail label + timer",
          "note": "A one-minute trigger picks up labelled threads from the bot mailbox."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Apps Script",
          "note": "Orchestrates ingestion, drafting, approval and filing."
        },
        {
          "id": "n2",
          "kind": "AI layer",
          "title": "Gemini 2.5 Flash",
          "note": "Extracts vendor and line items; OCR handles scanned PDFs."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Sheets + Drive",
          "note": "Per-user Drive storage; user and admin audit sheets."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Approved PDF",
          "note": "Filed in the requester's own workspace after approval."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Gmail labels + Apps Script",
        "role": "Ingestion and orchestration of the whole flow",
        "why": "Lives where the request already starts, and runs serverless with nothing to host"
      },
      {
        "component": "Vertex AI, Gemini 2.5 Flash",
        "role": "Extracts structured data from messy threads and documents",
        "why": "Fast and cheap enough to run on every email"
      },
      {
        "component": "OCR",
        "role": "Reads scanned PDFs so image-only files are not a dead end",
        "why": "Vendors send documents of every quality"
      },
      {
        "component": "Google Sheets",
        "role": "Data store and audit log, at user and admin level",
        "why": "Finance can read it directly, with no extra tooling"
      },
      {
        "component": "Google Drive",
        "role": "Stores each requester's final PDFs in their own workspace",
        "why": "Keeps each person's data separated"
      },
      {
        "component": "One service account identity",
        "role": "The identity the automation runs as",
        "why": "One place to control and review access"
      }
    ],
    "businessImpact": [
      "Time saved: removes manual retyping and cuts turnaround from 30–45 minutes to about 1 minute, across about 850 requests a month",
      "Errors avoided: details come from the source thread, not from copy and paste",
      "Control gained: finance gets a complete audit trail"
    ],
    "engineeringHighlights": [
      "Maker-checker approval loop keeps a human accountable for every document",
      "Per-user storage keeps each requester's data separated",
      "Dual-level logging separates what a user sees from what an admin sees",
      "Fully serverless, with no servers to maintain"
    ],
    "skills": [
      "LLM document extraction",
      "OCR",
      "Workflow orchestration",
      "Approval design",
      "Audit logging"
    ],
    "tags": [
      "Email-triggered",
      "Gemini-powered"
    ],
    "stackChips": [
      "Apps Script",
      "Gemini 2.5 Flash",
      "OCR",
      "Sheets"
    ]
  },
  {
    "slug": "invoice",
    "title": "AI Invoice Reader",
    "section": "Applied AI automations",
    "status": "Designed",
    "outcome": "Reads invoice PDFs from a shared inbox and turns them into clean, reviewable rows with GST fields captured.",
    "problem": "The admin team received invoices by email as PDFs of every quality, then keyed the fields into trackers by hand.",
    "built": "A shared-inbox pipeline that reads each invoice, writes the structured fields to a sheet, and gives the team a dashboard to review and correct them. Design is done and the build is in progress.",
    "capabilities": [
      "Two-engine extraction: Document AI for text PDFs, Gemini Vision for scans and Indian GST fields",
      "About ninety-five structured fields written per invoice",
      "A review and correct dashboard for the team",
      "An audit log tab for every action"
    ],
    "journey": [
      {
        "icon": "mail",
        "label": "Forward the email",
        "detail": "Admin forwards the invoice email to the bot inbox."
      },
      {
        "icon": "tag",
        "label": "Message ID stored",
        "detail": "Apps Script picks it up and keeps the Gmail message ID as the single source of truth."
      },
      {
        "icon": "file",
        "label": "Document AI parses",
        "detail": "Text-based PDFs are parsed by Document AI."
      },
      {
        "icon": "eye",
        "label": "Gemini Vision reads",
        "detail": "Scans and Indian GST-specific fields go to Gemini Vision."
      },
      {
        "icon": "table",
        "label": "Fields written",
        "detail": "About ninety-five structured fields are written to a sheet."
      },
      {
        "icon": "chart",
        "label": "Team reviews",
        "detail": "A dashboard lets the team review and correct."
      },
      {
        "icon": "list",
        "label": "Audit logged",
        "detail": "Every action lands in an audit log tab."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Shared inbox",
          "note": "Admin forwards the invoice email to the bot inbox."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Apps Script",
          "note": "Stores the Gmail message ID as the source of truth."
        },
        {
          "id": "n2",
          "kind": "AI layer",
          "title": "Document AI + Gemini Vision",
          "note": "Clean PDFs and scans go to the engine that suits them."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Google Sheets",
          "note": "About ninety-five fields per invoice, plus an audit log tab."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Review dashboard",
          "note": "AppSheet in phase one, Cloud Run with React in phase two."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Apps Script",
        "role": "Picks up emails and orchestrates the flow",
        "why": "Starts no-code where the team already works"
      },
      {
        "component": "Document AI",
        "role": "Parses text-based PDFs",
        "why": "The right tool for clean documents"
      },
      {
        "component": "Gemini Vision",
        "role": "Handles scans and Indian GST-specific fields",
        "why": "The right tool for scanned and irregular documents"
      },
      {
        "component": "Google Sheets",
        "role": "Holds the structured rows and the audit log",
        "why": "Easy for the team to inspect and correct"
      },
      {
        "component": "AppSheet",
        "role": "Phase one review dashboard",
        "why": "Quick to stand up without code"
      },
      {
        "component": "Cloud Run with React",
        "role": "Phase two admin portal",
        "why": "Brought in only when the no-code phase is outgrown"
      }
    ],
    "businessImpact": [
      "Invoice data entry becomes review instead of typing",
      "Every number traces back to its source email"
    ],
    "engineeringHighlights": [
      "Two-engine extraction picks the right tool for clean versus scanned documents",
      "The Gmail message ID gives full traceability without copying files around",
      "The phased plan starts no-code and graduates to Cloud Run only when needed"
    ],
    "skills": [
      "Document AI",
      "Multimodal prompting",
      "Schema design",
      "Phased delivery"
    ],
    "tags": [
      "Email-triggered",
      "Gemini-powered"
    ],
    "stackChips": [
      "Document AI",
      "Gemini Vision",
      "Apps Script",
      "Sheets"
    ]
  },
  {
    "slug": "sheetbot",
    "title": "Spreadsheet AI Bot",
    "section": "Applied AI automations",
    "status": "Live",
    "outcome": "Type a plain-English instruction in Google Chat and get calculated columns added to your sheet, safely.",
    "problem": "Teams needed quick calculations and cleanups on sheets but did not want to write formulas, and nobody trusts a tool that overwrites their data.",
    "built": "A Google Chat bot that turns a plain-English instruction into an execution plan, then runs that plan against the sheet without touching the original data.",
    "capabilities": [
      "A slash command takes a sheet link and an instruction",
      "Gemini produces an execution plan, not raw edits",
      "Results are written to new columns or tabs only",
      "A reply card summarises what the bot did"
    ],
    "journey": [
      {
        "icon": "chat",
        "label": "Slash command",
        "detail": "The user types the command in Google Chat with a sheet link and an instruction."
      },
      {
        "icon": "table",
        "label": "Bot reads the sheet",
        "detail": "The bot reads the sheet."
      },
      {
        "icon": "brain",
        "label": "Gemini plans",
        "detail": "Gemini produces an execution plan, not raw edits."
      },
      {
        "icon": "code",
        "label": "Processor runs it",
        "detail": "The plan runs through a processor."
      },
      {
        "icon": "db",
        "label": "New columns only",
        "detail": "Results are written to new columns or tabs only."
      },
      {
        "icon": "check",
        "label": "Summary card",
        "detail": "The bot replies with a card summarising what it did."
      },
      {
        "icon": "list",
        "label": "Audit logged",
        "detail": "The action is audit-logged."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Google Chat command",
          "note": "Slash command with a sheet link and an instruction."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Chat app + processor",
          "note": "Reads the sheet and executes the plan deterministically."
        },
        {
          "id": "n2",
          "kind": "AI layer",
          "title": "Gemini 2.5 Flash",
          "note": "Writes an execution plan through Vertex AI."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Sheets + audit log",
          "note": "Results go to new columns or tabs; every action is logged."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Card V2 reply",
          "note": "A card summarises what was done."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Google Chat app",
        "role": "The front door: slash command and replies",
        "why": "People already work in Chat"
      },
      {
        "component": "Vertex AI, Gemini 2.5 Flash",
        "role": "Turns an instruction into an execution plan",
        "why": "Fast enough to feel conversational"
      },
      {
        "component": "Google Sheets API",
        "role": "Reads the sheet and writes new columns or tabs",
        "why": "Direct access, with writes limited to new areas"
      },
      {
        "component": "Card V2 interface",
        "role": "Shows a summary of what the bot did",
        "why": "A clear, scannable confirmation"
      },
      {
        "component": "Audit log sheet",
        "role": "Records every action",
        "why": "Every change can be traced"
      }
    ],
    "businessImpact": [
      "Spreadsheet work in plain language",
      "Zero risk to original data"
    ],
    "engineeringHighlights": [
      "The model plans and deterministic code executes, which makes behaviour predictable",
      "Non-destructive writes mean mistakes are always reversible",
      "Every action is audit-logged"
    ],
    "skills": [
      "LLM planning",
      "Tool-use design",
      "Safe automation",
      "Conversational UI"
    ],
    "tags": [
      "Chat bots",
      "Gemini-powered"
    ],
    "stackChips": [
      "Google Chat",
      "Gemini 2.5 Flash",
      "Sheets API"
    ]
  },
  {
    "slug": "bizcard",
    "title": "Digital Business Card System",
    "section": "Applied AI automations",
    "status": "Live",
    "outcome": "An email request becomes a live personal card page, reachable by tapping an NFC sticker.",
    "problem": "Giving everyone in an organisation a consistent, branded digital card would normally mean design work for each person.",
    "built": "An email-driven provisioning flow that creates a profile, syncs it to a fast read layer and serves it as a card page on its own subdomain.",
    "capabilities": [
      "A labelled email starts the request",
      "A profile row and a photo folder are provisioned automatically",
      "A secured webhook syncs the profile to Firestore",
      "The card is served by username and opens on an NFC tap"
    ],
    "journey": [
      {
        "icon": "mail",
        "label": "Labelled email",
        "detail": "A labelled email starts the request."
      },
      {
        "icon": "table",
        "label": "Profile provisioned",
        "detail": "A profile row is created in a master sheet."
      },
      {
        "icon": "file",
        "label": "Photo folder",
        "detail": "A Drive folder is created for the person's photo."
      },
      {
        "icon": "key",
        "label": "Secured webhook",
        "detail": "A Cloud Run webhook is called with a bearer token."
      },
      {
        "icon": "db",
        "label": "Synced to Firestore",
        "detail": "The profile syncs to Firestore."
      },
      {
        "icon": "globe",
        "label": "Card goes live",
        "detail": "The card is served on a dedicated subdomain by username."
      },
      {
        "icon": "nfc",
        "label": "Tap to open",
        "detail": "An NFC sticker opens that page on tap."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Labelled Gmail",
          "note": "An email request starts provisioning."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Apps Script",
          "note": "Creates the profile row and the photo folder."
        },
        {
          "id": "n2",
          "kind": "Service",
          "title": "Cloud Run webhook",
          "note": "Secured with bearer-token auth."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Firestore",
          "note": "A fast read layer for card profiles."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Card page + NFC",
          "note": "Served by username on a dedicated subdomain."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Gmail + Apps Script",
        "role": "Take the request and provision the profile",
        "why": "Workspace tools the team already uses"
      },
      {
        "component": "Google Sheets",
        "role": "Master list of profiles",
        "why": "Simple to manage and review"
      },
      {
        "component": "Google Drive",
        "role": "Holds each person's photo",
        "why": "Native to the Workspace front end"
      },
      {
        "component": "Cloud Run",
        "role": "Hosts the secured webhook and serves cards",
        "why": "Keeps the Workspace front end separate from the service"
      },
      {
        "component": "Firestore",
        "role": "Stores profiles for fast reads",
        "why": "A fast read layer for card pages"
      },
      {
        "component": "Bearer-token auth",
        "role": "Protects the webhook",
        "why": "Only the provisioning flow can write profiles"
      }
    ],
    "businessImpact": [
      "Consistent branded cards for the whole organisation",
      "No design work per person"
    ],
    "engineeringHighlights": [
      "Clean separation between the Workspace front end and the Cloud Run service",
      "A secured webhook protects profile writes",
      "Firestore acts as a fast read layer"
    ],
    "skills": [
      "Serverless APIs",
      "Webhook security",
      "Identity and provisioning",
      "Hardware tie-in"
    ],
    "tags": [
      "Email-triggered",
      "Pipelines"
    ],
    "stackChips": [
      "Apps Script",
      "Cloud Run",
      "Firestore",
      "Gmail"
    ]
  },
  {
    "slug": "paycc",
    "title": "Payment Command Center",
    "section": "Data and operations platforms",
    "status": "Live",
    "outcome": "One dashboard that shows where every purchase request, order, bill and payment stands, and who is holding it up.",
    "problem": "Procurement data lived in four separate exports from an internal procurement platform. Nobody could see a full chain from request to payment, or which approver was the bottleneck.",
    "built": "A web dashboard on top of one stitched table that links every request, order, bill and payment into a single chain.",
    "capabilities": [
      "Four platform exports loaded into a secure bot-owned workbook",
      "A bookmarklet captures approval timelines",
      "One table of about seventy-four columns, one row per chain",
      "Funnel, approval times, entity pipeline, slowest stages and person workload"
    ],
    "journey": [
      {
        "icon": "upload",
        "label": "Exports loaded",
        "detail": "Four platform exports are loaded into a secure bot-owned workbook."
      },
      {
        "icon": "code",
        "label": "Bookmarklet capture",
        "detail": "A bookmarklet run by colleagues captures approval timelines and posts them in batches."
      },
      {
        "icon": "table",
        "label": "Stitched table",
        "detail": "A stitching step builds one table of about seventy-four columns, one row per chain."
      },
      {
        "icon": "user",
        "label": "Approver slots",
        "detail": "Approver slots follow the company approval matrix."
      },
      {
        "icon": "clock",
        "label": "Indian time",
        "detail": "Timestamps are normalised to Indian time."
      },
      {
        "icon": "chart",
        "label": "Dashboard",
        "detail": "The web dashboard shows funnel, approval times, entity pipeline, slowest stages and person workload."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Exports + bookmarklet",
          "note": "Four exports plus batches of approval timelines."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Stitching step",
          "note": "Builds one row per request-to-payment chain."
        },
        {
          "id": "n2",
          "kind": "Storage",
          "title": "Bot-owned Sheets",
          "note": "Raw data sits only on a bot account."
        },
        {
          "id": "n3",
          "kind": "Output",
          "title": "Apps Script web app",
          "note": "A plain HTML dashboard."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        }
      ]
    },
    "stack": [
      {
        "component": "Google Apps Script web app",
        "role": "Serves the dashboard and runs the stitching",
        "why": "No servers to run, and close to the data"
      },
      {
        "component": "Google Sheets",
        "role": "The data layer",
        "why": "One bot-owned workbook keeps raw data private"
      },
      {
        "component": "Bookmarklet scraper",
        "role": "Captures approval timelines in the browser",
        "why": "Gets data the exports do not carry"
      },
      {
        "component": "Plain HTML front end",
        "role": "Shows the lifecycle and workload views",
        "why": "Light and quick to load"
      }
    ],
    "businessImpact": [
      "Finance leaders see stuck approvals and slow stages in one place",
      "Every step has an audit trail"
    ],
    "engineeringHighlights": [
      "A one-big-table design makes a messy multi-source join queryable",
      "Raw data sits only on a bot account, for privacy",
      "Timezone handling is explicit",
      "Linking rules never guess from ID prefixes, after a real mislabelling lesson"
    ],
    "skills": [
      "Data modelling",
      "ETL",
      "Dashboards",
      "Data privacy",
      "Debugging at scale"
    ],
    "tags": [
      "Dashboards",
      "Pipelines"
    ],
    "stackChips": [
      "Apps Script",
      "Sheets",
      "Bookmarklet",
      "HTML"
    ]
  },
  {
    "slug": "domains",
    "title": "Domain Monitoring Platform",
    "section": "Data and operations platforms",
    "status": "Live",
    "outcome": "One view of DNS records, security posture and renewals across roughly sixteen hundred domains.",
    "problem": "Domain information was split across a registrar, a security monitoring vendor and a renewals partner, with no API or scheduled export from two of them, only manual CSVs.",
    "built": "A role-based Google Cloud web app that merges registrar and vendor data and flags security gaps and upcoming renewals.",
    "capabilities": [
      "Scheduled pulls from the registrar API",
      "Vendor CSVs ingested alongside",
      "Merged records checked for security gaps and renewals",
      "Each user sees only what their role allows"
    ],
    "journey": [
      {
        "icon": "clock",
        "label": "Scheduled pull",
        "detail": "Registrar API data is pulled on a schedule."
      },
      {
        "icon": "upload",
        "label": "Vendor CSVs",
        "detail": "Vendor CSVs are ingested."
      },
      {
        "icon": "db",
        "label": "Merge and check",
        "detail": "Records are merged and checked for security gaps and upcoming renewals."
      },
      {
        "icon": "key",
        "label": "Role-based app",
        "detail": "A web app shows each user only what their role allows."
      },
      {
        "icon": "mail",
        "label": "Vendors invited",
        "detail": "External vendors are invited by email with limited access."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Schedule + CSVs",
          "note": "Registrar API pull and vendor CSV uploads."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Merge and checks",
          "note": "Finds security gaps and upcoming renewals."
        },
        {
          "id": "n2",
          "kind": "Storage",
          "title": "Firestore or Sheets",
          "note": "One merged record per domain."
        },
        {
          "id": "n3",
          "kind": "Output",
          "title": "Role-based web app",
          "note": "Google sign-in with an admin and user role matrix."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        }
      ]
    },
    "stack": [
      {
        "component": "Google Cloud web app",
        "role": "The single place to view domains",
        "why": "Stays inside the company's own cloud"
      },
      {
        "component": "Firestore or Sheets",
        "role": "Stores the merged records",
        "why": "Right-sized for the data volume"
      },
      {
        "component": "Registrar API",
        "role": "Supplies DNS records on a schedule",
        "why": "The only source with an API"
      },
      {
        "component": "Google sign-in with role matrix",
        "role": "Controls who sees what",
        "why": "Keeps sensitive data controlled, and lets vendors in safely"
      }
    ],
    "businessImpact": [
      "Fewer lapsed domains",
      "Faster spotting of weak email security records"
    ],
    "engineeringHighlights": [
      "Unifies sources that have no clean integration",
      "Uses role-based access instead of a BI tool, so sensitive data stays controlled",
      "Supports external collaborators safely"
    ],
    "skills": [
      "API integration",
      "Access control",
      "Data consolidation",
      "Vendor-friendly design"
    ],
    "tags": [
      "Dashboards",
      "Monitoring"
    ],
    "stackChips": [
      "Google Cloud",
      "Firestore",
      "Registrar API",
      "Google sign-in"
    ]
  },
  {
    "slug": "complaints",
    "title": "Investor Complaint Automation",
    "section": "Data and operations platforms",
    "status": "Live",
    "outcome": "Replaces a manual spreadsheet-and-email routine for handling investor complaints with a tracked, deadline-aware workflow.",
    "problem": "Complaints were tracked in Excel, forwarded by email to a servicing partner, and monitored by hand for due dates, with real regulatory consequences for a miss.",
    "built": "A deadline-aware workflow with a team dashboard and scoped access for the servicing partner. This entry is kept deliberately high level.",
    "capabilities": [
      "Complaints are picked up automatically by an authenticated job",
      "A team dashboard shows each due date",
      "The servicing partner replies as an external user",
      "The full conversation trail is kept across rounds"
    ],
    "journey": [
      {
        "icon": "download",
        "label": "Picked up",
        "detail": "A complaint is picked up from the regulator portal by an authenticated browser job."
      },
      {
        "icon": "chart",
        "label": "On the dashboard",
        "detail": "It appears on a team dashboard with its due date."
      },
      {
        "icon": "user",
        "label": "Partner replies",
        "detail": "The servicing partner signs in as an external user, views attachments and uploads a reply."
      },
      {
        "icon": "upload",
        "label": "Reply pushed back",
        "detail": "The reply is pushed back to the portal."
      },
      {
        "icon": "list",
        "label": "Trail kept",
        "detail": "The full conversation trail is kept for multi-round replies."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Authenticated job",
          "note": "Cloud Run Jobs with Playwright."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Cloud Run",
          "note": "Workflow and access control."
        },
        {
          "id": "n2",
          "kind": "Storage",
          "title": "Firestore + Secret Manager",
          "note": "Credentials stay in the secrets manager."
        },
        {
          "id": "n3",
          "kind": "Output",
          "title": "Team dashboard",
          "note": "Google single sign-on for staff and the partner."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        }
      ]
    },
    "stack": [
      {
        "component": "Cloud Run",
        "role": "Runs the dashboard and workflow",
        "why": "Serverless and secure by default"
      },
      {
        "component": "Cloud Run Jobs with Playwright",
        "role": "Drives the authenticated browser job",
        "why": "The portal offers no other way in"
      },
      {
        "component": "Firestore",
        "role": "Tracks complaints and the conversation trail",
        "why": "Simple to model multi-round replies"
      },
      {
        "component": "Secret Manager",
        "role": "Holds credentials",
        "why": "Keeps logins out of code and shared files"
      },
      {
        "component": "Google single sign-on",
        "role": "Signs staff and partner in",
        "why": "Scoped access without shared logins"
      }
    ],
    "businessImpact": [
      "No missed deadlines",
      "No shared portal logins"
    ],
    "engineeringHighlights": [
      "Credentials sit in a secrets manager",
      "OTP handling is built around real constraints",
      "External users get scoped access without ever touching the regulator portal"
    ],
    "skills": [
      "Browser automation",
      "Secrets management",
      "Secure external access",
      "Compliance-aware design"
    ],
    "tags": [
      "Pipelines",
      "Dashboards"
    ],
    "stackChips": [
      "Cloud Run",
      "Playwright",
      "Firestore",
      "Secret Manager"
    ]
  },
  {
    "slug": "benpos",
    "title": "BENPOS File Ingestion Pipeline",
    "section": "Data and operations platforms",
    "status": "Live",
    "outcome": "Very large registry files arrive in Drive on their own, without anyone downloading and re-uploading them.",
    "problem": "Every day, someone had to download very large registry files and upload them to the right Drive folder by hand, with a risk of a missed or wrong file.",
    "built": "A three-tier pipeline where Apps Script spots the notification and Cloud Run streams the file straight into Drive.",
    "capabilities": [
      "Notification emails are spotted automatically",
      "The file link is extracted and sent to Cloud Run",
      "Large files stream from source to Drive without a local download",
      "Files land in the right folder"
    ],
    "journey": [
      {
        "icon": "mail",
        "label": "Email arrives",
        "detail": "A notification email with a file link arrives."
      },
      {
        "icon": "search",
        "label": "Link spotted",
        "detail": "Apps Script spots it and extracts the link."
      },
      {
        "icon": "cloud",
        "label": "Cloud Run called",
        "detail": "It calls a Cloud Run service."
      },
      {
        "icon": "download",
        "label": "File streamed",
        "detail": "The service streams the large file straight from the source into Drive."
      },
      {
        "icon": "file",
        "label": "Filed in Drive",
        "detail": "The team finds it in the right folder."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Notification email",
          "note": "Arrives with a file link."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Apps Script",
          "note": "Light triggering: spots the email and extracts the link."
        },
        {
          "id": "n2",
          "kind": "Service",
          "title": "Cloud Run",
          "note": "Heavy transfer: streams the file from the source."
        },
        {
          "id": "n3",
          "kind": "Output",
          "title": "Google Drive",
          "note": "The file lands in the right folder."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        }
      ]
    },
    "stack": [
      {
        "component": "Gmail",
        "role": "Receives the notification",
        "why": "The source already sends email"
      },
      {
        "component": "Google Apps Script",
        "role": "Spots the email and calls the service",
        "why": "Right-sized for light triggering"
      },
      {
        "component": "Cloud Run",
        "role": "Streams the large file into Drive",
        "why": "Handles the transfer Apps Script cannot"
      },
      {
        "component": "Google Drive",
        "role": "Where the team picks the file up",
        "why": "The team already works there"
      }
    ],
    "businessImpact": [
      "Removes a daily manual chore",
      "Removes the risk of a missed or wrong file"
    ],
    "engineeringHighlights": [
      "A three-tier design: Apps Script handles light triggering, Cloud Run handles the heavy transfer that Apps Script cannot",
      "The right tool for each job"
    ],
    "skills": [
      "Serverless design",
      "Large-file streaming",
      "Cross-service orchestration"
    ],
    "tags": [
      "Pipelines",
      "Email-triggered"
    ],
    "stackChips": [
      "Gmail",
      "Apps Script",
      "Cloud Run",
      "Drive"
    ]
  },
  {
    "slug": "siteint",
    "title": "Site Integrity and SEO Monitoring Bot",
    "section": "Builder tools",
    "status": "Designed",
    "outcome": "Catches silent breakages on a production financial website before customers do.",
    "problem": "A change to one category page once broke the post-login journey and went unnoticed until a manual check.",
    "built": "A two-tier monitoring bot that checks the site on a schedule, detects change, and asks Gemini for a likely cause when something fails.",
    "capabilities": [
      "An hourly light tier and a daily heavy tier",
      "Page fingerprints detect deployments, so the bot doubles as a change log",
      "A human-assisted OTP relay for login-stage tests",
      "Gemini returns a fixed-format report on failures"
    ],
    "journey": [
      {
        "icon": "clock",
        "label": "Hourly light tier",
        "detail": "Checks links, redirects, SEO basics, security headers and new pages."
      },
      {
        "icon": "globe",
        "label": "Daily heavy tier",
        "detail": "Crawls the site, takes device screenshots and runs accessibility sweeps."
      },
      {
        "icon": "eye",
        "label": "Page fingerprints",
        "detail": "A fingerprint of each page detects deployments, so the bot doubles as a change log."
      },
      {
        "icon": "key",
        "label": "Login tests",
        "detail": "Login-stage tests use a human-assisted one-time-password relay."
      },
      {
        "icon": "brain",
        "label": "Gemini explains",
        "detail": "When something fails, Gemini reasons about the likely cause and returns a fixed-format report."
      },
      {
        "icon": "chart",
        "label": "Dashboard",
        "detail": "A dashboard shows health and lets the team tune check frequency."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Hourly + daily tiers",
          "note": "Light checks hourly, deep crawl daily."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Crawler + fingerprints",
          "note": "Detects breakage and change."
        },
        {
          "id": "n2",
          "kind": "AI layer",
          "title": "Vertex AI Gemini",
          "note": "Likely cause, in a strict output format."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Firestore with TTL",
          "note": "Results expire automatically."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "React dashboard",
          "note": "On Firebase Hosting with Firebase Authentication."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "React on Firebase Hosting",
        "role": "The health dashboard",
        "why": "Simple hosting with built-in sign-in"
      },
      {
        "component": "Firebase Authentication",
        "role": "Controls dashboard access",
        "why": "Works with the rest of the stack"
      },
      {
        "component": "Firestore with TTL expiry",
        "role": "Stores check results",
        "why": "Old results expire on their own"
      },
      {
        "component": "Vertex AI Gemini",
        "role": "Reasons about likely causes of failures",
        "why": "Constrained to a strict output contract"
      },
      {
        "component": "GA4 and Search Console data",
        "role": "Adds traffic and search context",
        "why": "Shows where breakage would hurt most"
      }
    ],
    "businessImpact": [
      "Fewer revenue-losing outages",
      "Faster fixes"
    ],
    "engineeringHighlights": [
      "Tiered check frequency balances cost and coverage",
      "Fingerprinting detects change without relying on deploy signals",
      "The human-in-the-loop step respects real security limits",
      "The AI is constrained to a strict output contract"
    ],
    "skills": [
      "Synthetic monitoring",
      "Observability",
      "AI-assisted root-cause analysis",
      "Safe automation limits"
    ],
    "tags": [
      "Monitoring",
      "Gemini-powered"
    ],
    "stackChips": [
      "React",
      "Firebase",
      "Vertex AI Gemini",
      "GA4"
    ]
  },
  {
    "slug": "buildtest",
    "title": "Automated App Build Testing Platform",
    "section": "Builder tools",
    "status": "Designed",
    "outcome": "Paste a build link, pick what to test, and get a report, without needing access to every partner platform.",
    "problem": "Testing a pre-release build meant depending on access to every partner platform and on teammates' credentials.",
    "built": "A platform where a tester pastes a build link, chooses a scope and gets a report from automated runs on real devices.",
    "capabilities": [
      "A pasted pre-release build link is all a tester needs",
      "Choose a full sanity run or specific sections",
      "Partner hand-off journeys are exercised on real devices",
      "Analytics events are verified and a report is produced"
    ],
    "journey": [
      {
        "icon": "link",
        "label": "Paste the link",
        "detail": "A tester pastes a pre-release build link."
      },
      {
        "icon": "list",
        "label": "Choose the scope",
        "detail": "They choose a full sanity run or specific sections."
      },
      {
        "icon": "phone",
        "label": "Real devices",
        "detail": "The platform runs automated tests on real devices in a device lab."
      },
      {
        "icon": "play",
        "label": "Partner journeys",
        "detail": "Hand-off journeys such as gold, tax filing and credit card are exercised."
      },
      {
        "icon": "check",
        "label": "Events verified",
        "detail": "Analytics events are verified."
      },
      {
        "icon": "file",
        "label": "Report",
        "detail": "A report is produced."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Build link",
          "note": "Pasted by a tester, with a chosen scope."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Cloud Run",
          "note": "Orchestrates the test run."
        },
        {
          "id": "n2",
          "kind": "Devices",
          "title": "Firebase Test Lab",
          "note": "Automated tests on real devices."
        },
        {
          "id": "n3",
          "kind": "Checks",
          "title": "Analytics events",
          "note": "Verifies that events fire."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Test report",
          "note": "Results for the whole run."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Firebase App Distribution",
        "role": "Source of the pre-release build",
        "why": "Pulls what it needs from the build artifact itself"
      },
      {
        "component": "Firebase Test Lab",
        "role": "Runs tests on real devices",
        "why": "A device lab without owning devices"
      },
      {
        "component": "Cloud Run",
        "role": "Orchestrates runs and reports",
        "why": "Serverless and easy to extend"
      },
      {
        "component": "Analytics event checks",
        "role": "Confirms tracking fires correctly",
        "why": "Catches tracking regressions early"
      }
    ],
    "businessImpact": [
      "Faster, more consistent releases"
    ],
    "engineeringHighlights": [
      "Starts with Android plus human-in-the-loop and defers iOS on purpose",
      "Pulls what it needs from the build artifact itself, rather than depending on teammates' credentials"
    ],
    "skills": [
      "Mobile QA automation",
      "Test orchestration",
      "Scoping discipline"
    ],
    "tags": [
      "Pipelines",
      "Monitoring"
    ],
    "stackChips": [
      "Firebase Test Lab",
      "App Distribution",
      "Cloud Run"
    ]
  },
  {
    "slug": "logfinder",
    "title": "Log Finder Dashboard",
    "section": "Builder tools",
    "status": "Built",
    "outcome": "Teammates search production logs in plain English, without needing their own logging-tool accounts.",
    "problem": "Answers about production behaviour sat in a logging tool, and every teammate who needed them required their own licensed account.",
    "built": "A lean web app where teammates sign in with their company Google ID and search logs by question, with no log data stored in the app.",
    "capabilities": [
      "Sign-in with the company Google ID",
      "Choose UAT or production",
      "Search in natural language or with filter-style syntax",
      "Admins can see who searched what"
    ],
    "journey": [
      {
        "icon": "user",
        "label": "Sign in",
        "detail": "The user signs in with their company Google ID."
      },
      {
        "icon": "list",
        "label": "Pick environment",
        "detail": "Chooses UAT or production."
      },
      {
        "icon": "search",
        "label": "Ask a question",
        "detail": "Types a question in natural language or uses filter-style syntax."
      },
      {
        "icon": "code",
        "label": "API query",
        "detail": "The app queries the logging platform through its API."
      },
      {
        "icon": "file",
        "label": "Full record",
        "detail": "The complete record is shown."
      },
      {
        "icon": "eye",
        "label": "Admin view",
        "detail": "Admins can see who searched what."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Google sign-in",
          "note": "Access controlled by a Google Group."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Cloud Run app",
          "note": "Takes the question and builds the query."
        },
        {
          "id": "n2",
          "kind": "Service",
          "title": "Logging platform API",
          "note": "Queried live through its API and MCP."
        },
        {
          "id": "n3",
          "kind": "Output",
          "title": "Full log record",
          "note": "No log data is stored in the app."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        }
      ]
    },
    "stack": [
      {
        "component": "Cloud Run",
        "role": "Hosts the web app",
        "why": "Lean and serverless"
      },
      {
        "component": "Google sign-in with a Google Group",
        "role": "Controls who can search",
        "why": "Access follows group membership"
      },
      {
        "component": "Logging platform API and MCP",
        "role": "Runs the searches",
        "why": "Teammates need no accounts of their own"
      },
      {
        "component": "No data store",
        "role": "Nothing is kept in the app",
        "why": "Less to secure"
      }
    ],
    "businessImpact": [
      "Engineers and analysts get answers in seconds",
      "No licence sprawl"
    ],
    "engineeringHighlights": [
      "Lean by design, with zero data storage",
      "Group-based access control",
      "Two search modes serve both beginners and power users"
    ],
    "skills": [
      "Natural-language querying",
      "Access control",
      "API integration"
    ],
    "tags": [
      "Dashboards",
      "Gemini-powered"
    ],
    "stackChips": [
      "Cloud Run",
      "Google sign-in",
      "Logging API"
    ]
  },
  {
    "slug": "banner",
    "title": "Rich Push Banner Automation",
    "section": "Builder tools",
    "status": "Built",
    "outcome": "A marketing request form becomes a ready push-notification banner with almost no design effort.",
    "problem": "Every push-notification campaign needed a designer's time to produce a banner, which stretched campaigns out by days.",
    "built": "A pipeline that turns a marketer's form submission into a generated banner and hands it to a design tool for the final polish.",
    "capabilities": [
      "A Google Form is the only input a marketer fills",
      "Gemini image generation creates the banner",
      "Each job is tracked in Firestore",
      "A design-tool plugin pulls new items in for a final polish"
    ],
    "journey": [
      {
        "icon": "file",
        "label": "Form submitted",
        "detail": "A marketer submits a Google Form."
      },
      {
        "icon": "code",
        "label": "Apps Script",
        "detail": "Apps Script picks it up."
      },
      {
        "icon": "image",
        "label": "Banner generated",
        "detail": "Gemini image generation creates the banner."
      },
      {
        "icon": "db",
        "label": "Job tracked",
        "detail": "The job is tracked in Firestore."
      },
      {
        "icon": "user",
        "label": "Final polish",
        "detail": "A design-tool plugin watches for new items and pulls them in for a final polish."
      }
    ],
    "architecture": {
      "nodes": [
        {
          "id": "n0",
          "kind": "Trigger",
          "title": "Google Form",
          "note": "A marketing request."
        },
        {
          "id": "n1",
          "kind": "Processing",
          "title": "Apps Script",
          "note": "Picks up each submission."
        },
        {
          "id": "n2",
          "kind": "AI layer",
          "title": "Gemini image generation",
          "note": "Creates the banner."
        },
        {
          "id": "n3",
          "kind": "Storage",
          "title": "Firestore",
          "note": "The shared queue for every job."
        },
        {
          "id": "n4",
          "kind": "Output",
          "title": "Figma plugin",
          "note": "Pulls new banners in for polish."
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1"
        },
        {
          "from": "n1",
          "to": "n2"
        },
        {
          "from": "n2",
          "to": "n3"
        },
        {
          "from": "n3",
          "to": "n4"
        }
      ]
    },
    "stack": [
      {
        "component": "Google Forms",
        "role": "No-code intake for the request",
        "why": "Marketers already know it"
      },
      {
        "component": "Apps Script",
        "role": "Picks up submissions and drives the flow",
        "why": "Glue with nothing to host"
      },
      {
        "component": "Gemini image generation",
        "role": "Creates the banner",
        "why": "Replaces a manual design step"
      },
      {
        "component": "Firestore",
        "role": "Tracks each job and acts as the shared queue",
        "why": "Lets the design tool and the pipeline stay in sync"
      },
      {
        "component": "Figma plugin",
        "role": "Watches for new items and pulls them in",
        "why": "Keeps a designer in the loop for the final polish"
      }
    ],
    "businessImpact": [
      "Campaign banners in minutes instead of days"
    ],
    "engineeringHighlights": [
      "Ties no-code intake, generative AI and a design tool together",
      "A database acts as the shared queue"
    ],
    "skills": [
      "Generative image workflows",
      "Event-driven design",
      "Plugin integration"
    ],
    "tags": [
      "Pipelines",
      "Gemini-powered"
    ],
    "stackChips": [
      "Google Forms",
      "Apps Script",
      "Gemini",
      "Firestore"
    ]
  }
];
