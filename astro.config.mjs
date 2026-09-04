// Static export: `npm run build` writes plain files to dist/, which nginx
// serves (deploy/). Every page is a folder with an index.html, so URLs end
// in a slash (/download/, /library/google-updater/).
import { defineConfig } from "astro/config";
import { SITE } from "./src/site.ts";

export default defineConfig({
  site: SITE,
  output: "static",
  trailingSlash: "always",
  // No dev toolbar: the site loads nothing that is not its own.
  devToolbar: { enabled: false },
  // The CSS goes into each page: no stylesheet request holds up the first paint.
  build: { format: "directory", inlineStylesheets: "always" },
  compressHTML: false,
});
