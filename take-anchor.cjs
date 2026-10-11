const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
try {
  // Capture section with anchor #certifications directly
  execSync(`"${chrome}" --headless=new --screenshot=D:\\portfolio\\section-certifications.png --window-size=1280,1200 --virtual-time-budget=3000 "http://localhost:3001/#certifications"`);
  console.log('Done capturing #certifications');
} catch (e) {
  console.error('Error:', e.message);
}
