// Light/Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const body = document.body;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// Modal-based Content Editing
const modal = document.getElementById('edit-modal');
const modalTitle = document.getElementById('modal-title');
const modalEditor = document.getElementById('modal-editor');
const closeModal = document.getElementById('close-modal');
const saveChanges = document.getElementById('save-changes');
const doneEditing = document.getElementById('done-editing');
const cancelChanges = document.getElementById('cancel-changes');
const editButtons = document.querySelectorAll('.edit-btn');

let currentSection = '';
let originalContent = '';

// Add event
editButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentSection = btn.getAttribute('data-section');
    openEditModal(currentSection);
  });
});

function openEditModal(section) {
  const sectionData = getSectionContent(section);
  modalTitle.textContent = `Edit ${sectionData.title}`;
  modalEditor.innerHTML = sectionData.content;
  originalContent = sectionData.content;
  modal.style.display = 'block';
  modalEditor.focus();
}

function getSectionContent(section) {
  switch(section) {
    case 'hero':
      return {
        title: 'Hero Section',
        content: `I'm a student from Caraga State University, currently studying Bachelor of Science in Information Technology.`
      };
    case 'about':
      return {
        title: 'About Me',
        content: `<p>I am 20 years old. Currently living in P-3, Ampayon, Butuan City. But, my hometown is in Bayugan City. I am currently in a relationship with my loving girlfriend. I studied programming when I was in grade 9 at my Junior High School days, I enjoyed HTML/CSS when I was 15 years old, and now decided to study programming in college. A Junior in Caraga State University, chose Bachelor of Science in Informations Technology as my course.</p>
<p>I am not a fast learner, but I can apply what I have learned in my previous studies. I am a hardworking person, and I am a team player. Also, I have a lot of hobbies and interests. I really am passionate about programming and I want to have the time to learn more and be more diligent when it comes to programming.</p>`
      };
    case 'interests':
      return {
        title: 'Interests',
        content: `<h3>Basketball</h3>
<p>I have loved playing basketball since I was a kid, I have learned basketball from my father. I continually loved playing until i got injured. But, I could still play but not much as before.</p>
<p>Got into a Division Meet in my Elementary Days.</p>

<h3>Games</h3>
<p>I got hooked playing online games when I was 9 years old. And I still do as of today, I'm a player for MASTS this year, but unfortunately CSU decided to cancel the team because of a short budget.</p>
<p>Been playing online games for 16 years now. I play Mobile Legends, Valorant, COD:M, and more.</p>

<h3>Art</h3>
<p>Art has been a hobby of mine, just to pass boredom before. But, it's also the reason why I keep myself focused and occupied to find peace and calm myself down.</p>
<p>More like a relaxation and stress relief for me and disconnect from the world.</p>

<h3>Programming</h3>
<p>Of course, I love programming. I've been more curious when I was in high school, knowing that programming is deep and has a lot to learn. And I wanna explore and know what exactly programming is.</p>
<p>Programming is similar to art, where I can feel relaxed but whenever there is no bug involved.</p>`
      };
    case 'skills':
      return {
        title: 'Skills',
        content: `<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript</li>
<li>Python</li>
<li>Java</li>
<li>C</li>
</ul>`
      };
    case 'contact':
      return {
        title: 'Contact',
        content: `<p>Feel free to reach out to me through any of these platforms:</p>
<p><strong>GitHub:</strong> https://github.com/krazyhated</p>
<p><strong>Instagram:</strong> https://www.instagram.com/myb.eian/</p>
<p><strong>Email:</strong> eianaguilar.2004@gmail.com</p>
<p><strong>Facebook:</strong> https://www.facebook.com/myb.eian</p>`
      };
    default:
      return { title: 'Content', content: '' };
  }
}

function updateSectionContent(section, content) {
  switch(section) {
    case 'hero':
      const heroContent = document.querySelector('.hero-content');
      const heroParagraph = heroContent.querySelector('p');
      if (heroParagraph) {
        heroParagraph.innerHTML = content;
      }
      break;
    case 'about':
      const aboutContent = document.getElementById('about-content');
      aboutContent.innerHTML = content;
      break;
    case 'interests':
      // For interests, we'll update the project content
      const projects = document.querySelectorAll('.project-content');
      const interestContent = content.split('<h3>').slice(1);
      projects.forEach((project, index) => {
        if (interestContent[index]) {
          const title = interestContent[index].split('</h3>')[0];
          const description = interestContent[index].split('</h3>')[1];
          project.innerHTML = `<h3>${title}</h3>${description}`;
        }
      });
      break;
    case 'skills':
      const skillsList = document.querySelector('.skills-list');
      skillsList.innerHTML = content;
      break;
    case 'contact':
      const contactInfo = document.querySelector('.contact-info');
      contactInfo.innerHTML = content;
      break;
  }
}

// Modal event listeners
closeModal.addEventListener('click', closeEditModal);
cancelChanges.addEventListener('click', closeEditModal);
doneEditing.addEventListener('click', closeEditModal);
saveChanges.addEventListener('click', saveModalChanges);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeEditModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.style.display === 'block') {
    closeEditModal();
  }
});

function closeEditModal() {
  modal.style.display = 'none';
  modalEditor.innerHTML = '';
}

function saveModalChanges() {
  const newContent = modalEditor.innerHTML;
  updateSectionContent(currentSection, newContent);
  localStorage.setItem(`${currentSection}Content`, newContent);
  showSaveNotification();
  // Keep modal open for multiple edits
}

function showSaveNotification() {
  const notification = document.createElement('div');
  notification.textContent = 'Changes saved!';
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--brand);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: var(--shadow);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Load saved content
window.addEventListener('load', () => {
  const sections = ['hero', 'about', 'interests', 'skills', 'contact'];
  sections.forEach(section => {
    const savedContent = localStorage.getItem(`${section}Content`);
    if (savedContent) {
      updateSectionContent(section, savedContent);
    }
  });
});

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
