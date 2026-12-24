import { existsSync, readFileSync } from "fs";
import { expect, test } from "vitest";

// The build doesn't fail when a font file is missing, so this has to.
test("every font file the styles name is there", () => {
  const styles = readFileSync("src/styles/base.scss", "utf8");
  const files = [...styles.matchAll(/url\("(.+?)"\)/g)].map(([, url]) => url);

  expect(files).toHaveLength(2);
  files.forEach((file) => expect(existsSync(`public${file}`), file).toBe(true));
});
