# Meeting Automation Demo

Minimal Next.js demo showing an AI meeting automation dashboard inspired by a Fireflies.ai workflow. The app is intentionally mocked and presentation-focused: no authentication, no backend, and no live integrations.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Included demo pages

- Dashboard with high-level stats, recent meetings, and workflow health
- Meetings list with realistic sample business meetings
- Meeting detail pages with summary, key points, action items, transcript preview, and simulated actions
- Automation flow preview that visually explains the workflow

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Project structure

```text
app/
  automation/
  meetings/
  globals.css
  layout.tsx
  page.tsx
components/
  automation/
  dashboard/
  layout/
  meetings/
  ui/
lib/
  data.ts
```

## Notes

- All meeting content is mocked in [`/Users/shayanmanj/Documents/Projects/Upwork_Projects/meeting-notes/lib/data.ts`](/Users/shayanmanj/Documents/Projects/Upwork_Projects/meeting-notes/lib/data.ts)
- Button actions on the meeting detail page are client-side only and show simulated success states
- The design is intentionally lightweight so the demo is easy to run and easy to present
