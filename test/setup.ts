import "@testing-library/jest-dom/vitest";

// Unit tests never call the live Giantrex API: lib/writing.ts reads the
// committed snapshot unless a test passes its own fetch and source.
process.env.WRITING_SOURCE = "snapshot";
