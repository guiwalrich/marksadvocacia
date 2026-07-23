const fs = require("fs");
const path = require("path");

const fp = path.join(__dirname, "components/sections/hero.tsx");
let c = fs.readFileSync(fp, "utf8");

// Line 95: "                </div>" closes grid-cols-2
// Missing: "              </div>" closes the flex container div (line 84)
// Line 97: "              <div className=\"absolute bottom-0..."
// Add the missing close between 95 and 97

const search = '                </div>\n\n              <div className="absolute bottom-0 left-0 right-0 h-1/3';
const replace = '                </div>\n              </div>\n\n              <div className="absolute bottom-0 left-0 right-0 h-1/3';

if (c.includes(search)) {
  c = c.replace(search, replace);
  fs.writeFileSync(fp, c, "utf8");
  console.log("Fixed!");
} else {
  // Try with single newline
  const search2 = '                </div>\n              <div className="absolute bottom-0 left-0 right-0 h-1/3';
  if (c.includes(search2)) {
    c = c.replace(search2, '                </div>\n              </div>\n              <div className="absolute bottom-0 left-0 right-0 h-1/3');
    fs.writeFileSync(fp, c, "utf8");
    console.log("Fixed with single newline!");
  } else {
    console.log("Patterns not found. Raw bytes around area:");
    const idx = c.indexOf("absolute bottom-0");
    if (idx >= 0) {
      const start = Math.max(0, idx - 100);
      const end = Math.min(c.length, idx + 50);
      const raw = c.slice(start, end);
      console.log(JSON.stringify(raw));
    }
  }
}

// Verify
c = fs.readFileSync(fp, "utf8");
const opens = (c.match(/<div(?=\s|>)/g) || []).length;
const closes = (c.match(/<\/div>/g) || []).length;
const selfClosing = (c.match(/<div[^>]*\/>/g) || []).length;
const real = opens - selfClosing;
console.log(`\nOpens: ${opens}, Closes: ${closes}, Self-closing: ${selfClosing}`);
console.log(`Real: ${real} opens = ${closes} closes => ${real === closes ? "✓" : "✗"}`);
