export type Contribution = {
  repo: string;
  number: number;
  change: string;
  highlight?: string;
};

export const ossConfig = {
  author: "seths10",
  excludedOwners: ["seths10", "MySapienta", "sailboat-labs"],
  excludedRepos: ["arkhurst/ticket-app", "knocksto/git-training", "google/it-cert-automation-practice"],
  highlights: [
    "https://github.com/WordPress/gutenberg/pull/88562",
    "https://github.com/pylint-dev/pylint/pull/11940",
    "https://github.com/erkamyaman/rust-anything/pull/2282",
    "https://github.com/ShisatoYano/AutonomousVehicleControlBeginnersGuide/pull/453",
    "https://github.com/codse/animata/pull/193",
  ],
  snapshotDate: "2026-12-14",
};

// Notes for known PRs, and the fallback list when GitHub is unavailable.

export const merged: Contribution[] = [
  { repo: "WordPress/gutenberg", number: 88562, highlight: "WordPress · Gutenberg", change: "Kept the poster image when switching between Video and Cover blocks. Added two tests." },
  { repo: "pylint-dev/pylint", number: 11940, highlight: "Pylint", change: "Stopped a false warning when a private import is used only as a type hint for a positional-only parameter." },
  { repo: "erkamyaman/rust-anything", number: 2282, highlight: "rust-anything", change: "Documented how to switch a C unit to Rust by hand, including the build command and library name." },
  { repo: "ShisatoYano/AutonomousVehicleControlBeginnersGuide", number: 453, highlight: "Autonomous driving simulation", change: "Fixed a simulated LiDAR reporting the same obstacle at both 0° and 360°. Added a regression test." },
  { repo: "codse/animata", number: 193, highlight: "Animata", change: "Added a way to hide the cursor when typing ends and notify the app that the animation is complete." },
  { repo: "pnp/powerapps-samples", number: 164, change: "Added a sample Power Apps login flow with documentation and screenshots." },
  { repo: "OtacilioN/awesome-hacktoberfest", number: 520, change: "Listed Quotes Generator as a project for new contributors." },
  { repo: "Ebazhanov/linkedin-skill-assessments-quizzes", number: 4534, change: "Added a MATLAB question and answer." },
  { repo: "Ebazhanov/linkedin-skill-assessments-quizzes", number: 4508, change: "Added an HTML question and answer." },
  { repo: "coding-rev/zoom-api-create-meeting-python", number: 1, change: "Clarified the README setup instructions." },
  { repo: "flutter/website", number: 7476, change: "Corrected a typo in the contributor guide." },
  { repo: "EddieHubCommunity/BioDrop", number: 1658, change: "Added my BioDrop profile." },
  { repo: "firstcontributions/first-contributions", number: 50873, change: "Added my name to the contributors list." },
  { repo: "zero-to-mastery/CSS-Art", number: 292, change: "Contributed an original piece of CSS art." },
];

export const inReview: Contribution[] = [
  { repo: "yarnpkg/berry", number: 7381, change: "Add file sync support and tests for Yarn’s virtual file system." },
  { repo: "twbs/bootstrap", number: 43640, change: "Make opacity utilities work with theme colours for text, borders and backgrounds." },
  { repo: "better-auth/better-auth", number: 13379, change: "Clarify the documentation for custom JWT key adapters." },
  { repo: "python-poetry/tomlkit", number: 738, change: "Preserve whitespace after dates in TOML arrays and inline tables." },
  { repo: "abhisheknaiidu/awesome-github-profile-readme", number: 876, change: "Add a minimalist GitHub profile README." },
  { repo: "vinitshahdeo/inspirational-quotes", number: 2277, change: "Add a quote to the collection." },
];
