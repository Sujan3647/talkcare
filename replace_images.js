const fs = require("fs");
const path = require("path");

const componentsDir = path.join(__dirname, "components");
const imagesDir = path.join(__dirname, "public", "images");

// Get all generated images
const generatedImages = fs.readdirSync(imagesDir)
  .filter(file => file.endsWith(".png"))
  .map(file => `/images/${file}`);

if (generatedImages.length === 0) {
  console.log("No generated images found.");
  process.exit(1);
}

function getRandomImage() {
  return generatedImages[Math.floor(Math.random() * generatedImages.length)];
}

function walkSync(dir, filelist = []) {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else if (dirFile.endsWith(".tsx")) {
      filelist.push(dirFile);
    }
  });
  return filelist;
}

const files = walkSync(componentsDir);

files.forEach(file => {
  let content = fs.readFileSync(file, "utf8");
  
  // Regex to find image URLs that are not SVGs
  const regex = /https:\/\/cdn\.prod\.website-files\.com\/[^"'\s]+\.(jpg|png|avif)/g;
  
  let match;
  let modified = false;
  let newContent = content;
  
  while ((match = regex.exec(content)) !== null) {
    const originalUrl = match[0];
    if (!originalUrl.includes("svg")) {
      newContent = newContent.replace(originalUrl, getRandomImage());
      modified = true;
    }
  }

  // Also replace poster URLs
  const posterRegex = /https:\/\/cdn\.prod\.website-files\.com[^\s"']+poster\.0000000\.jpg/g;
  while ((match = posterRegex.exec(content)) !== null) {
    newContent = newContent.replace(match[0], getRandomImage());
    modified = true;
  }
  
  if (modified) {
    fs.writeFileSync(file, newContent);
    console.log(`Updated images in ${path.basename(file)}`);
  }
});
console.log("Done.");
