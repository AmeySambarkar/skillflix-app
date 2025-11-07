import React, { useState, useEffect } from 'react';

// --- MOCK DATA ---
const mockData = {
  profiles: [
    { id: 1, name: 'Recruiter', icon: 'https://placehold.co/150x150/E50914/FFFFFF?text=R' },
    { id: 2, name: 'Professor', icon: 'https://placehold.co/150x150/454545/FFFFFF?text=P' },
    { id: 3, name: 'You', icon: 'https://placehold.co/150x150/FFFFFF/000000?text=Me' },
    { id: 4, name: 'Add Profile', icon: 'add' },
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce site built with the MERN stack. Features include user authentication, product catalog, shopping cart, and a mock Stripe checkout process. The backend is a RESTful API with JWT for auth.',
      thumbnailUrl: 'https://placehold.co/600x340/E50914/FFFFFF?text=E-Commerce+Project',
      heroImageUrl: 'https://placehold.co/1600x600/E50914/FFFFFF?text=Full-Stack+E-Commerce',
      category: 'Full-Stack Apps',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe API'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 2,
      title: 'Real-Time Chat App',
      description: 'A real-time chat application using React, Node.js, and Socket.io. Users can join different rooms and send messages instantly. Scalable and deployed on Heroku.',
      thumbnailUrl: 'https://placehold.co/600x340/4285F4/FFFFFF?text=Chat+App',
      heroImageUrl: 'https://placehold.co/1600x600/4285F4/FFFFFF?text=Real-Time+Chat',
      category: 'Full-Stack Apps',
      techStack: ['React', 'Node.js', 'Socket.io', 'WebSocket'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 3,
      title: 'Weather Dashboard API',
      description: 'A RESTful API built with Python (Flask) that serves weather data from multiple sources. It features rate limiting, API key authentication, and a cached response system using Redis.',
      thumbnailUrl: 'https://placehold.co/600x340/0F9D58/FFFFFF?text=Weather+API',
      heroImageUrl: 'https://placehold.co/1600x600/0F9D58/FFFFFF?text=Weather+API',
      category: 'Backend & APIs',
      techStack: ['Python', 'Flask', 'Redis', 'REST API', 'OpenWeatherMap API'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 4,
      title: 'Recipe Sharing Platform',
      description: 'A full-stack recipe sharing site where users can upload, view, and rate recipes. Built with PERN stack (PostgreSQL, Express, React, Node) and features image uploads to Cloudinary.',
      thumbnailUrl: 'https://placehold.co/600x340/F4B400/FFFFFF?text=Recipe+Share',
      heroImageUrl: 'https://placehold.co/1600x600/F4B400/FFFFFF?text=Recipe+Platform',
      category: 'Full-Stack Apps',
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Cloudinary'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 5,
      title: 'Data Visualization Dashboard',
      description: 'A client-facing dashboard built in React using D3.js to visualize complex sales data. Features interactive charts, date range filters, and data export to CSV.',
      thumbnailUrl: 'https://placehold.co/600x340/DB4437/FFFFFF?text=Data+Viz',
      heroImageUrl: 'https://placehold.co/1600x600/DB4437/FFFFFF?text=Data+Dashboard',
      category: 'Creative & Mobile',
      techStack: ['React', 'D3.js', 'JavaScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 6,
      title: 'URL Shortener Service',
      description: 'A microservice built with Node.js and Express. It takes a long URL and generates a unique short code, stores it in MongoDB, and redirects users. Includes a simple EJS frontend.',
      thumbnailUrl: 'https://placehold.co/600x340/1A73E8/FFFFFF?text=URL+Shortener',
      heroImageUrl: 'https://placehold.co/1600x600/1A73E8/FFFFFF?text=Microservice',
      category: 'Backend & APIs',
      techStack: ['Node.js', 'Express', 'MongoDB', 'EJS'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
    {
      id: 7,
      title: 'Task Management Tool',
      description: 'A Trello-like task management board with drag-and-drop functionality. Built with React and the react-beautiful-dnd library. State is managed locally (can be extended with a backend).',
      thumbnailUrl: 'https://placehold.co/600x340/9333EA/FFFFFF?text=Task+Manager',
      heroImageUrl: 'https://placehold.co/1600x600/9333EA/FFFFFF?text=Kanban+Board',
      category: 'Creative & Mobile',
      techStack: ['React', 'react-beautiful-dnd', 'CSS-in-JS'],
      githubUrl: 'https://github.com/your-username/your-repo',
      liveDemoUrl: 'https://your-demo-link.com',
    },
  ],
};

// --- SVG Icons ---
const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
  >
    <path
      fillRule="evenodd"
      d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653z"
      clipRule="evenodd"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
  >
    <path
      fillRule="evenodd"
      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z"
      clipRule="evenodd"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
  >
    <path
      fillRule="evenodd"
      d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z" />
    <path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 005.656 5.656l3-3a4 4 0 00-.225-5.865z" />
  </svg>
);


// --- React Components ---
function ProfileScreen({ profiles, onProfileSelect }) {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center text-white">
      <h1 className="text-4xl md:text-6xl font-semibold mb-12">Who's Viewing?</h1>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            onClick={() => profile.name !== 'Add Profile' && onProfileSelect(profile)}
            className="flex flex-col items-center group cursor-pointer"
          >
            {profile.icon === 'add' ? (
              <div className="w-24 h-24 md:w-36 md:h-36 rounded-md bg-gray-800 flex items-center justify-center border-2 border-transparent group-hover:border-white transition-all duration-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-12 h-12 text-gray-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            ) : (
              <img
                src={profile.icon}
                alt={profile.name}
                className="w-24 h-24 md:w-36 md:h-36 rounded-md object-cover border-2 border-transparent group-hover:border-white transition-all duration-200"
                onError={(e) => { e.target.src = 'https://placehold.co/150x150/333/FFF?text=Error'; }}
              />
            )}
            <span className="text-gray-400 group-hover:text-white mt-4 text-lg md:text-xl transition-colors duration-200">
              {profile.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Navbar({ currentProfile, onProfileClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // This was the original line that broke PowerShell.
  // const navClassName = ixed top-0 left-0 right-0 z-40 p-4 md:px-10 flex justify-between items-center transition-all duration-300 ;
  
  // This is the 100% PowerShell-safe version.
  const navClassName = "fixed top-0 left-0 right-0 z-40 p-4 md:px-10 flex justify-between items-center transition-all duration-300 " +
    (isScrolled ? 'bg-black/90' : 'bg-transparent');

  return (
    <nav className={navClassName}>
      <div className="flex items-center space-x-8">
        <h1 className="text-red-600 text-3xl font-bold tracking-wider cursor-pointer">
          SKILLFLIX
        </h1>
        <div className="hidden md:flex space-x-4">
          {['Home', 'Projects', 'Skills', 'About Me', 'Contact'].map((item) => (
            <a
              href="#"
              key={item}
              className="text-white font-medium hover:text-gray-300 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
      <div
        onClick={onProfileClick}
        className="flex items-center space-x-2 cursor-pointer"
      >
        <img
          src={currentProfile.icon}
          alt={currentProfile.name}
          className="w-8 h-8 md:w-10 md:h-10 rounded-md object-cover"
          onError={(e) => { e.target.src = 'https://placehold.co/40x40/333/FFF?text=Error'; }}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-5 h-5 text-white"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </nav>
  );
}

function Hero({ project, onSelectProject }) {
  if (!project) return null;

  return (
    <div className="relative h-[60vh] md:h-[85vh] text-white -mt-20">
      <img
        src={project.heroImageUrl}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent"></div>
      <div className="absolute bottom-[10%] md:bottom-[20%] left-4 md:left-10 z-10 max-w-xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h2>
        <p className="text-lg md:text-xl mb-6 line-clamp-3">
          {project.description}
        </p>
        <div className="flex space-x-4">
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-white text-black px-6 py-3 rounded-md font-semibold text-lg hover:bg-gray-200 transition-colors"
          >
            <PlayIcon />
            <span className="ml-2">Live Demo</span>
          </a>
          <button
            onClick={() => onSelectProject(project)}
            className="flex items-center justify-center bg-gray-600/70 text-white px-6 py-3 rounded-md font-semibold text-lg hover:bg-gray-700/70 transition-colors"
          >
            <InfoIcon />
            <span className="ml-2">More Info</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onSelectProject }) {
  return (
    <div
      onClick={() => onSelectProject(project)}
      className="flex-shrink-0 w-64 md:w-80 rounded-lg overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:z-10"
    >
      <img
        className="w-full h-36 md:h-44 object-cover"
        src={project.thumbnailUrl}
        alt={project.title}
        onError={(e) => { e.target.src = 'https://placehold.co/320x176/333/FFF?text=Error'; }}
      />
      <div className="bg-gray-800 p-4">
        <h3 className="text-white text-lg font-semibold truncate">{project.title}</h3>
        <p className="text-gray-400 text-sm mt-1 truncate">
          {project.techStack.slice(0, 3).join(', ')}...
        </p>
      </div>
    </div>
  );
}

function ProjectCarousel({ title, projects, onSelectProject }) {
  return (
    <div className="mb-8 md:mb-12">
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-4 px-4 md:px-10">
        {title}
      </h2>
      <div className="flex overflow-x-auto space-x-4 md:space-x-6 px-4 md:px-10 pb-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleBgClick = (e) => {
    if (e.target.id === 'modal-backdrop') {
      onClose();
    }
  };

  return (
    <div
      id="modal-backdrop"
      onClick={handleBgClick}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
    >
      <div className="bg-gray-900 rounded-lg overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700">
        <div className="relative">
          <img
            src={project.heroImageUrl}
            alt={project.title}
            className="w-full h-48 md:h-72 object-cover"
            onError={(e) => { e.target.src = 'https://placehold.co/900x400/333/FFF?text=Project+Image'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-gray-900/70 rounded-full p-2 text-white hover:bg-gray-700"
          >
            <CloseIcon />
          </button>
          <h2 className="absolute bottom-4 left-6 text-white text-3xl md:text-5xl font-bold">
            {project.title}
          </h2>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-gray-300 text-base md:text-lg mb-6">
            {project.description}
          </p>
          <h3 className="text-white text-xl font-semibold mb-3">
            Technology Stack
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
          <h3 className="text-white text-xl font-semibold mb-3">Links</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-gray-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
            >
              <GithubIcon />
              View on GitHub
            </a>
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              <LinkIcon />
              View Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentProfile, setCurrentProfile] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  
  const [categories, setCategories] = useState({});
  const [heroProject, setHeroProject] = useState(null);

  useEffect(() => {
    // Set the hero project (e.g., your best one)
    setHeroProject(mockData.projects[0]);

    // Group projects by category
    const grouped = mockData.projects.reduce((acc, project) => {
      const category = project.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(project);
      return acc;
    }, {});
    setCategories(grouped);
  }, []); // Empty dependency array ensures this runs only once

  const handleProfileSelect = (profile) => {
    setCurrentProfile(profile);
  };

  const handleProfileSwitch = () => {
    setCurrentProfile(null); // Go back to profile selection
    setSelectedProject(null); // Clear any open modal
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  // 1. Render Profile Screen if no profile is selected
  if (!currentProfile) {
    return (
      <ProfileScreen
        profiles={mockData.profiles}
        onProfileSelect={handleProfileSelect}
      />
    );
  }

  // 2. Render Main Dashboard if a profile IS selected
  return (
    <div className="relative bg-black min-h-screen">
      <Navbar
        currentProfile={currentProfile}
        onProfileClick={handleProfileSwitch}
      />
      <Hero project={heroProject} onSelectProject={handleSelectProject} />
      <main className="relative z-10 -mt-8 md:-mt-24 pb-12">
        {Object.keys(categories).map((category) => (
          <ProjectCarousel
            key={category}
            title={category}
            projects={categories[category]}
            onSelectProject={handleSelectProject}
          />
        ))}
      </main>

      {/* 3. Render Modal if a project IS selected */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
