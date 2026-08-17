#!/usr/bin/env node
/**
 * Adds the two "Future Probability" episodes to wp-content.json.
 *
 *   node scripts/add-future-probability.mjs <EP01_YOUTUBE_ID> <EP02_YOUTUBE_ID>
 *
 * Idempotent: re-running replaces the entries rather than duplicating them.
 * WordPress is retired, so wp-content.json is the source of truth — safe to edit.
 */
import { readFileSync, writeFileSync } from "node:fs";

const [ep01Id, ep02Id] = process.argv.slice(2);
if (!ep01Id || !ep02Id) {
  console.error("usage: node scripts/add-future-probability.mjs <EP01_ID> <EP02_ID>");
  process.exit(1);
}
const ID = /^[A-Za-z0-9_-]{6,}$/;
for (const [n, v] of [["EP01", ep01Id], ["EP02", ep02Id]]) {
  if (!ID.test(v)) {
    console.error(`${n} id "${v}" doesn't look like a YouTube video id`);
    process.exit(1);
  }
}

const FILE = "wp-content.json";
const data = JSON.parse(readFileSync(FILE, "utf8"));

const embed = (id) =>
  `<figure class="wp-block-embed is-type-video is-provider-youtube wp-block-embed-youtube wp-embed-aspect-16-9 wp-has-aspect-ratio"><div class="wp-block-embed__wrapper">\nhttps://youtu.be/${id}\n</div></figure>`;

const chapters = (rows) =>
  `<h3>Chapters</h3>\n<ul>\n${rows.map(([t, l]) => `\t<li><strong>${t}</strong> — ${l}</li>`).join("\n")}\n</ul>`;

const IMG01 = "/images/podcasts/future-probability-01-will-ai-take-your-job.png";
const IMG02 = "/images/podcasts/future-probability-02-when-does-agi-arrive.png";

const episodes = [
  {
    title: "Will AI Take Your Job by 2030? The Real Odds",
    slug: "will-ai-take-your-job-by-2030-the-real-odds",
    date: "2026-07-23 07:30:00",
    categories: ["Podcasts", "Future Probability"],
    tags: ["FUTURE PROBABILITY 01", "AI", "Future of Work", "Automation"],
    featured_image_id: 9011,
    image: IMG01,
    type: "post",
    excerpt:
      "No guest. Just the question everyone actually asks — will AI take my job? Four categories of work, four probabilities, one verdict.",
    content: [
      `<p>Seventy one percent of Americans believe AI could permanently put people out of work. But fear isn't a forecast. So in this episode I did what the headlines won't: put actual numbers on it.</p>`,
      embed(ep01Id),
      `<p>No guest this time. Just a decade of working in AI, every major forecast on the question, and the Probability Board — four categories of work, four probabilities, one verdict.</p>`,
      `<h3>What the board says</h3>
<ul>
\t<li><strong>Routine digital work</strong> — 75% significantly disrupted by 2030</li>
\t<li><strong>Professional driving</strong> — 40% major displacement by 2030</li>
\t<li><strong>Knowledge work</strong> — 85% transformed, not eliminated</li>
\t<li><strong>Physical &amp; care work</strong> — under 10% displacement by 2030</li>
</ul>`,
      `<h3>Three things making it changed my mind</h3>
<ul>
\t<li>The robot uprising already happened — at the supermarket. Nobody protested. We just picked the shorter queue.</li>
\t<li>The risk isn't a robot taking your chair. It's a person who uses AI taking your chair.</li>
\t<li>Sixty percent of today's workers are in occupations that didn't exist in 1940. The work moves. The question is whether you move with it.</li>
</ul>`,
      `<p><strong>The verdict:</strong> 15% your exact job is eliminated by 2030. 80% it changes beyond recognition. Low odds it disappears — overwhelming odds it transforms.</p>`,
      `<p><em>Probability estimates are our own aggregate judgement, not a published forecast. Sources in the video description.</em></p>`,
    ].join("\n\n"),
  },
  {
    title: "When Does AGI Actually Arrive? The Real Odds",
    slug: "when-does-agi-actually-arrive-the-real-odds",
    date: "2026-08-16 07:30:00",
    categories: ["Podcasts", "Future Probability"],
    tags: ["FUTURE PROBABILITY 02", "AGI", "AI Safety", "Max Tegmark", "Hannah Fry"],
    featured_image_id: 9012,
    image: IMG02,
    type: "post",
    excerpt:
      "One lab founder says two years. A Turing Award winner says never. Four horizons, four track records, and the number nobody in the labs can talk away.",
    content: [
      `<p>One lab founder says it arrives in two years. A Turing Award winner says never. Same technology, same week. So we stopped arguing about the word and put an actual number on the date.</p>`,
      embed(ep02Id),
      `<p>Featuring <strong>Max Tegmark</strong> — MIT physicist, founder of the Future of Life Institute, author of <em>Life 3.0</em> — recorded on this podcast in 2020, two years before ChatGPT. And <strong>Hannah Fry</strong>, who pushes back.</p>`,
      `<h3>What the board says</h3>
<ul>
\t<li><strong>AGI by 2027</strong> — 15%. The insiders' bet. Low, but no longer laughable.</li>
\t<li><strong>AGI by 2030</strong> — 40%. The crowd that bets money keeps moving it earlier.</li>
\t<li><strong>AGI by 2040</strong> — 70%. The last 10% is the hard 90%.</li>
\t<li><strong>Never this century</strong> — under 5%. Not a doorway. A tide.</li>
\t<li><strong>If it arrives: catastrophe</strong> — a few percent. Not zero.</li>
</ul>`,
      `<h3>Three things that changed my mind</h3>
<ul>
\t<li>It was never the word "general" that should scare you. It's "smarter." We don't run this planet because we're strong — we run it because we're the smartest thing on it. Build something smarter and we're not its enemy. We're its gorillas.</li>
\t<li>It doesn't need to hate us. You don't hate the ants when you pour the concrete for a new house. You don't check with them first.</li>
\t<li>Capability and impact run on two different clocks. Machines could pass the bar exam roughly two years before they changed how a single law firm staffed a single case. That gap is the only room we have to get this right — and it's closing, not closed.</li>
</ul>`,
      `<h3>Can we actually stop it?</h3>
<p>There is precedent. We cloned a sheep in 1996, realised human cloning was next, and decided collectively not to do it. Same with chemical weapons, the chemicals eating the ozone layer, and blinding laser weapons. None of those were stopped because they were impossible. They were stopped because enough people decided the risk wasn't worth the reward.</p>`,
      chapters([
        ["0:00", "The most dangerous thing we'll ever make"],
        ["1:36", "What AGI actually is"],
        ["2:38", "Max Tegmark, recorded in 2020"],
        ["3:23", "Why “smarter” is the scary word"],
        ["4:26", "The four horizons"],
        ["7:10", "Hannah Fry pushes back"],
        ["8:58", "The ones who want to pull the plug"],
        ["10:38", "Two clocks"],
        ["11:37", "Can we actually stop this?"],
        ["12:31", "The verdict"],
      ]),
      `<h3>Your homework</h3>
<p>Look up the Metaculus community forecast for AGI. Write down today's date. Set a reminder for a year from now. Which way that number moves will tell you more than a year of headlines.</p>`,
      `<p><em>Probability estimates are our own aggregate judgement, not a published forecast. Max Tegmark's survival estimate is his own, given on this podcast in 2020. Sources in the video description.</em></p>`,
    ].join("\n\n"),
  },
];

for (const ep of episodes) {
  const { image, ...post } = ep;
  data.attachments[String(post.featured_image_id)] = image;
  const i = data.posts.findIndex((p) => p.slug === post.slug);
  if (i >= 0) {
    data.posts[i] = post;
    console.log(`updated  ${post.slug}`);
  } else {
    data.posts.push(post);
    console.log(`added    ${post.slug}`);
  }
}

writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
console.log(`\nposts: ${data.posts.length}  attachments: ${Object.keys(data.attachments).length}`);
