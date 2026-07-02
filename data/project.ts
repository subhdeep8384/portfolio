export type ProjectType = {
  projectname: string
  techstack: string[]
  description: string
  image: string
  githubrepo: string
  livelink: string
}

export const projects : ProjectType[] =  [
  {
    "projectname": "zapier clone",
    "techstack": [
      "reactjs",
      "nodejs",
      "typescript",
      "kafka",
      "redis",
      "postgres",
      "prisma",
      "nextjs",
      "docker"
    ],
    "description": "Built a workflow automation platform similar to Zapier where users can create triggers and actions between services. Implemented event-driven architecture using Kafka, queue processing, authentication, execution history, and scalable worker services.",
    "image": "/projects/zapier-clone.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "colab draw",
    "techstack": [
      "reactjs",
      "typescript",
      "nodejs",
      "express",
      "socket.io",
      "canvas",
      "mongodb"
    ],
    "description": "Developed a real-time collaborative whiteboard where multiple users can draw simultaneously. Implemented live cursor tracking, room-based collaboration, and synchronized canvas rendering.",
    "image": "./data/images/colabDraw.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "RAG CLI",
    "techstack": [
      "typescript",
      "nodejs",
      "vector-db",
      "openai",
      "embedding",
      "cli"
    ],
    "description": "Created a Retrieval-Augmented Generation CLI tool that allows users to ingest documents and query them using semantic search and LLM-powered responses.",
    "image": "./data/images/rag.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "Inter prep",
    "techstack": [
      "nextjs",
      "typescript",
      "tailwind",
      "nodejs",
      "ai"
    ],
    "description": "Built an AI-powered interview preparation platform with mock interviews, question generation, progress tracking, and feedback analysis.",
    "image": "./data/images/inter-prep.png",
    "githubrepo": "",
    "livelink": "https://inter-prep.subhdeep.icu/"
  },

  {
    "projectname": "video call",
    "techstack": [
      "reactjs",
      "webrtc",
      "socket.io",
      "nodejs",
      "express"
    ],
    "description": "Developed a peer-to-peer video calling application with real-time signaling, screen sharing, and low-latency communication.",
    "image": "./data/images/zoom.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "Agents talk",
    "techstack": [
      "typescript",
      "nodejs",
      "llm",
      "websocket",
      "nextjs"
    ],
    "description": "Built a multi-agent communication system where AI agents collaborate, exchange messages, and complete tasks autonomously.",
    "image": "./data/images/agnets.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "Chat app",
    "techstack": [
      "reactjs",
      "nodejs",
      "socket.io",
      "mongodb",
      "express"
    ],
    "description": "Created a real-time messaging application featuring authentication, online presence, typing indicators, and persistent chat history.",
    "image": "/projects/chat-app.png",
    "githubrepo": "",
    "livelink": ""
  },

  {
    "projectname": "first portfolio",
    "techstack": [
      "html",
      "css",
      "javascript"
    ],
    "description": "Designed and developed my first personal portfolio website to showcase projects, skills, and frontend development experience.",
    "image": "/projects/first-portfolio.png",
    "githubrepo": "",
    "livelink": ""
  }
]