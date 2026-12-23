// All site content lives here.
const gh = 'https://github.com/kaioken-glitch';

export const me = {
  name: 'Cyprian Kiprop', role: 'Product designer and developer', place: 'Nairobi, Kenya',
  intro: 'I design and build digital products that people actually enjoy using. Based in Nairobi, working with teams worldwide.',
  email: 'lightningcyranus@gmail.com',
  linkedin: 'https://www.linkedin.com/in/cyprian-kiprop-147b62227/',
  github: gh,
};

export const projects = [
  { id: 'halo', name: 'Halo', line: 'Your music, in orbit.', repo: `${gh}/Halo`,
    cta: ['Download for Windows', `${gh}/Halo/releases/latest`],
    points: ['Borderless Rust desktop shell built with Iced', 'Dedicated audio engine and local Axum service', 'GPU-backed glass surfaces and spring animation'],
    tags: ['Rust', 'Iced', 'Axum', 'wgpu'] },
  { id: 'mail', name: 'Mailroom', line: 'App mail, out of your personal inbox.', repo: `${gh}/Mailroom`, cta: null,
    points: ['A unique alias for each app', 'Two-way threading for updates and support', '2FA codes and resets forwarded to you'],
    tags: ['TypeScript', 'Vite'] },
  { id: 'bars', name: 'Liquid Bars', line: 'A music player that doesn’t feel like software.', repo: `${gh}/LQDBars`, cta: null,
    points: ['Local files and YouTube streaming', 'Accent colour drawn from album art', 'Karaoke-style synced lyrics'],
    tags: ['React', 'Vite', 'Supabase', 'WebGL'] },
];
export const extra = { repo: `${gh}/RTPE` };

export const summary = 'Software engineer and virtual assistant with a background in Python automation, web development and data management. Trained at Moringa School, I build efficient digital tools, automate workflows and support remote teams.';
export const jobs = [
  { title: 'Software engineering trainee', at: 'Moringa School, Nairobi', when: '2023 to 2024',
    points: ['Full-stack training in Python, Flask, JavaScript, SQL, HTML and CSS', 'Built and deployed web apps with APIs and databases', 'Designed backends and REST APIs in agile teams'] },
  { title: 'Freelance virtual assistant and data manager', at: 'Remote', when: '2021 to present',
    points: ['Data, admin and technical support for small businesses and students', 'Automated repetitive work in Python, raising productivity by 40%', 'Built databases and dashboards to track client operations'] },
];
export const education = ['BSc Information Technology, Zetech University', 'Microsoft Office Specialist', 'Google Workspace Productivity Certificate', 'Responsive Web Design, freeCodeCamp'];
export const values = ['Clarity over cleverness', 'User empathy first', 'Ship, learn, iterate', 'Collaboration always'];
