const fs = require('fs');
const path = require('path');

const walkSync = function (dir, filelist) {
    const files = fs.readdirSync(dir);
    filelist = filelist || [];
    files.forEach(function (file) {
        if (fs.statSync(path.join(dir, file)).isDirectory()) {
            filelist = walkSync(path.join(dir, file), filelist);
        }
        else {
            if (file.endsWith('.tsx')) {
                filelist.push(path.join(dir, file));
            }
        }
    });
    return filelist;
};

const files = [...walkSync('c:/Desktop/Cygnus/src/app', []), ...walkSync('c:/Desktop/Cygnus/src/components', [])];

let changedCount = 0;
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes('fill') && content.includes('<Image')) {
        // Regex to find `fill` without `sizes` inside an Image tag. This is a simple heuristic.
        // It replaces `fill` with `fill sizes="100vw"`
        // To be safe, we just blindly add sizes="100vw" if fill is present and sizes is not.
        if (!content.includes('sizes=')) {
            content = content.replace(/\sfill\s/g, ' fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" ');
            content = content.replace(/\n\s+fill\n/g, '\n                        fill\n                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"\n');
            fs.writeFileSync(file, content);
            console.log(`Updated ${file}`);
            changedCount++;
        }
    }
});
console.log(`Done updating ${changedCount} files.`);
