export interface Journal {
  id: number
  title: string
  description: string
  content: string
  category: string
  date: string
  dateModified?: string
  readTime: string
  likes: number
  authors?: { name: string; affiliation?: string }[]
  volume?: string
  issue?: string
  firstPage?: string
  lastPage?: string
  doi?: string
  keywords?: string[]
  sections?: { id: string; heading: string; content: string }[]
}

export const journals: Journal[] = [
  {
    id: 1,
    title: "Advances in Machine Learning and Neural Networks",
    description: "This comprehensive journal explores cutting-edge developments in artificial intelligence, focusing on deep learning architectures, neural network optimization, and real-world applications across various industries.",
    content: "Machine learning has revolutionized the way we approach complex problems across numerous domains. Recent advances in neural network architectures have led to breakthrough performance in tasks ranging from computer vision to natural language processing. This journal examines the latest developments in convolutional neural networks, transformer architectures, and generative adversarial networks. We explore optimization techniques such as attention mechanisms, batch normalization, and dropout regularization that have become fundamental to modern deep learning systems. The practical applications discussed include autonomous vehicles, medical diagnosis, financial modeling, and scientific research.",
    category: "Technology",
    date: "2024-01-15",
    dateModified: "2024-01-20",
    readTime: "12 min",
    likes: 234,
    authors: [
      { name: "Dr. Sarah Chen", affiliation: "MIT AI Laboratory" },
      { name: "Prof. Michael Rodriguez", affiliation: "Stanford University" }
    ],
    volume: "15",
    issue: "3",
    firstPage: "45",
    lastPage: "72",
    doi: "10.12345/jl.ml.2024.001",
    keywords: ["machine learning", "neural networks", "deep learning", "AI", "artificial intelligence"],
    sections: [
      {
        id: "introduction",
        heading: "Introduction to Modern Neural Architectures",
        content: "The field of machine learning has witnessed unprecedented growth in recent years, driven primarily by advances in neural network architectures and computational capabilities."
      },
      {
        id: "methodology",
        heading: "Optimization Techniques and Best Practices",
        content: "Modern neural networks rely on sophisticated optimization techniques to achieve state-of-the-art performance across various domains."
      }
    ]
  }
]
