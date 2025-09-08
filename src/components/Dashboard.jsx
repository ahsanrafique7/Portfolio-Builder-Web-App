
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PortfolioBuilder from './PortfolioBuilder';
import '../styles/Dashboard.scss';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [skillInput, setSkillInput] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    fullName: '',
    firstName: '',
    lastName: '',
    bio: '',
    phone: '',
    email: '',
    location: '',
    website: '',
    github: '',
    linkedin: '',
    twitter: '',
    avatar: ''
  });

  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    image: '',
    featured: false
  });

  const [education, setEducation] = useState([]);
  const [newEducation, setNewEducation] = useState({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    current: false
  });

  const [experience, setExperience] = useState([]);
  const [newExperience, setNewExperience] = useState({
    company: '',
    position: '',
    description: '',
    startDate: '',
    endDate: '',
    current: false
  });

  const [portfolioSettings, setPortfolioSettings] = useState({
    theme: 'modern',
    primaryColor: '#0050ff',
    isPublic: true
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setProfileData(prev => ({
        ...prev,
        fullName: parsedUser.username || '',
        email: parsedUser.email || ''
      }));
      setLoading(false);
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest('.dashboard-sidebar') && !event.target.closest('.mobile-menu-toggle')) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaveLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile');
    } finally {
      setSaveLoading(false);
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !user.skills?.includes(skillInput.trim())) {
      const updatedSkills = [...(user.skills || []), skillInput.trim()];
      setUser({ ...user, skills: updatedSkills });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    const updatedSkills = user.skills?.filter(skill => skill !== skillToRemove) || [];
    setUser({ ...user, skills: updatedSkills });
  };

  const addProject = () => {
    if (newProject.title && newProject.description) {
      const projectData = {
        ...newProject,
        id: Date.now(),
        technologies: newProject.technologies.split(',').map(tech => tech.trim()),
        createdAt: new Date().toISOString()
      };

      setProjects([...projects, projectData]);
      setNewProject({
        title: '',
        description: '',
        technologies: '',
        liveUrl: '',
        githubUrl: '',
        image: '',
        featured: false
      });
      alert('Project added successfully!');
    }
  };

  const removeProject = (projectId) => {
    setProjects(projects.filter(project => project.id !== projectId));
  };

  const addEducation = () => {
    if (newEducation.institution && newEducation.degree) {
      const educationData = {
        ...newEducation,
        id: Date.now()
      };

      setEducation([...education, educationData]);
      setNewEducation({
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        current: false
      });
      alert('Education added successfully!');
    }
  };

  const removeEducation = (educationId) => {
    setEducation(education.filter(edu => edu.id !== educationId));
  };

  const addExperience = () => {
    if (newExperience.company && newExperience.position) {
      const experienceData = {
        ...newExperience,
        id: Date.now()
      };

      setExperience([...experience, experienceData]);
      setNewExperience({
        company: '',
        position: '',
        description: '',
        startDate: '',
        endDate: '',
        current: false
      });
      alert('Experience added successfully!');
    }
  };

  const removeExperience = (experienceId) => {
    setExperience(experience.filter(exp => exp.id !== experienceId));
  };

  const exportToPDF = async () => {
    try {
      // Create jsPDF script element
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      document.head.appendChild(script);

      await new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = reject;
      });

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      let yPosition = 25;

      // Helper function to add text with proper line height
      const addText = (text, x, y, maxWidth, fontSize = 12, style = 'normal', color = [0, 0, 0]) => {
        doc.setFontSize(fontSize);
        doc.setFont('helvetica', style);
        doc.setTextColor(color[0], color[1], color[2]);
        const lines = doc.splitTextToSize(text, maxWidth);
        doc.text(lines, x, y);
        return y + (lines.length * fontSize * 0.5) + 2;
      };

      
      doc.setFillColor(34, 67, 144); 
      doc.rect(0, 0, pageWidth, 45, 'F');

      // Name
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      const fullName = profileData.fullName || user.username || 'Professional Portfolio';
      doc.text(fullName, 20, 30);

      // Professional title
      if (profileData.bio) {
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        const title = profileData.bio.split('.')[0].substring(0, 60) + '...';
        doc.text(title, 20, 40);
      }

      yPosition = 60;

      // Contact Information in two columns
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('CONTACT INFORMATION', 20, yPosition);
      
      // Add underline
      doc.setLineWidth(0.5);
      doc.setDrawColor(34, 67, 144);
      doc.line(20, yPosition + 2, 80, yPosition + 2);
      
      yPosition += 12;

      const leftColumn = 20;
      const rightColumn = pageWidth / 2 + 10;
      let leftY = yPosition;
      let rightY = yPosition;

      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');

      // Left column
      if (profileData.email) {
        doc.setFont('helvetica', 'bold');
        doc.text('Email:', leftColumn, leftY);
        doc.setFont('helvetica', 'normal');
        doc.text(profileData.email, leftColumn + 20, leftY);
        leftY += 8;
      }

      if (profileData.phone) {
        doc.setFont('helvetica', 'bold');
        doc.text('Phone:', leftColumn, leftY);
        doc.setFont('helvetica', 'normal');
        doc.text(profileData.phone, leftColumn + 20, leftY);
        leftY += 8;
      }

      // Right column
      if (profileData.location) {
        doc.setFont('helvetica', 'bold');
        doc.text('Location:', rightColumn, rightY);
        doc.setFont('helvetica', 'normal');
        doc.text(profileData.location, rightColumn + 25, rightY);
        rightY += 8;
      }

      if (profileData.website) {
        doc.setFont('helvetica', 'bold');
        doc.text('Website:', rightColumn, rightY);
        doc.setFont('helvetica', 'normal');
        doc.text(profileData.website, rightColumn + 25, rightY);
        rightY += 8;
      }

      yPosition = Math.max(leftY, rightY) + 10;

      // Professional Summary
      if (profileData.bio) {
        if (yPosition > pageHeight - 80) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('PROFESSIONAL SUMMARY', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 95, yPosition + 2);
        
        yPosition += 12;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        yPosition = addText(profileData.bio, 20, yPosition, pageWidth - 40, 11);
        yPosition += 8;
      }

      // Skills Section
      if (user.skills && user.skills.length > 0) {
        if (yPosition > pageHeight - 60) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('CORE COMPETENCIES', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 80, yPosition + 2);
        
        yPosition += 12;

        // Skills in bullet points, 3 columns
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);

        const skillsPerColumn = Math.ceil(user.skills.length / 3);
        const columnWidth = (pageWidth - 60) / 3;

        user.skills.forEach((skill, index) => {
          const column = Math.floor(index / skillsPerColumn);
          const row = index % skillsPerColumn;
          const x = 20 + (column * columnWidth);
          const y = yPosition + (row * 8);

          doc.text(`• ${skill}`, x, y);
        });

        yPosition += Math.ceil(user.skills.length / 3) * 8 + 10;
      }

      // Professional Experience
      if (experience.length > 0) {
        if (yPosition > pageHeight - 100) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('PROFESSIONAL EXPERIENCE', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 110, yPosition + 2);
        
        yPosition += 15;

        experience.forEach((exp, index) => {
          if (yPosition > pageHeight - 60) {
            doc.addPage();
            yPosition = 30;
          }

          // Job title and company
          doc.setFontSize(13);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(`${exp.position}`, 20, yPosition);
          
          // Company and duration on the same line
          doc.setFont('helvetica', 'italic');
          doc.setTextColor(34, 67, 144);
          const duration = `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`;
          doc.text(duration, pageWidth - doc.getTextWidth(duration) - 20, yPosition);
          
          yPosition += 8;

          // Company name
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(exp.company, 20, yPosition);
          yPosition += 8;

          // Description
          if (exp.description) {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            yPosition = addText(`• ${exp.description}`, 25, yPosition, pageWidth - 50, 11);
          }

          yPosition += 5;
        });
      }

      // Projects Section
      if (projects.length > 0) {
        if (yPosition > pageHeight - 100) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('KEY PROJECTS', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 70, yPosition + 2);
        
        yPosition += 15;

        projects.slice(0, 6).forEach((project, index) => {
          if (yPosition > pageHeight - 50) {
            doc.addPage();
            yPosition = 30;
          }

          // Project title
          doc.setFontSize(13);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(project.title, 20, yPosition);
          
          if (project.featured) {
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(220, 53, 69);
            doc.text('★ Featured', pageWidth - 40, yPosition);
          }
          
          yPosition += 8;

          // Technologies
          if (project.technologies) {
            const techText = Array.isArray(project.technologies) 
              ? project.technologies.join(', ') 
              : project.technologies;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'italic');
            doc.setTextColor(102, 126, 234);
            yPosition = addText(`Technologies: ${techText}`, 25, yPosition, pageWidth - 50, 10);
          }

          // Description
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(0, 0, 0);
          yPosition = addText(`• ${project.description}`, 25, yPosition, pageWidth - 50, 11);

          // Links
          if (project.liveUrl || project.githubUrl) {
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(34, 67, 144);
            let linksText = '';
            if (project.liveUrl) linksText += `Demo: ${project.liveUrl}`;
            if (project.githubUrl) {
              if (linksText) linksText += ' | ';
              linksText += `Code: ${project.githubUrl}`;
            }
            yPosition = addText(linksText, 25, yPosition, pageWidth - 50, 10);
          }

          yPosition += 8;
        });
      }

      // Education Section
      if (education.length > 0) {
        if (yPosition > pageHeight - 80) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('EDUCATION', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 60, yPosition + 2);
        
        yPosition += 15;

        education.forEach((edu, index) => {
          if (yPosition > pageHeight - 40) {
            doc.addPage();
            yPosition = 30;
          }

          // Degree and field
          doc.setFontSize(13);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(`${edu.degree} in ${edu.field}`, 20, yPosition);
          
          // Duration
          const duration = `${edu.startDate} - ${edu.current ? 'Present' : edu.endDate}`;
          doc.setFontSize(11);
          doc.setFont('helvetica', 'italic');
          doc.setTextColor(34, 67, 144);
          doc.text(duration, pageWidth - doc.getTextWidth(duration) - 20, yPosition);
          
          yPosition += 8;

          // Institution
          doc.setFontSize(12);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(0, 0, 0);
          doc.text(edu.institution, 20, yPosition);
          yPosition += 15;
        });
      }

      // Social Links
      if (profileData.github || profileData.linkedin || profileData.twitter) {
        if (yPosition > pageHeight - 40) {
          doc.addPage();
          yPosition = 30;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(34, 67, 144);
        doc.text('PROFESSIONAL LINKS', 20, yPosition);
        
        doc.setLineWidth(0.5);
        doc.setDrawColor(34, 67, 144);
        doc.line(20, yPosition + 2, 85, yPosition + 2);
        
        yPosition += 12;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(34, 67, 144);

        if (profileData.github) {
          doc.text(`GitHub: ${profileData.github}`, 20, yPosition);
          yPosition += 8;
        }
        if (profileData.linkedin) {
          doc.text(`LinkedIn: ${profileData.linkedin}`, 20, yPosition);
          yPosition += 8;
        }
        if (profileData.twitter) {
          doc.text(`Twitter: ${profileData.twitter}`, 20, yPosition);
          yPosition += 8;
        }
      }

      // Professional footer
      const footerY = pageHeight - 15;
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(128, 128, 128);
      doc.text(`Professional Portfolio Generated via FolioAura | ${new Date().toLocaleDateString()}`, pageWidth / 2, footerY, { align: 'center' });

      // Save the PDF
      const fileName = `${(profileData.fullName || user.username || 'Portfolio').replace(/\s+/g, '_')}_CV.pdf`;
      doc.save(fileName);

      alert('Professional CV PDF exported successfully!');
      
      // Remove the script
      document.head.removeChild(script);
    } catch (error) {
      console.error('PDF export error:', error);
      alert('Error exporting PDF. Please check your internet connection and try again.');
    }
  };

  const exportToHTML = () => {
    const htmlContent = generatePortfolioHTML();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${user.username}-portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generatePortfolioHTML = () => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${profileData.fullName || user.username} - Portfolio</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; background: #f8f9fa; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 60px; background: linear-gradient(135deg, ${portfolioSettings.primaryColor}, #667eea); color: white; padding: 60px 20px; border-radius: 15px; }
        .header h1 { font-size: 3rem; margin-bottom: 10px; }
        .header p { font-size: 1.2rem; opacity: 0.9; }
        .section { margin-bottom: 50px; background: white; padding: 40px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .section h2 { color: ${portfolioSettings.primaryColor}; margin-bottom: 30px; font-size: 2rem; border-bottom: 3px solid ${portfolioSettings.primaryColor}; padding-bottom: 10px; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; margin-top: 20px; }
        .skill { background: ${portfolioSettings.primaryColor}; color: white; padding: 12px 20px; border-radius: 25px; text-align: center; font-weight: 500; }
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .project { border: 2px solid #e9ecef; padding: 30px; border-radius: 15px; transition: all 0.3s ease; }
        .project:hover { border-color: ${portfolioSettings.primaryColor}; transform: translateY(-5px); }
        .project h3 { color: ${portfolioSettings.primaryColor}; margin-bottom: 15px; }
        .project-links { margin-top: 15px; }
        .project-links a { color: ${portfolioSettings.primaryColor}; text-decoration: none; margin-right: 15px; font-weight: 500; }
        .experience-item, .education-item { border-left: 4px solid ${portfolioSettings.primaryColor}; padding-left: 20px; margin-bottom: 30px; }
        .experience-item h3, .education-item h3 { color: ${portfolioSettings.primaryColor}; }
        .contact-info { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
        .contact-item { display: flex; align-items: center; gap: 10px; }
        @media (max-width: 768px) { .header h1 { font-size: 2rem; } .section { padding: 20px; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${profileData.fullName || user.username}</h1>
            <p>${profileData.bio || 'Creative Professional & Developer'}</p>
        </div>

        <div class="section">
            <h2>About Me</h2>
            <p>${profileData.bio || 'Passionate developer with a love for creating amazing digital experiences.'}</p>
            <div class="contact-info">
                ${profileData.location ? `<div class="contact-item"><strong>📍 Location:</strong> ${profileData.location}</div>` : ''}
                ${profileData.phone ? `<div class="contact-item"><strong>📞 Phone:</strong> ${profileData.phone}</div>` : ''}
                ${profileData.email ? `<div class="contact-item"><strong>✉️ Email:</strong> ${profileData.email}</div>` : ''}
                ${profileData.website ? `<div class="contact-item"><strong>🌐 Website:</strong> <a href="${profileData.website}" target="_blank">${profileData.website}</a></div>` : ''}
            </div>
        </div>

        <div class="section">
            <h2>Skills & Technologies</h2>
            <div class="skills-grid">
                ${user.skills?.map(skill => `<div class="skill">${skill}</div>`).join('') || '<p>No skills added yet</p>'}
            </div>
        </div>

        <div class="section">
            <h2>Projects</h2>
            <div class="projects-grid">
                ${projects.map(project => `
                    <div class="project">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <p><strong>Technologies:</strong> ${Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}</p>
                        <div class="project-links">
                            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank">🔗 Live Demo</a>` : ''}
                            ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank">💻 GitHub</a>` : ''}
                        </div>
                    </div>
                `).join('') || '<p>No projects added yet</p>'}
            </div>
        </div>

        ${experience.length > 0 ? `
        <div class="section">
            <h2>Work Experience</h2>
            ${experience.map(exp => `
                <div class="experience-item">
                    <h3>${exp.position} at ${exp.company}</h3>
                    <p><strong>Duration:</strong> ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}</p>
                    <p>${exp.description}</p>
                </div>
            `).join('')}
        </div>
        ` : ''}

        ${education.length > 0 ? `
        <div class="section">
            <h2>Education</h2>
            ${education.map(edu => `
                <div class="education-item">
                    <h3>${edu.degree} in ${edu.field}</h3>
                    <p><strong>Institution:</strong> ${edu.institution}</p>
                    <p><strong>Duration:</strong> ${edu.startDate} - ${edu.current ? 'Present' : edu.endDate}</p>
                </div>
            `).join('')}
        </div>
        ` : ''}

        <div class="section">
            <h2>Get In Touch</h2>
            <p>I'm always interested in new opportunities and interesting projects.</p>
            <div class="contact-info">
                ${profileData.github ? `<div class="contact-item"><a href="${profileData.github}" target="_blank">GitHub</a></div>` : ''}
                ${profileData.linkedin ? `<div class="contact-item"><a href="${profileData.linkedin}" target="_blank">LinkedIn</a></div>` : ''}
                ${profileData.twitter ? `<div class="contact-item"><a href="${profileData.twitter}" target="_blank">Twitter</a></div>` : ''}
            </div>
        </div>
    </div>
</body>
</html>`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Professional Top Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
          <div className="logo">
            <i className="fas fa-magic"></i>
            <span>FolioAura</span>
          </div>
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user-circle"></i>
            </div>
            <div className="user-details">
              <h3>Welcome back, {user.username}!</h3>
              <p>Portfolio Dashboard</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <button className="preview-btn" onClick={() => setActiveTab('builder')}>
            <i className="fas fa-eye"></i>
            Preview Portfolio
          </button>
          <button onClick={handleLogout} className="logout-btn">
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Professional Sidebar */}
        <aside className={`dashboard-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileMenuOpen ? 'active' : ''}`}>
          <div className="sidebar-header">
            <button 
              className="sidebar-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              <i className="fas fa-bars"></i>
            </button>
            {!sidebarCollapsed && <span>Dashboard Menu</span>}
          </div>

          <nav className="sidebar-nav">
            {[
              { id: 'profile', label: 'Profile & Info', icon: 'fa-user', color: '#667eea' },
              { id: 'builder', label: 'Portfolio Builder', icon: 'fa-magic', color: '#764ba2' },
              { id: 'projects', label: 'Projects', icon: 'fa-code', color: '#20c997' },
              { id: 'education', label: 'Education', icon: 'fa-graduation-cap', color: '#fd7e14' },
              { id: 'experience', label: 'Experience', icon: 'fa-briefcase', color: '#e83e8c' },
              { id: 'settings', label: 'Settings', icon: 'fa-cog', color: '#6f42c1' },
              { id: 'export', label: 'Export & Share', icon: 'fa-download', color: '#dc3545' }
            ].map(tab => (
              <button
                key={tab.id}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                style={{ '--accent-color': tab.color }}
              >
                <div className="nav-icon">
                  <i className={`fas ${tab.icon}`}></i>
                </div>
                {!sidebarCollapsed && (
                  <div className="nav-content">
                    <span className="nav-label">{tab.label}</span>
                    {activeTab === tab.id && <div className="nav-indicator"></div>}
                  </div>
                )}
              </button>
            ))}
          </nav>

          {/* Quick Stats in Sidebar */}
          {!sidebarCollapsed && (
            <div className="sidebar-stats">
              <h4>Portfolio Stats</h4>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-code"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{projects.length}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-tools"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{user.skills?.length || 0}</span>
                    <span className="stat-label">Skills</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-briefcase"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{experience.length}</span>
                    <span className="stat-label">Experience</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{education.length}</span>
                    <span className="stat-label">Education</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-main">
          <div className="content-header">
            <div className="breadcrumb">
              <span>Dashboard</span>
              <i className="fas fa-chevron-right"></i>
              <span>{
                activeTab === 'profile' ? 'Profile & Information' :
                activeTab === 'builder' ? 'Portfolio Builder' :
                activeTab === 'projects' ? 'Projects' :
                activeTab === 'education' ? 'Education' :
                activeTab === 'experience' ? 'Experience' :
                activeTab === 'settings' ? 'Settings' :
                'Export & Share'
              }</span>
            </div>
            <div className="content-actions">
              <button className="btn-action save-indicator">
                <i className="fas fa-check-circle"></i>
                All Saved
              </button>
            </div>
          </div>

          <div className="content-body">
            {activeTab === 'builder' && (
              <div className="tab-content builder-tab">
                <PortfolioBuilder />
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-user"></i> Profile Information</h2>
                    <p>Update your personal information and professional details</p>
                  </div>

                  <form onSubmit={handleProfileSubmit} className="profile-form">
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                          id="fullName"
                          type="text"
                          value={profileData.fullName}
                          onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          id="phone"
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="location">Location</label>
                        <input
                          id="location"
                          type="text"
                          value={profileData.location}
                          onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                          placeholder="City, Country"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="bio">Professional Bio</label>
                      <textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        rows="4"
                        placeholder="Tell us about yourself, your expertise, and what makes you unique..."
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="website">Website</label>
                        <input
                          id="website"
                          type="url"
                          value={profileData.website}
                          onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                          placeholder="https://yourwebsite.com"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="github">GitHub</label>
                        <input
                          id="github"
                          type="url"
                          value={profileData.github}
                          onChange={(e) => setProfileData({ ...profileData, github: e.target.value })}
                          placeholder="https://github.com/username"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="linkedin">LinkedIn</label>
                        <input
                          id="linkedin"
                          type="url"
                          value={profileData.linkedin}
                          onChange={(e) => setProfileData({ ...profileData, linkedin: e.target.value })}
                          placeholder="https://linkedin.com/in/username"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="twitter">Twitter</label>
                        <input
                          id="twitter"
                          type="url"
                          value={profileData.twitter}
                          onChange={(e) => setProfileData({ ...profileData, twitter: e.target.value })}
                          placeholder="https://twitter.com/username"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Skills & Technologies</label>
                      <div className="skills-input">
                        <input
                          type="text"
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          placeholder="Add a skill (e.g., JavaScript, React, Node.js)"
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        />
                        <button type="button" onClick={addSkill} className="add-btn">
                          <i className="fas fa-plus"></i>
                          Add
                        </button>
                      </div>
                      <div className="skills-container">
                        {user.skills?.map((skill, index) => (
                          <span key={index} className="skill-tag">
                            {skill}
                            <button type="button" onClick={() => removeSkill(skill)} className="remove-skill">
                              <i className="fas fa-times"></i>
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <button type="submit" className="save-btn" disabled={saveLoading}>
                      {saveLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-save"></i>
                          Save Profile
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-code"></i> Projects</h2>
                    <p>Showcase your work and achievements</p>
                  </div>

                  <div className="add-item-form">
                    <h3>Add New Project</h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Project Title</label>
                        <input
                          type="text"
                          placeholder="e.g., E-commerce Website"
                          value={newProject.title}
                          onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Technologies Used</label>
                        <input
                          type="text"
                          placeholder="React, Node.js, MongoDB (comma separated)"
                          value={newProject.technologies}
                          onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        placeholder="Describe what this project does, your role, challenges faced..."
                        value={newProject.description}
                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                        rows="3"
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Live Demo URL</label>
                        <input
                          type="url"
                          placeholder="https://your-project-demo.com"
                          value={newProject.liveUrl}
                          onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>GitHub Repository</label>
                        <input
                          type="url"
                          placeholder="https://github.com/username/project"
                          value={newProject.githubUrl}
                          onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={newProject.featured}
                          onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })}
                        />
                        <span className="checkmark"></span>
                        Featured Project
                      </label>
                    </div>

                    <button onClick={addProject} className="add-btn">
                      <i className="fas fa-plus"></i>
                      Add Project
                    </button>
                  </div>

                  <div className="items-list">
                    <h3>Your Projects ({projects.length})</h3>
                    {projects.length === 0 ? (
                      <div className="empty-state">
                        <i className="fas fa-code-branch"></i>
                        <p>No projects added yet. Add your first project above!</p>
                      </div>
                    ) : (
                      <div className="projects-grid">
                        {projects.map((project) => (
                          <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
                            {project.featured && (
                              <div className="featured-badge">
                                <i className="fas fa-star"></i>
                                Featured
                              </div>
                            )}
                            <h4>{project.title}</h4>
                            <p className="project-description">{project.description}</p>
                            <div className="project-technologies">
                              {Array.isArray(project.technologies) 
                                ? project.technologies.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                  ))
                                : project.technologies.split(',').map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech.trim()}</span>
                                  ))
                              }
                            </div>
                            <div className="project-links">
                              {project.liveUrl && (
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <i className="fas fa-external-link-alt"></i>
                                  Live Demo
                                </a>
                              )}
                              {project.githubUrl && (
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <i className="fab fa-github"></i>
                                  GitHub
                                </a>
                              )}
                            </div>
                            <button 
                              onClick={() => removeProject(project.id)} 
                              className="remove-btn"
                              title="Remove Project"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-graduation-cap"></i> Education</h2>
                    <p>Add your educational qualifications and certifications</p>
                  </div>

                  <div className="add-item-form">
                    <h3>Add Education</h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Institution</label>
                        <input
                          type="text"
                          placeholder="University or School Name"
                          value={newEducation.institution}
                          onChange={(e) => setNewEducation({ ...newEducation, institution: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Degree</label>
                        <input
                          type="text"
                          placeholder="Bachelor's, Master's, PhD, etc."
                          value={newEducation.degree}
                          onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Field of Study</label>
                        <input
                          type="text"
                          placeholder="Computer Science, Engineering, etc."
                          value={newEducation.field}
                          onChange={(e) => setNewEducation({ ...newEducation, field: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Start Date</label>
                        <input
                          type="month"
                          value={newEducation.startDate}
                          onChange={(e) => setNewEducation({ ...newEducation, startDate: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>End Date</label>
                        <input
                          type="month"
                          value={newEducation.endDate}
                          onChange={(e) => setNewEducation({ ...newEducation, endDate: e.target.value })}
                          disabled={newEducation.current}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={newEducation.current}
                          onChange={(e) => setNewEducation({ ...newEducation, current: e.target.checked, endDate: e.target.checked ? '' : newEducation.endDate })}
                        />
                        <span className="checkmark"></span>
                        Currently Studying Here
                      </label>
                    </div>

                    <button onClick={addEducation} className="add-btn">
                      <i className="fas fa-plus"></i>
                      Add Education
                    </button>
                  </div>

                  <div className="items-list">
                    <h3>Your Education ({education.length})</h3>
                    {education.length === 0 ? (
                      <div className="empty-state">
                        <i className="fas fa-graduation-cap"></i>
                        <p>No education added yet. Add your educational background above!</p>
                      </div>
                    ) : (
                      <div className="education-list">
                        {education.map((edu) => (
                          <div key={edu.id} className="education-item">
                            <div className="education-content">
                              <h4>{edu.degree} in {edu.field}</h4>
                              <p className="institution">{edu.institution}</p>
                              <p className="duration">
                                {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                              </p>
                            </div>
                            <button 
                              onClick={() => removeEducation(edu.id)} 
                              className="remove-btn"
                              title="Remove Education"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-briefcase"></i> Work Experience</h2>
                    <p>Add your professional work experience and achievements</p>
                  </div>

                  <div className="add-item-form">
                    <h3>Add Work Experience</h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Company</label>
                        <input
                          type="text"
                          placeholder="Company Name"
                          value={newExperience.company}
                          onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Position</label>
                        <input
                          type="text"
                          placeholder="Job Title"
                          value={newExperience.position}
                          onChange={(e) => setNewExperience({ ...newExperience, position: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        placeholder="Describe your responsibilities, achievements, and key projects..."
                        value={newExperience.description}
                        onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                        rows="3"
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Start Date</label>
                        <input
                          type="month"
                          value={newExperience.startDate}
                          onChange={(e) => setNewExperience({ ...newExperience, startDate: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>End Date</label>
                        <input
                          type="month"
                          value={newExperience.endDate}
                          onChange={(e) => setNewExperience({ ...newExperience, endDate: e.target.value })}
                          disabled={newExperience.current}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={newExperience.current}
                          onChange={(e) => setNewExperience({ ...newExperience, current: e.target.checked, endDate: e.target.checked ? '' : newExperience.endDate })}
                        />
                        <span className="checkmark"></span>
                        Currently Working Here
                      </label>
                    </div>

                    <button onClick={addExperience} className="add-btn">
                      <i className="fas fa-plus"></i>
                      Add Experience
                    </button>
                  </div>

                  <div className="items-list">
                    <h3>Your Experience ({experience.length})</h3>
                    {experience.length === 0 ? (
                      <div className="empty-state">
                        <i className="fas fa-briefcase"></i>
                        <p>No work experience added yet. Add your professional experience above!</p>
                      </div>
                    ) : (
                      <div className="experience-list">
                        {experience.map((exp) => (
                          <div key={exp.id} className="experience-item">
                            <div className="experience-content">
                              <h4>{exp.position} at {exp.company}</h4>
                              <p className="duration">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                              </p>
                              <p className="description">{exp.description}</p>
                            </div>
                            <button 
                              onClick={() => removeExperience(exp.id)} 
                              className="remove-btn"
                              title="Remove Experience"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-cog"></i> Portfolio Settings</h2>
                    <p>Customize your portfolio appearance and privacy settings</p>
                  </div>

                  <div className="settings-form">
                    <div className="form-group">
                      <label>Portfolio Theme</label>
                      <select
                        value={portfolioSettings.theme}
                        onChange={(e) => setPortfolioSettings({ ...portfolioSettings, theme: e.target.value })}
                      >
                        <option value="modern">Modern</option>
                        <option value="classic">Classic</option>
                        <option value="minimal">Minimal</option>
                        <option value="creative">Creative</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Primary Color</label>
                      <input
                        type="color"
                        value={portfolioSettings.primaryColor}
                        onChange={(e) => setPortfolioSettings({ ...portfolioSettings, primaryColor: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={portfolioSettings.isPublic}
                          onChange={(e) => setPortfolioSettings({ ...portfolioSettings, isPublic: e.target.checked })}
                        />
                        <span className="checkmark"></span>
                        Make Portfolio Public
                      </label>
                      <small>When enabled, your portfolio will be visible to everyone with the link</small>
                    </div>

                    <button className="save-btn">
                      <i className="fas fa-save"></i>
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="tab-content">
                <div className="content-card">
                  <div className="card-header">
                    <h2><i className="fas fa-download"></i> Export Portfolio</h2>
                    <p>Download your portfolio in different formats or share it with others</p>
                  </div>

                  <div className="export-options">
                    <div className="export-card">
                      <div className="export-icon">
                        <i className="fas fa-file-pdf"></i>
                      </div>
                      <h3>Export as PDF</h3>
                      <p>Generate a PDF version of your portfolio perfect for printing or sharing</p>
                      <button onClick={exportToPDF} className="export-btn pdf-btn">
                        <i className="fas fa-file-pdf"></i>
                        Download PDF
                      </button>
                    </div>

                    <div className="export-card">
                      <div className="export-icon">
                        <i className="fas fa-code"></i>
                      </div>
                      <h3>Export as HTML</h3>
                      <p>Download a standalone HTML file that you can host anywhere</p>
                      <button onClick={exportToHTML} className="export-btn html-btn">
                        <i className="fas fa-code"></i>
                        Download HTML
                      </button>
                    </div>

                    <div className="export-card">
                      <div className="export-icon">
                        <i className="fas fa-share-alt"></i>
                      </div>
                      <h3>Share Portfolio</h3>
                      <p>Get a shareable link to your live portfolio</p>
                      <button className="export-btn share-btn">
                        <i className="fas fa-link"></i>
                        Get Share Link
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
