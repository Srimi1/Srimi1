import { summarize } from "../docs/profile-data.mjs";

const formatDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC", day: "2-digit", month: "short", year: "numeric",
});

export function activityTicket(weeks, repos) {
  // Count backwards from the most recent calendar day. GitHub's edge weeks
  // can be incomplete, so group by seven days instead of calendar columns.
  const days = weeks.flatMap(week => week.contributionDays).slice(-364);
  if (days.length !== 364) throw new Error("Expected 52 weeks of calendar data");
  const groups = Array.from({ length: 52 }, (_, i) => ({
    contributionDays: days.slice(i * 7, i * 7 + 7),
  }));
  const { total, active } = summarize(groups);
  const counts = groups.map(week => summarize([week]).total);
  const max = Math.max(1, ...counts);
  const bars = counts.map((value, index) => {
    const h = 5 + Math.round(66 * value / max);
    const color = value === 0 ? "#c8c5ac" : value === max ? "#fa4927" : "#102d30";
    return `<rect x="${48 + 16 * index}" y="${243 - h}" width="11" height="${h}" fill="${color}"><title>Week ${index + 1}: ${value}</title></rect>`;
  });
  const originals = repos.filter(repo => !repo.fork && !repo.private).length;
  const label = day => formatDate.format(new Date(day.date)).toUpperCase();
  const from = label(days[0]);
  const to = label(days.at(-1));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="278" viewBox="0 0 1200 278" role="img" aria-labelledby="title desc">
<title id="title">GitHub activity from ${from} to ${to}</title>
<desc id="desc">${total} contributions on ${active} days. ${originals} public repositories excluding forks. Each bar is one week, oldest first.</desc>
<style>
  text{font: bold 23px Menlo,Consolas,monospace;letter-spacing:1px;fill:#102d30}
  .big{font:900 65px Helvetica,Arial,sans-serif;letter-spacing:-2px}
</style>
<defs>
  <clipPath id="ticket"><path d="M20 0H893a24 24 0 0 0 48 0H1180q20 0 20 20v238q0 20-20 20H941a24 24 0 0 0-48 0H20q-20 0-20-20V20Q0 0 20 0Z"/></clipPath>
</defs>
<g clip-path="url(#ticket)">
  <rect width="1200" height="278" fill="#fff2d6"/>
  <rect x="917" width="283" height="278" fill="#fa4927"/>
  <path d="M917 25V253" stroke="#102d30" stroke-width="4" stroke-dasharray="10 8"/>
  <text x="48" y="49">GITHUB / 52 WEEKS</text>
  <text x="872" y="49" text-anchor="end">${from} → ${to}</text>
  <path d="M48 68H875" stroke="#102d30" stroke-width="2"/>
  <text class="big" x="46" y="132">${total}</text>
  <text class="big" x="359" y="132">${active}</text>
  <text class="big" x="616" y="132">${originals}</text>
  <text x="48" y="165">CONTRIBUTIONS</text>
  <text x="360" y="165">ACTIVE DAYS</text>
  <text x="619" y="165">ORIGINAL REPOS</text>
  ${bars.join("\n  ")}
  <g transform="translate(1059 123)" fill="#102d30">
    <path d="M-36-69h72q22 0 22 22v70q0 20-18 20h-80q-18 0-18-20v-70q0-22 22-22Z"/>
    <path d="M-28 37-65 76h19l14-15h64l14 15h19L28 37h-12l12 16h-56l12-16Z"/>
    <path d="M-44-38H-5V0h-39zm49 0h39V0H5z" fill="#fff2d6"/>
    <path d="M-18-54h36" stroke="#fa4927" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-34" cy="22" r="8" fill="#fff2d6"/><circle cx="34" cy="22" r="8" fill="#fff2d6"/>
  </g>
  <text x="1059" y="242" text-anchor="middle" style="font-size:29px;letter-spacing:3px">@SRIMI1</text>
</g>
</svg>\n`;
}
