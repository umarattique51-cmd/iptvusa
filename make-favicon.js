import fs from 'fs';
import path from 'path';

const imagePath = path.join(process.cwd(), 'public', 'usalogo.avif');
const svgPath = path.join(process.cwd(), 'public', 'favicon.svg');

try {
  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');
  
  const svgContent = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <clipPath id="circleClip">
      <circle cx="100" cy="100" r="100" />
    </clipPath>
  </defs>
  <image 
    href="data:image/avif;base64,${base64Image}" 
    width="200" 
    height="200" 
    preserveAspectRatio="xMidYMid slice" 
    clip-path="url(#circleClip)" 
  />
</svg>`;

  fs.writeFileSync(svgPath, svgContent.trim());
  console.log('Successfully created circular favicon.svg!');
} catch (error) {
  console.error('Error:', error.message);
}
