/*
  YOUR PROJECTS LIVE HERE. To add or edit a project, change this list. No other file needs to change.

  Each project has:
    title, status ("In progress" or "Complete"), summary, question, data, tools[], findings[], links[]
    viz: what to show. Pick ONE of these types:

    { type: "placeholder", note: "Dashboard coming soon" }

    { type: "tableau",
      src: "https://public.tableau.com/views/WORKBOOK_NAME/SHEET_NAME",   // from Tableau Public: Share > Embed code, copy the src value
      height: 700 }

    { type: "image", src: "assets/my-chart.png", alt: "What the chart shows" }

    { type: "chart", kind: "bar",            // "bar" or "line"
      title: "Chart title",
      labels: ["Bronx", "Brooklyn"],
      values: [12.5, 9.1],
      yLabel: "Avg days to close" }

    { type: "iframe", src: "https://...", height: 600 }   // e.g. Power BI, Looker Studio

  Leave findings empty ([]) until you have real results. Only write what the data shows.
*/

const PROJECTS = [
  {
    title: "311 Response Times by Borough",
    status: "In progress",
    summary:
      "How long does the city take to close different kinds of 311 complaints, and does the answer change depending on where you live?",
    question: "Which complaint types take longest to resolve, and how does that vary by borough and agency?",
    data: "NYC Open Data: 311 Service Requests (updated daily)",
    tools: ["SQL (DuckDB)", "Excel", "Tableau Public"],
    findings: [],
    links: [],
    viz: { type: "placeholder", note: "Dashboard coming soon" }
  },
  {
    title: "MTA Bus Speeds Before and After Congestion Pricing",
    status: "In progress",
    summary:
      "Which bus routes and corridors got faster or slower after congestion pricing began in January 2025, and where are the chronic slow spots?",
    question: "How did average bus speeds change by route and corridor, and which segments are consistently slowest?",
    data: "MTA Open Data: Bus Route Segment Speeds (updated monthly)",
    tools: ["SQL (DuckDB)", "Tableau Public"],
    findings: [],
    links: [],
    viz: { type: "placeholder", note: "Dashboard coming soon" }
  },
  {
    title: "City Payroll and Overtime by Agency",
    status: "In progress",
    summary:
      "Which city agencies rely most on overtime, and how has that changed over time?",
    question: "Where is overtime spending concentrated, and what does the trend suggest for budget planning?",
    data: "NYC Open Data: Citywide Payroll Data",
    tools: ["SQL (DuckDB)", "Excel", "Tableau Public"],
    findings: [],
    links: [],
    viz: { type: "placeholder", note: "Dashboard coming soon" }
  }
];
