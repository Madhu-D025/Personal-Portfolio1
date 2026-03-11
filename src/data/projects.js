// src/data/projects.js

export const PROJECTS_DATA = [
  {
    id: "brochure-management",
    title: "Brochure Management Application",
    description:
      "A full-stack asset management system designed to securely manage and organize digital brochures. Implemented role-based access control with scalable APIs and an interactive React interface to streamline asset handling and improve workflow efficiency.",
    thumbnail:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
    tags: ["Fullstack", "React.js", ".NET Core", "SQL Server", "RBAC"],
    links: {
      github: "https://github.com/Madhu-D025/Brochure_Management_Application_Project",
    }
  },

  {
    id: "invoice-ocr",
    title: "Invoice OCR Extractor",
    description:
      "A Python-based API that automatically extracts structured data from invoices and PDFs using OCR techniques. The system processes scanned documents, identifies key invoice fields, and returns validated JSON outputs for seamless integration with accounting systems.",
    thumbnail:
      "https://images.unsplash.com/photo-1660616246653-e2c57d1077b9?q=80&w=1031",
    tags: ["Fullstack", "Python", "Flask API", "EasyOCR", "REST API"],
    links: {
      // github: "https://github.com/sample-link",
      // live: "https://example.com"
    }
  },

  {
    id: "delta-hire",
    title: "Delta Hire Backend System",
    description:
      "A scalable backend platform built to manage recruitment workflows and candidate hiring processes. Implemented RESTful APIs with secure JWT authentication and optimized SQL queries to improve system performance and reliability.",
    thumbnail:
      "https://images.unsplash.com/photo-1565687981296-535f09db714e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tags: ["Backend", "C#", ".NET Core", "REST APIs", "SQL Server"],
    links: {
      live: "https://deltahire.co.in/#/"
    }
  },

  {
    id: "sach-bio-power",
    title: "SACH BIO POWER Corporate Website",
    description:
      "A modern responsive corporate website developed with React.js and Tailwind CSS. Focused on performance optimization and mobile responsiveness, resulting in improved page load speed and enhanced user engagement.",
    thumbnail:
      "https://images.unsplash.com/photo-1487014679447-9f8336841d58?q=80&w=1005",
    tags: ["Frontend", "React.js", "Tailwind CSS", "JavaScript"],
    links: {
      github: "https://github.com/Madhu-D025/SACH_BIO_POWER_WEBSITE/tree/main/Website-Project",
    }
  },

  {
    id: "udemy-analysis",
    title: "Udemy Courses Data Analysis",
    description:
      "A business intelligence project analyzing Udemy course datasets to uncover trends in revenue, subscribers, and category performance. Built interactive Power BI dashboards and optimized SQL queries for efficient data processing and actionable insights.",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["Data Analysis", "Power BI", "SQL", "Excel", "DAX"],
    links: {
      github: "https://github.com/Madhu-D025/Udemy-Courses-Analysis-Dashboard",
    }
  },

  {
    id: "loan-eligibility",
    title: "Loan Eligibility Prediction",
    description:
      "A machine learning model designed to predict loan approval using customer financial data. Performed exploratory data analysis, feature engineering, and model evaluation to achieve high prediction accuracy and support automated lending decisions.",
    thumbnail:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
    tags: ["Machine Learning", "Python", "Pandas", "NumPy", "Scikit-learn"],
    links: {
      github: "https://github.com/Madhu-D025/Loan-Eligibility-Prediction-using-Machine-Learning",
    }
  }
];

export const PROJECT_FILTERS = [
  "All",
  "Frontend",
  "Backend",
  "Fullstack",
  "Data Analysis",
  "Machine Learning"
];