import "server-only";

// Local evidence uses a dummy marker. Never return its value.
export function readTerm() {
  const term = process.env.CATALOGUE_TERM;
  if (term && term === process.env.LAB_MARKER) {
    throw new Error("Private marker cannot be a public term");
  }
  return term || "Term pending";
}
