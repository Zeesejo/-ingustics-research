// Report data
const reportData = {
  models_performance: [
    {"model": "GPT-4", "accuracy": 75.4, "category": "Large Language Model"},
    {"model": "XLM (MLM+TLM)", "accuracy": 75.1, "category": "Supervised XLM"},
    {"model": "Translation Baseline", "accuracy": 74.2, "category": "Translation Method"},
    {"model": "XLM (MLM-only)", "accuracy": 71.5, "category": "Unsupervised XLM"},
    {"model": "mT0-13B", "accuracy": 57.9, "category": "Multilingual LLM"},
    {"model": "Aya-13B", "accuracy": 57.1, "category": "Multilingual LLM"}
  ],
  language_distribution: {
    "high_resource": {"percentage": 2.5, "speakers": "~2 billion"},
    "medium_resource": {"percentage": 9.12, "speakers": "~1.5 billion"},
    "low_resource": {"percentage": 88.38, "speakers": "~1+ billion"}
  },
  challenges_data: [
    {"challenge": "Data Imbalance", "effectiveness": "Moderate", "category": "Data & Resources"},
    {"challenge": "Cross-lingual Transfer", "effectiveness": "Good", "category": "Technical"},
    {"challenge": "Low-Resource Support", "effectiveness": "Limited", "category": "Data & Resources"},
    {"challenge": "Cultural Bias", "effectiveness": "Emerging", "category": "Cultural"},
    {"challenge": "Tokenization Issues", "effectiveness": "Good", "category": "Technical"},
    {"challenge": "Evaluation Gaps", "effectiveness": "Limited", "category": "Evaluation"}
  ]
};

// Litends brand colors for charts
const chartColors = ['#8B5FBF', '#00BCD4', '#A478D1', '#33C9DC', '#6B4A94', '#0097A7', '#B4413C', '#5D878F', '#D2BA4C', '#964325'];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  initializeScrollProgress();
  initializeSmoothScrolling();
  initializeTableOfContents();
  initializeExpandableSections();
  initializeCharts();
  initializeIntersectionObserver();
  initializeHoverEffects();
}

// Progress Bar Functionality
function initializeScrollProgress() {
  const progressFill = document.querySelector('.progress-fill');
  
  function updateProgressBar() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTop = window.scrollY;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    
    progressFill.style.width = `${Math.min(scrollPercentage, 100)}%`;
  }
  
  window.addEventListener('scroll', updateProgressBar);
  updateProgressBar(); // Initial call
}

// Smooth Scrolling Navigation
function initializeSmoothScrolling() {
  const tocLinks = document.querySelectorAll('.toc-link');
  
  tocLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 120; // Account for sticky nav
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        
        // Update active link
        updateActiveLink(this);
      }
    });
  });
}

// Table of Contents Active State
function initializeTableOfContents() {
  const sections = document.querySelectorAll('.report-section');
  const tocLinks = document.querySelectorAll('.toc-link');
  
  function updateActiveLink(activeLink) {
    tocLinks.forEach(link => link.classList.remove('active'));
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
  
  // Set initial active state
  if (tocLinks.length > 0) {
    tocLinks[0].classList.add('active');
  }
  
  window.updateActiveLink = updateActiveLink; // Make it globally accessible
}

// Intersection Observer for Active Navigation
function initializeIntersectionObserver() {
  const sections = document.querySelectorAll('.report-section');
  const tocLinks = document.querySelectorAll('.toc-link');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeLink = document.querySelector(`.toc-link[href="#${entry.target.id}"]`);
        updateActiveLink(activeLink);
      }
    });
  }, observerOptions);
  
  sections.forEach(section => {
    observer.observe(section);
  });
}

// Expandable Sections - Fixed Implementation
function initializeExpandableSections() {
  const expandButtons = document.querySelectorAll('.expand-btn');
  
  expandButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const content = this.nextElementSibling;
      const icon = this.querySelector('.expand-icon');
      
      if (!content || !icon) return;
      
      // Toggle expanded state
      const isExpanded = content.classList.contains('expanded');
      
      if (isExpanded) {
        // Collapse
        content.classList.remove('expanded');
        icon.classList.remove('rotated');
        icon.textContent = '+';
        content.style.maxHeight = '0';
        content.style.paddingTop = '0';
        content.style.paddingBottom = '0';
      } else {
        // Expand
        content.classList.add('expanded');
        icon.classList.add('rotated');
        icon.textContent = '−';
        
        // Calculate and set the max height
        const scrollHeight = content.scrollHeight;
        content.style.maxHeight = scrollHeight + 'px';
        content.style.paddingTop = 'var(--space-16)';
        content.style.paddingBottom = 'var(--space-16)';
        
        // After transition, set to auto to handle dynamic content
        setTimeout(() => {
          if (content.classList.contains('expanded')) {
            content.style.maxHeight = 'none';
          }
        }, 300);
      }
    });
  });
}

// Chart Initialization
function initializeCharts() {
  // Add a small delay to ensure DOM is fully ready
  setTimeout(() => {
    initializePerformanceChart();
    initializeResourceDistributionChart();
  }, 100);
}

// Performance Chart
function initializePerformanceChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;
  
  const data = reportData.models_performance;
  
  const categories = [...new Set(data.map(item => item.category))];
  const categoryColors = {};
  categories.forEach((category, index) => {
    categoryColors[category] = chartColors[index % chartColors.length];
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(item => item.model),
      datasets: [{
        label: 'Accuracy (%)',
        data: data.map(item => item.accuracy),
        backgroundColor: data.map(item => categoryColors[item.category]),
        borderColor: data.map(item => categoryColors[item.category]),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#8B5FBF',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            afterLabel: function(context) {
              const item = data[context.dataIndex];
              return `Category: ${item.category}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 80,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          },
          grid: {
            color: 'rgba(139, 95, 191, 0.1)'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45
          },
          grid: {
            display: false
          }
        }
      },
      animation: {
        duration: 1500,
        easing: 'easeOutQuart'
      }
    }
  });
}

// Resource Distribution Chart
function initializeResourceDistributionChart() {
  const ctx = document.getElementById('resourceChart');
  if (!ctx) return;
  
  const data = reportData.language_distribution;
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['High-Resource (2.5%)', 'Medium-Resource (9.12%)', 'Low-Resource (88.38%)'],
      datasets: [{
        data: [data.high_resource.percentage, data.medium_resource.percentage, data.low_resource.percentage],
        backgroundColor: [chartColors[0], chartColors[1], chartColors[2]],
        borderColor: '#fff',
        borderWidth: 3,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#8B5FBF',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            afterLabel: function(context) {
              const speakers = Object.values(data)[context.dataIndex].speakers;
              return `Speakers: ${speakers}`;
            }
          }
        }
      },
      cutout: '60%',
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1500,
        easing: 'easeOutQuart'
      }
    }
  });
}

// Hover Effects and Interactions
function initializeHoverEffects() {
  // Add hover effects to cards
  const cards = document.querySelectorAll('.finding-card, .component-card, .challenge-card, .direction-card, .recommendation');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = this.style.transform || 'translateY(-4px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
  
  // Add smooth transitions to table rows
  const tableRows = document.querySelectorAll('.data-table tr');
  tableRows.forEach(row => {
    row.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.2s ease';
    });
  });
  
  // Add interactive timeline markers
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.addEventListener('mouseenter', function() {
      const marker = this.querySelector('.timeline-marker');
      marker.style.transform = 'scale(1.2)';
      marker.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
      const marker = this.querySelector('.timeline-marker');
      marker.style.transform = 'scale(1)';
    });
  });
}

// Utility Functions
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction() {
    const context = this;
    const args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Performance optimization for scroll events
const optimizedScrollHandler = debounce(function() {
  // Any additional scroll-based functionality can be added here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
  const tocLinks = document.querySelectorAll('.toc-link');
  const activeLink = document.querySelector('.toc-link.active');
  
  if (!activeLink) return;
  
  const currentIndex = Array.from(tocLinks).indexOf(activeLink);
  let nextIndex;
  
  switch(e.key) {
    case 'ArrowDown':
      e.preventDefault();
      nextIndex = Math.min(currentIndex + 1, tocLinks.length - 1);
      tocLinks[nextIndex].click();
      break;
    case 'ArrowUp':
      e.preventDefault();
      nextIndex = Math.max(currentIndex - 1, 0);
      tocLinks[nextIndex].click();
      break;
  }
});

// Print functionality
function initializePrintSupport() {
  // Expand all sections before printing
  window.addEventListener('beforeprint', function() {
    const expandableContents = document.querySelectorAll('.expandable-content');
    expandableContents.forEach(content => {
      content.classList.add('expanded');
      content.style.maxHeight = 'none';
    });
  });
}

// Add print support
initializePrintSupport();

// Add fade-in animation for sections as they come into view
function initializeFadeInAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };
  
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Add initial styles and observe elements
  const animatedElements = document.querySelectorAll('.report-section, .finding-card, .component-card, .challenge-card, .direction-card');
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(element);
  });
}

// Initialize fade-in animations after a short delay
setTimeout(initializeFadeInAnimations, 100);

// Export functions for potential external use
window.ReportApp = {
  updateActiveLink,
  initializeCharts,
  reportData
};