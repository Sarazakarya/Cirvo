export interface CsvLine {
  member: string;
  team: string;
  scheduledStart: string;
  firstJoin: string;
  lateness: number;
  connectedMin: number;
  disconnects: number;
  status: string;
}

const HEADER =
  "member,team,scheduled_start,first_join,counted_lateness_min,connected_min,disconnects,status";


const cell = (value: string | number) => {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const buildAttendanceCsv = (lines: CsvLine[]) =>
  [
    HEADER,
    ...lines.map((line) =>
      [
        line.member,
        line.team,
        line.scheduledStart,
        line.firstJoin,
        line.lateness,
        line.connectedMin,
        line.disconnects,
        line.status,
      ]
        .map(cell)
        .join(","),
    ),
  ].join("\n");
