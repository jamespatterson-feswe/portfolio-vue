export const PROJECTS_CONSTANTS = {
  header: {
    heading: 'Projects',
    message: '',
  },
  actuallyMi: {
    heading: 'Authentication & Backend Development',
    frontend: {
      title: 'Actually.Mi Frontend',
      repo: 'https://github.com/jamespatterson-feswe/actually.mi',
    },
    backend: {
      title: 'Actually.Mi Backend',
      repo: 'https://github.com/jamespatterson-feswe/actually.mi-back-end',
    },
    messages: {
      why: `I originally started Actually.Mi as a personal project while working on an internal authentication system for an application within my organization. I had been tasked with building the login functionality, but I hadn't worked with Prisma or PostgreSQL before. Rather than jumping straight into the production application, I decided to learn the technologies independently and build a smaller project where I could experiment, make mistakes, and understand how everything worked together.`,
      backend: `The backend became an opportunity to explore authentication and API development more deeply. I focused on implementing JWT-based authentication, verifying authenticated requests, handling user registration and login, and using Redis caching to reduce unnecessary API calls and avoid putting additional strain on the backend. I also worked with Express, PostgreSQL, and Prisma to build out the underlying services and data layer.`,
      frontend: `I built the React frontend alongside the backend so I could exercise the API, test authentication flows, and see how the pieces interacted from an application's perspective. It gave me a practical environment to work through the entire process, from database operations and API design to authentication and frontend integration.`,
      final: `What made this project particularly valuable was that the knowledge didn't stay in the project itself. I was able to take what I learned and apply it directly to the internal application I had originally been tasked with building. That implementation ultimately made its way into production and is used across multiple lines of business within the organization.`,
    },
  },
  memoryCard: {
    heading: 'Vite Evaluation & Build Performance',
    title: `Memory Card Game`,
    repo: 'https://github.com/jamespatterson-feswe/memory-card-game',
    messages: {
      why: `This project started as an opportunity to investigate Vite when our organization was discussing alternatives to its existing Webpack-based build process. After conversations with staff engineers about the possibility of trying a different tool, I volunteered to explore Vite and see whether it could offer meaningful improvements.`,
      info: `I built a small memory card game using React and Vite as a practical way to get familiar with the tooling. Rather than evaluating it purely through documentation or benchmarks, I wanted to work with it firsthand, understand its development workflow, and see how it handled the build process compared to what we were already using.`,
      final: `The results were encouraging. Through this evaluation, I was able to demonstrate that build times could be cut by at least 15% to 20% compared to the existing process. It was a useful exercise in exploring new technology, validating its potential through a working application, and identifying opportunities to improve the development experience.`,
    },
  },
  gameEngine: {
    heading: 'Experimental Development',
    title: 'TypeScript Game Engine',
    repo: 'https://github.com/jamespatterson-feswe/game-engine',
    messages: {
      why: `This project started with a fairly ambitious idea: I wanted to see how far I could get building an actual game engine using TypeScript alone. I was interested in exploring what it would take to create the underlying systems needed to support a game, without relying on an established engine to handle everything behind the scenes.`,
      info: `As the project developed, I got further than I initially expected and had the opportunity to experiment with engine architecture, application structure, and asset handling. One of the more challenging areas was figuring out how to manage and migrate assets as the project evolved.`,
      final: `Eventually, I stepped away from the project before reaching a finished engine. Even so, it was a valuable learning experience that pushed me to think beyond typical application development and explore a different kind of software architecture. It also gave me a better appreciation for the complexity involved in building the tools and systems that game developers often take for granted.`,
    },
  },
  weather: {
    heading: 'Weather Project',
    title: 'Google Maps Integration',
    repo: 'https://github.com/jamespatterson-feswe/weather',
    messages: {
      why: `While building the Delivery Tracker library, I wanted to develop a deeper understanding of Google Maps beyond the basic implementation I had worked with previously. I had used Google Maps in the past, but hadn't explored many of the customization options and capabilities available through its API.`,
      info: `I built this project as a way to experiment with those features firsthand. I explored adding custom SVG markers, dynamically sizing map elements, working with different map configurations, and experimenting with the various options Google provides for customizing the map experience.`,
      final: `The goal wasn't simply to get a map working. It was to understand how its different pieces fit together and what was possible when building a more customized mapping experience. That knowledge helped me approach the mapping functionality in the Delivery Tracker library with a much better understanding of the tools available and how to use them effectively.`,
    },
  },
  shadow: {
    heading: 'Restoration & Custom Build',
    title: '1966 Ford Mustang Coupe',
    messages: {
      path: '/assets/images/shadow.jpg',
      why: `One of my favorite projects outside of software development has been restoring and modifying my 1966 Ford Mustang Coupe. The car has a gunmetal gray finish, a 289 V8 engine, a five-speed transmission, and a black leather interior. Over time, I've put a lot of work into bringing it back to life while adding some personal touches along the way.`,
      info: `The mechanical work included rebuilding the engine and transmission, while the electrical system was completely rewired. I also replaced the carpet and seatbelts and built a custom center console myself, finishing it with period-era leather to complement the car's original character.`,
      additionalInfo: `I wanted to bring some modern conveniences into the build without losing the feel of a classic Mustang. I added a Bluetooth touchscreen, upgraded the speakers throughout the car, and installed two 12-inch subwoofers. I also incorporated keyless entry and a Viper security system.`,
      final: `It's been a hands-on project that has required patience, problem-solving, research, and a willingness to learn as I go. Much like software development, it's rewarding to take something apart, understand how it works, improve it, and eventually see all the pieces come together.`,
    },
  },
}
