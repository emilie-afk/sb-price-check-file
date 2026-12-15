// GET /api/readonly/v1[/...] — read-only API for the management dashboard's server (contract: netlify/lib/readonly-api.mjs).
// This is a browser-only tool: the uploaded files are read and compared inside the visitor's browser, and nothing
// is sent to or stored by the site. The API therefore offers status metadata only; there are no saved checks.
// This function is the site's only server code; it reads nothing but its own environment.
import { createReadonlyApi } from '../lib/readonly-api.mjs';

export const app = {
  id: 'sb-price-check-file', name: 'Price Checker', url: 'https://sb-price-checker.netlify.app/',
  savedRecords: 'unavailable',
  notes: ['Comparisons run in the browser on uploaded files; no file, result or history is stored.'],
};

export const readonlyHandler = createReadonlyApi({
  app,
  otherSecrets: [],
  datasets: {
    status: {
      description: 'What this tool does and what it keeps. No saved checks exist.',
      query: {},
      pollMinutes: 1440,
      list: async ({ env }) => ({
        data: {
          saved_records: 'unavailable',
          saved_records_reason: 'Before/after price files are compared in the browser only; nothing is uploaded or stored.',
          produces: 'a price comparison of uploaded before/after files, downloadable as a spreadsheet',
          inputs: 'CSV files chosen in the browser',
          history_available: false,
          deployment: {
            commit_ref: /^[0-9a-f]{7,40}$/.test(env.COMMIT_REF || '') ? env.COMMIT_REF.slice(0, 12) : null,
            context: ['production', 'deploy-preview', 'branch-deploy', 'dev'].includes(env.CONTEXT) ? env.CONTEXT : null,
          },
        },
        status_reasons: ['no_saved_records'],
      }),
    },
  },
});

export default async (req) => readonlyHandler(req, process.env);
export const config = { path: ['/api/readonly/v1', '/api/readonly/v1/*'] };
