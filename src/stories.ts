// Case studies. Check every line, and add your own "why" where you can.
export const stories = [
  { id: 'halo', name: 'Halo', title: 'A music player split into parts that can each do one job',
    parts: [
      ['The idea', 'Halo is a desktop music player for Windows, written in Rust. It has a borderless window, floating glass surfaces and a Now Playing backdrop that reacts to the music’s cover art. Behind the look, the aim of the structure is to keep the interface, the network work and the sound apart.'],
      ['How it fits together', 'The desktop shell is an Iced app. It talks to a local Axum service that handles discovery, search, streaming and account features, while a dedicated audio engine handles playback. The code is a Cargo workspace with separate crates for the interface, shared models, audio, networking, the server, design tokens and graphics.'],
      ['Making a service feel like one app', 'Running a local server should not be the listener’s problem. In release builds, Halo starts the bundled server itself when nothing is listening on its port, keeps the console window hidden and shuts the server down when you close the app.'],
      ['Making it feel quick', 'Search is debounced so that typing doesn’t fire a request on every key. Hovering over a track starts fetching it early, and that prefetching is gated so it can’t pile up too many jobs at once.'],
      ['Shipping it', 'Halo is released as a single Windows installer that bundles the app, the server and the tools they need. The first three releases, 0.1.0 to 0.1.2, went out in December 2026.'],
    ] },
  { id: 'mail', name: 'Mailroom', title: 'Keeping app mail out of your personal inbox',
    parts: [
      ['The problem', 'Every app you sign up for adds to the noise in your personal email. Some of those messages are updates you can read later. Others, such as a sign-in code, matter right now.'],
      ['The approach', 'Mailroom gives each app its own alias. Company updates and support tickets arrive in a chat-style feed, and you can reply, with the thread kept in both directions.'],
      ['The part that needs care', 'Separating mail is only useful if urgent messages still reach you. A pass-through filter forwards two-factor codes and password resets straight to your main inbox. The app is built with TypeScript and Vite.'],
    ] },
  { id: 'bars', name: 'Liquid Bars', title: 'A browser music player that doesn’t feel like software',
    parts: [
      ['The idea', 'Liquid Bars plays your local files, streams from YouTube and imports playlists, all in the browser.'],
      ['Details that make it feel alive', 'The accent colour is drawn from the album art, with a WebGL iridescent background behind it. Lyrics from LRCLIB follow the song line by line, and your operating system’s media controls work with it. Crossfade and gapless modes handle the space between tracks.'],
      ['The stack', 'React and Vite on the front, Node and Express behind, and Supabase for data.'],
    ] },
  { id: 'rtpe', name: 'RTPE', title: 'Extra: a transaction queue that survives its own failures',
    parts: [
      ['The problem', 'The same transaction can be requested twice in quick succession. Processing both is wrong, and dropping the second is risky if the first one fails.'],
      ['The design', 'The first request owns a time window while duplicates wait in a buffer. If the owner fails, the next duplicate is checked again and promoted. If it succeeds, the duplicates are discarded.'],
      ['Concurrency', 'Each change for a key happens inside ConcurrentHashMap.compute, so there is no global lock. The backend is Java 17 with no dependencies, and a React cockpit shows each window live.'],
    ] },
];
