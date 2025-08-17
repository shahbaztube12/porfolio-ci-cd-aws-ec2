'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, Mail, Phone, MapPin, Github, ExternalLink, Code, Database, Cloud, Wrench, Award, Briefcase, GraduationCap, User, Menu, X } from 'lucide-react'

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const skills = {
    languages: ['Python', 'C++', 'JavaScript', 'PHP'],
    frameworks: ['Node.js', 'Laravel', 'Flask', 'Express.js'],
    frontend: ['HTML5', 'CSS3', 'React.js', 'Next.js'],
    databases: ['MySQL', 'MongoDB'],
    cloud: ['AWS (Certified)', 'EC2', 'S3', 'IAM', 'Git', 'GitHub', 'Docker'],
    tools: ['Postman', 'VS Code', 'Figma', 'Selenium']
  }

  const [projectFilter, setProjectFilter] = useState('All')

  const projects = [
    {
      title: 'Sitemap Frontend',
      description: 'Modern frontend application for sitemap generation and management. Built with responsive design and optimized performance for better user experience.',
      tech: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript'],
      github: 'https://github.com/shahbaztube12/sitemap-frontend',
      demo: 'https://sitemap-frontend-01www.tarkashot.com',
      image: '/sitemap-frontend.png',
      type: 'Frontend',
      featured: true
    },
    {
      title: 'Harshit Media',
      description: 'Complete media management platform with content organization, user management, and analytics dashboard. Features modern UI/UX design.',
      tech: ['Next.js', 'React', 'Node.js', 'MongoDB'],
      github: 'https://github.com/shahbaztube12/harshit-media',
      demo: 'https://harshit-media.vercel.app',
      image: '/media-platform.png',
      type: 'Full Stack',
      featured: true
    },
    {
      title: 'Career Autoflow UI Design',
      description: 'Professional career management system with automated workflow features. Includes job tracking, application management, and career analytics.',
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/shahbaztube12/autoflow',
      demo: 'https://v0-career-autoflow-ui-design.vercel.app',
      image: '/career-autoflow.png',
      type: 'Full Stack',
      featured: true
    },
    {
      title: 'AutoFlow System',
      description: 'Automated workflow management system with task scheduling, process automation, and real-time monitoring capabilities.',
      tech: ['Next.js', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/shahbaztube12/autoflow',
      demo: 'https://autoflow-theta.vercel.app',
      image: '/autoflow-system.png',
      type: 'Full Stack'
    },
    {
      title: 'AI Chatbot Platform',
      description: 'Advanced AI-powered chatbot with natural language processing, conversation memory, and customizable responses. Built with modern AI technologies.',
      tech: ['Next.js', 'OpenAI API', 'React', 'TypeScript'],
      github: 'https://github.com/shahbaztube12/nextjs-ai-chatbot',
      demo: 'https://nextjs-ai-chatbot-tau-bice-20.vercel.app',
      image: '/ai-chatbot.png',
      type: 'AI/ML',
      featured: true
    },
    {
      title: 'Online Code Compiler',
      description: 'Multi-language online code compiler supporting Python, JavaScript, Java, and C++. Features syntax highlighting, error handling, and real-time execution.',
      tech: ['React', 'Node.js', 'Express', 'Docker'],
      github: 'https://github.com/shahbaztube12/Online-CodeCompiler',
      demo: 'https://online-code-compiler-omega.vercel.app',
      image: '/code-compiler.png',
      type: 'Full Stack',
      featured: true
    },
    {
      title: 'Aikon Admin Dashboard',
      description: 'Comprehensive admin dashboard with user management, analytics, reporting, and system monitoring. Features modern design and responsive layout.',
      tech: ['React', 'Next.js', 'Chart.js', 'Material-UI'],
      github: 'https://github.com/shahbaztube12/aikon-admin',
      demo: 'https://aikon-admin-gray.vercel.app',
      image: '/admin-dashboard.png',
      type: 'Full Stack'
    },
    {
      title: 'SBill - Billing System',
      description: 'Complete billing and invoice management system with payment tracking, customer management, and automated billing features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/shahbaztube12/sbill',
      demo: 'https://sbill.vercel.app',
      image: '/billing-system.png',
      type: 'Full Stack'
    },
    {
      title: 'ReelsPro - Video Platform',
      description: 'Social media video platform with video upload, editing tools, user interactions, and content management system.',
      tech: ['React', 'Node.js', 'FFmpeg', 'AWS S3'],
      github: 'https://github.com/shahbaztube12/reelspro',
      demo: 'https://reelspro-ruddy.vercel.app',
      image: '/video-platform.png',
      type: 'Full Stack'
    },
    {
      title: 'Challan Management System',
      description: 'Digital challan management system for traffic violations with payment integration, status tracking, and administrative features.',
      tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
      github: 'https://github.com/shahbaztube12/challan',
      demo: 'https://challan-omega.vercel.app',
      image: '/challan-system.png',
      type: 'Full Stack'
    },
    {
      title: 'Aikon E-Commerce Platform',
      description: 'Full-featured e-commerce platform with product management, shopping cart, payment processing, and order management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      github: 'https://github.com/shahbaztube12/e-commerce-aikon',
      demo: 'https://e-commerce-aikon.vercel.app',
      image: '/ecommerce-platform.png',
      type: 'Full Stack'
    },
    {
      title: 'Yash Bearing - Business Website',
      description: 'Professional business website for bearing manufacturing company with product catalog, inquiry system, and company information.',
      tech: ['React', 'Next.js', 'Tailwind CSS', 'Node.js'],
      github: 'https://github.com/shahbaztube12/YashBearing',
      demo: 'https://yash-bearing.vercel.app',
      image: '/business-website.png',
      type: 'Frontend'
    },
    {
      title: 'User Management App',
      description: 'Comprehensive user management system with authentication, role-based access control, and user profile management.',
      tech: ['React', 'Node.js', 'Express', 'JWT'],
      github: 'https://github.com/shahbaztube12/user-app',
      demo: 'https://user-app-nine-inky.vercel.app',
      image: '/user-management.png',
      type: 'Full Stack'
    },
    {
      title: 'Resume Parser App',
      description: 'AI-powered resume parsing application that extracts structured data from resumes using NLP and machine learning techniques.',
      tech: ['Python', 'Flask', 'spaCy', 'NLP'],
      github: 'https://github.com/shahbaztube12',
      demo: '#',
      image: '/resume-parser-upload.png',
      type: 'AI/ML'
    },
    {
      title: 'Task Automation Suite',
      description: 'Comprehensive automation toolkit for web scraping, form filling, and repetitive task automation with scheduling capabilities.',
      tech: ['Python', 'Selenium', 'BeautifulSoup', 'Pandas'],
      github: 'https://github.com/shahbaztube12',
      demo: '#',
      image: '/automation-dashboard-scheduling.png',
      type: 'Automation'
    }
  ]

  const filteredProjects = projectFilter === 'All'
    ? projects
    : projects.filter(project => project.type === projectFilter)

  const experience = [
    {
      company: 'Alpha Media',
      role: 'Full Stack Developer (Laravel + SEO)',
      period: 'June 2024 - Present',
      description: [
        'Developed and maintained full stack Laravel websites.',
        'Handled basic SEO optimizations and performance improvements.',
        'Collaborated with designers and clients to deliver on-time updates.'
      ]
    },
    {
      company: 'Previous Company',
      role: 'SEO Executive',
      period: 'Feb 2024 - May 2024',
      description: [
        'Managed content optimization, ranking improvement, and keyword strategy.'
      ]
    }
  ]

  const handleResumeDownload = () => {
    // Create a blob with the resume content
    const resumeContent = `
MOHD SHAHBAZ
Delhi, India
shahbaztube9654@gmail.com | +91-9654696902
GitHub: https://github.com/shahbaztube12

PROFESSIONAL SUMMARY
AWS Certified and passionate Full Stack Developer with hands-on experience in Laravel, Node.js, and Python. Adept at building scalable web applications and backend systems. Familiar with cloud infrastructure, DevOps tools, automation scripts, and modern frameworks.

SKILLS
Languages: Python, C++, JavaScript, PHP
Frameworks: Node.js, Laravel, Flask, Express.js
Frontend: HTML5, CSS3, React.js, Next.js
Databases: MySQL, MongoDB
Cloud/DevOps: AWS (Certified), EC2, S3, IAM, Git, GitHub, Docker
Tools: Postman, VS Code, Figma, Selenium

CERTIFICATIONS
- AWS Cloud Practitioner Certification - Completed

PROJECTS
1. Resume Parser App (Python + Flask + NLP)
2. Full Stack E-Commerce Platform (Laravel + MySQL)
3. AWS Cloud Deployment
4. Task Automation Script (Python + Selenium)
5. Food Delivery App (Next.js + Node.js)

WORK EXPERIENCE
Alpha Media - Full Stack Developer (Laravel + SEO) | June 2024 - Present
Previous Company - SEO Executive | Feb 2024 - May 2024

EDUCATION
- Diploma in Computer Engineering - DSEU Rajokari Institute of Technology
- Pursuing MCA - Planned for upcoming intake (2025)
    `
    
    const blob = new Blob([resumeContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Mohd_Shahbaz_Resume.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-slate-800">Mohd Shahbaz</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-slate-600 hover:text-slate-900 transition-colors">About</button>
              <button onClick={() => scrollToSection('skills')} className="text-slate-600 hover:text-slate-900 transition-colors">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="text-slate-600 hover:text-slate-900 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="text-slate-600 hover:text-slate-900 transition-colors">Experience</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-600 hover:text-slate-900 transition-colors">Contact</button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-2">
                <button onClick={() => scrollToSection('about')} className="text-left text-slate-600 hover:text-slate-900 transition-colors py-2">About</button>
                <button onClick={() => scrollToSection('skills')} className="text-left text-slate-600 hover:text-slate-900 transition-colors py-2">Skills</button>
                <button onClick={() => scrollToSection('projects')} className="text-left text-slate-600 hover:text-slate-900 transition-colors py-2">Projects</button>
                <button onClick={() => scrollToSection('experience')} className="text-left text-slate-600 hover:text-slate-900 transition-colors py-2">Experience</button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-slate-600 hover:text-slate-900 transition-colors py-2">Contact</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-white">MS</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 mb-6">
              Mohd Shahbaz
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
              AWS Certified Full Stack Developer specializing in Laravel, Node.js, and Python
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <div className="flex items-center text-slate-600">
                <MapPin className="h-5 w-5 mr-2" />
                Delhi, India
              </div>
              <div className="flex items-center text-slate-600">
                <Mail className="h-5 w-5 mr-2" />
                shahbaztube9654@gmail.com
              </div>
              <div className="flex items-center text-slate-600">
                <Phone className="h-5 w-5 mr-2" />
                +91-9654696902
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleResumeDownload} className="bg-slate-900 hover:bg-slate-800">
                <Download className="h-4 w-4 mr-2" />
                Download Resume
              </Button>
              <Button variant="outline" asChild>
                <a href="https://github.com/shahbaztube12" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub Profile
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://vercel.com/mohdshahbaz01s-projects" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Vercel Projects
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start mb-6">
                  <User className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">Professional Summary</h3>
                    <p className="text-slate-600 leading-relaxed">
                      AWS Certified and passionate Full Stack Developer with hands-on experience in Laravel, Node.js, and Python. 
                      Adept at building scalable web applications and backend systems. Familiar with cloud infrastructure, DevOps tools, 
                      automation scripts, and modern frameworks. Seeking roles in software development, automation, or DevOps to contribute 
                      and grow in dynamic teams.
                    </p>
                  </div>
                </div>
                <Separator className="my-6" />
                <div className="flex items-start">
                  <Award className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">Certification</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      AWS Cloud Practitioner Certification - Completed
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Skills & Technologies</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code className="h-5 w-5 text-green-500 mr-2" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="h-5 w-5 text-green-500 mr-2" />
                  Frameworks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.frameworks.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code className="h-5 w-5 text-green-500 mr-2" />
                  Frontend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.frontend.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-5 w-5 text-green-500 mr-2" />
                  Databases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.databases.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Cloud className="h-5 w-5 text-green-500 mr-2" />
                  Cloud/DevOps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.cloud.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="h-5 w-5 text-green-500 mr-2" />
                  Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
            
            {/* Project Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Button 
                variant={projectFilter === 'All' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('All')}
              >
                All Projects
              </Button>
              <Button 
                variant={projectFilter === 'Full Stack' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('Full Stack')}
              >
                Full Stack
              </Button>
              <Button 
                variant={projectFilter === 'Frontend' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('Frontend')}
              >
                Frontend
              </Button>
              <Button 
                variant={projectFilter === 'Backend' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('Backend')}
              >
                Backend
              </Button>
              <Button 
                variant={projectFilter === 'DevOps' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('DevOps')}
              >
                DevOps
              </Button>
              <Button 
                variant={projectFilter === 'Automation' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('Automation')}
              >
                Automation
              </Button>
              <Button 
                variant={projectFilter === 'AI/ML' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setProjectFilter('AI/ML')}
              >
                AI/ML
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={project.image || "/placeholder.svg"} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-white/90 text-slate-700">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No projects found for the selected filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Work Experience</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((job, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <Briefcase className="h-6 w-6 text-green-500 mr-3 mt-1" />
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="text-xl font-semibold text-slate-900">{job.role}</h3>
                        <Badge variant="secondary">{job.period}</Badge>
                      </div>
                      <p className="text-green-600 font-medium mb-3">{job.company}</p>
                      <ul className="space-y-2">
                        {job.description.map((item, idx) => (
                          <li key={idx} className="text-slate-600 flex items-start">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Education</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <GraduationCap className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Diploma in Computer Engineering</h3>
                    <p className="text-green-600 font-medium mb-2">DSEU Rajokari Institute of Technology</p>
                    <p className="text-slate-600 mb-4">Completed</p>
                    <Separator className="my-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Master of Computer Applications (MCA)</h3>
                    <p className="text-slate-600">Planned for upcoming intake (2025)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Hire Me Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Why Companies Choose Me</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              I bring proven expertise, real-world project experience, and a passion for delivering high-quality solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">15+ Live Projects</h3>
                <p className="text-slate-600">
                  Successfully deployed and maintained multiple production applications with thousands of users
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cloud className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">AWS Certified</h3>
                <p className="text-slate-600">
                  Cloud infrastructure expertise with hands-on experience in deployment, scaling, and optimization
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Full Stack Expertise</h3>
                <p className="text-slate-600">
                  End-to-end development capabilities from frontend UI/UX to backend APIs and database design
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Modern Technologies</h3>
                <p className="text-slate-600">
                  Proficient in latest frameworks: React, Next.js, Node.js, Laravel, Python, and AI/ML integration
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Problem Solver</h3>
                <p className="text-slate-600">
                  Strong analytical skills with experience in automation, optimization, and complex system integration
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Ready to Contribute</h3>
                <p className="text-slate-600">
                  Immediate availability with proven track record of delivering projects on time and within scope
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-lg p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Make an Impact</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                I'm actively seeking opportunities to join innovative teams where I can contribute my technical expertise, 
                learn from experienced professionals, and help build amazing products. My diverse project portfolio 
                demonstrates my ability to adapt to different technologies and deliver results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <Mail className="h-5 w-5 mr-2" />
                  Let's Discuss Opportunities
                </Button>
                <Button variant="outline" size="lg" onClick={handleResumeDownload}>
                  <Download className="h-5 w-5 mr-2" />
                  Download My Resume
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-6">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Mail className="h-5 w-5 text-green-500 mr-3" />
                        <a href="mailto:shahbaztube9654@gmail.com" className="text-slate-600 hover:text-green-600 transition-colors">
                          shahbaztube9654@gmail.com
                        </a>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-green-500 mr-3" />
                        <a href="tel:+919654696902" className="text-slate-600 hover:text-green-600 transition-colors">
                          +91-9654696902
                        </a>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-slate-600">Delhi, India</span>
                      </div>
                      <div className="flex items-center">
                        <Github className="h-5 w-5 text-green-500 mr-3" />
                        <a href="https://github.com/shahbaztube12" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-green-600 transition-colors">
                          github.com/shahbaztube12
                        </a>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-6">Interests & Specializations</h3>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Automation</Badge>
                        <Badge variant="outline">AI/ML</Badge>
                        <Badge variant="outline">Cloud Engineering</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Open Source</Badge>
                        <Badge variant="outline">Productivity Tools</Badge>
                        <Badge variant="outline">DevOps</Badge>
                      </div>
                    </div>
                    <div className="mt-6">
                      <p className="text-slate-600 mb-4">
                        {'Languages: English, Hindi'}
                      </p>
                      <p className="text-slate-600">
                        Open to collaboration on fullstack projects and always learning new technologies!
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © 2025 Mohd Shahbaz. Built with Next.js and Tailwind CSS.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="https://github.com/shahbaztube12" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Github className="h-6 w-6" />
            </a>
            <a href="mailto:shahbaztube9654@gmail.com" className="text-slate-400 hover:text-white transition-colors">
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
