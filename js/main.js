/**
 * VGVS Research Portal - Main Logic
 * Handles research uploads and listing display using LocalStorage.
 */

// Keys for LocalStorage
const STORAGE_KEY = 'vgvs_researches';

// Mock Data to populate if empty (for "Supirima" demonstration)
const MOCK_DATA = [
    {
        id: '1',
        title: 'Quantum Computing Algorithms in Cryptography',
        author: 'Dr. A. Perera',
        category: 'Computer Science',
        date: '2025-11-15',
        abstract: 'This paper explores the impact of quantum algorithms on modern cryptographic standards, proposing new post-quantum encryption methods for secure data transmission.',
        fileName: 'quantum_crypto_2025.pdf'
    },
    {
        id: '2',
        title: 'Sustainable Energy Solutions for Tropical Climates',
        author: 'Eng. S. Silva',
        category: 'Engineering',
        date: '2025-12-01',
        abstract: 'An in-depth analysis of solar panel efficiency in high-humidity environments, with case studies from Sri Lanka and Southeast Asia.',
        fileName: 'solar_tropical.pdf'
    },
    {
        id: '3',
        title: 'Neuroplasticity and Machine Learning Models',
        author: 'Prof. K. Fernando',
        category: 'Biology',
        date: '2026-01-10',
        abstract: 'Bridging the gap between biological neural networks and artificial intelligence. We demonstrate how brain plasticity can inspire more adaptive AI architectures.',
        fileName: 'neuro_ml.pdf'
    },
     {
        id: '4',
        title: 'The Future of Social interactions in VR',
        author: 'Ms. T. Jayawardena',
        category: 'Social Sciences',
        date: '2026-02-05',
        abstract: 'Investigating the psychological effects of prolonged exposure to virtual reality environments on social behavior and empathy.',
        fileName: 'vr_social.pdf'
    }
];

// Utility to get researches
function getResearches() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        // Initialize with mock data if empty
        localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
        return MOCK_DATA;
    }
    return JSON.parse(data);
}

// Utility to save a research
function saveResearch(research) {
    const researches = getResearches();
    researches.unshift(research); // Add to top
    localStorage.setItem(STORAGE_KEY, JSON.stringify(researches));
}

// Handle Upload Form
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get values
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;
        const category = document.getElementById('category').value;
        const date = document.getElementById('date').value;
        const abstract = document.getElementById('abstract').value;
        const fileInput = document.getElementById('file-upload');
        const fileName = fileInput.files[0] ? fileInput.files[0].name : 'untitled.pdf';

        const newResearch = {
            id: Date.now().toString(),
            title,
            author,
            category,
            date,
            abstract,
            fileName
        };

        // Simulate network delay for "uploading" effect
        const submitBtn = uploadForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Uploading...`;
        submitBtn.disabled = true;

        setTimeout(() => {
            saveResearch(newResearch);
            
            // Show toast
            const toast = document.getElementById('toast');
            toast.classList.remove('opacity-0', 'translate-y-20');
            
            // Reset form
            uploadForm.reset();
            document.getElementById('filename').classList.add('hidden');
            
            // Reset button
            submitBtn.innerHTML = 'Uploaded!';
            submitBtn.classList.add('bg-green-600', 'hover:bg-green-700');
            submitBtn.classList.remove('bg-blue-600', 'hover:bg-blue-700');

            setTimeout(() => {
                 window.location.href = 'browse.html';
            }, 1000); // Redirect after 1s
            
        }, 1500); // 1.5s fake upload time
    });
}

// Handle Display on Browse Page
function displayResearch() {
    const grid = document.getElementById('researchGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (!grid) return; // Not on browse page

    const researches = getResearches();

    if (researches.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    grid.innerHTML = '';
    researches.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'research-card group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up flex flex-col h-full';
        card.style.animationDelay = `${index * 100}ms`;
        
        // Dynamic Icon based on category (simple logic)
        let iconColor = 'text-blue-500 bg-blue-50';
        if (item.category === 'Biology') iconColor = 'text-green-500 bg-green-50';
        if (item.category === 'Physics') iconColor = 'text-purple-500 bg-purple-50';
        if (item.category === 'Social Sciences') iconColor = 'text-orange-500 bg-orange-50';

        card.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div class="p-3 rounded-xl ${iconColor}">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                </div>
                <span class="text-xs font-semibold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">${item.category}</span>
            </div>
            
            <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">${item.title}</h3>
            
            <div class="flex items-center text-sm text-gray-500 mb-4">
                <svg class="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                <span class="author-name mr-4">${item.author}</span>
                <span class="text-gray-300">|</span>
                <svg class="w-4 h-4 ml-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span class="text-gray-400">${item.date}</span>
            </div>
            
            <p class="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                ${item.abstract}
            </p>
            
            <div class="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between">
                <button class="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center group/btn transition-colors">
                    Read Paper 
                    <svg class="w-4 h-4 ml-1 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </button>
                <a href="#" class="text-gray-400 hover:text-gray-600" title="Download ${item.fileName}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12"></path></svg>
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}
