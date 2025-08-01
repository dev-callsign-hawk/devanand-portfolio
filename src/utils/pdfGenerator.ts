import jsPDF from 'jspdf';

export const generateResumePDF = () => {
  const pdf = new jsPDF();
  
  // Set fonts and basic styling
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(24);
  
  // Header
  pdf.text('DEVANAND K', 105, 20, { align: 'center' });
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text('(+91) 9952636694 | devjosephking@gmail.com', 105, 30, { align: 'center' });
  
  // Education Section
  let yPosition = 50;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('EDUCATION', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text('Amrita Vishwa Vidyapeetham University, Coimbatore', 20, yPosition);
  pdf.setFont('helvetica', 'normal');
  pdf.text('July 2022 - Present', 150, yPosition);
  
  yPosition += 5;
  pdf.text("Master's in Computer Science (DATA SCIENCE)", 20, yPosition);
  yPosition += 5;
  pdf.text('Current CGPA: 8.5', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.text('Karunya Institute of Technology and Sciences, Coimbatore', 20, yPosition);
  pdf.setFont('helvetica', 'normal');
  pdf.text('2017 - 2021', 150, yPosition);
  
  yPosition += 5;
  pdf.text("Bachelor's in Engineering (AEROSPACE Engineering)", 20, yPosition);
  yPosition += 5;
  pdf.text('Overall CGPA: 8.37', 20, yPosition);
  
  // Career Objective
  yPosition += 15;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('CAREER OBJECTIVE', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  const objectiveText = 'I seek to contribute to an organization that offers opportunities for skill enhancement and knowledge sharing, allowing me to grow as a competent engineering professional.';
  const splitObjective = pdf.splitTextToSize(objectiveText, 170);
  pdf.text(splitObjective, 20, yPosition);
  
  // Work Experience
  yPosition += 20;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('WORK EXPERIENCE', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text('Nxtwave', 20, yPosition);
  pdf.setFont('helvetica', 'normal');
  pdf.text('May - current 2024', 150, yPosition);
  
  yPosition += 5;
  pdf.text('Software development faculty Trainee', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.text('Airports Authority of India, Civil Aeronautics', 20, yPosition);
  pdf.setFont('helvetica', 'normal');
  pdf.text('May - June 2022', 150, yPosition);
  
  yPosition += 5;
  pdf.text('Summer Intern', 20, yPosition);
  
  // Technical Strengths
  yPosition += 15;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('TECHNICAL STRENGTHS', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  pdf.text('Programming & Skills:', 20, yPosition);
  pdf.setFont('helvetica', 'normal');
  const skills = 'Python, SQL, Machine learning, Data science, Deep learning, MATLAB';
  const splitSkills = pdf.splitTextToSize(skills, 130);
  pdf.text(splitSkills, 70, yPosition);
  
  // Certifications
  yPosition += 20;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('CERTIFICATIONS', 20, yPosition);
  
  yPosition += 10;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.text('• Introduction to Artificial Intelligence (IBM)', 20, yPosition);
  yPosition += 5;
  pdf.text('• Drone Piloting and Design (Indian Institute of Drones)', 20, yPosition);
  
  // Save the PDF
  pdf.save('Devanand_K_Resume.pdf');
};