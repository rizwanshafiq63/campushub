# CampusHub
AI-generated study reference for a university course catalogue. The course permits AI for conceptual understanding only. Do not submit this code or its evidence as your own.

Run npm ci, set CATALOGUE_TERM in .env.local to a public semester label and run npm run dev. Visit http://localhost:3000. Use npm run lint and npm run build before deployment. On Windows with native SWC unavailable, this version was tested with NEXT_TEST_WASM_DIR=./node_modules/@next/swc-wasm-nodejs in .env.local only. This is an unstable Next.js option.

The illustrative JSON catalogue supplies /courses, /courses/[code] and /api/courses. The public footer contains student identification.
