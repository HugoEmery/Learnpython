// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Elementos da DOM
    const chaptersList = document.getElementById('chapters-list');
    const addChapterBtn = document.getElementById('add-chapter-btn');
    const addChapterModal = document.getElementById('add-chapter-modal');
    const cancelChapterBtn = document.getElementById('cancel-chapter-btn');
    const chapterForm = document.getElementById('chapter-form');
    const progressElement = document.getElementById('progress');
    
    // Carregar capítulos do localStorage
    let chapters = JSON.parse(localStorage.getItem('pythonChapters')) || [];
    
    // Inicializar a página
    renderChapters();
    updateProgress();
    
    // Event Listeners
    addChapterBtn.addEventListener('click', function() {
        addChapterModal.style.display = 'flex';
    });
    
    cancelChapterBtn.addEventListener('click', function() {
        addChapterModal.style.display = 'none';
        chapterForm.reset();
    });
    
    chapterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('chapter-title').value;
        const description = document.getElementById('chapter-description').value;
        const date = document.getElementById('chapter-date').value;
        
        const newChapter = {
            id: Date.now(), // ID único baseado no timestamp
            title,
            description,
            date,
            completed: false
        };
        
        chapters.push(newChapter);
        saveChapters();
        renderChapters();
        updateProgress();
        
        addChapterModal.style.display = 'none';
        chapterForm.reset();
    });
    
    // Fechar modal clicando fora dele
    window.addEventListener('click', function(e) {
        if (e.target === addChapterModal) {
            addChapterModal.style.display = 'none';
        }
    });
    
    // Funções
    function renderChapters() {
        if (chapters.length === 0) {
            chaptersList.innerHTML = `
                <div class="empty-state">
                    <p>Nenhum capítulo adicionado ainda.</p>
                    <p>Comece adicionando seu primeiro capítulo de estudo!</p>
                </div>
            `;
            return;
        }
        
        // Ordenar capítulos por data (mais recente primeiro)
        chapters.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let chaptersHTML = '';
        
        chapters.forEach(chapter => {
            const formattedDate = formatDate(chapter.date);
            
            chaptersHTML += `
                <div class="chapter-item" data-id="${chapter.id}">
                    <div class="chapter-info">
                        <h3>${chapter.title}</h3>
                        <p>${chapter.description}</p>
                        <span class="chapter-date">Estudado em: ${formattedDate}</span>
                    </div>
                    <div class="chapter-actions">
                        <button class="chapter-btn btn-study" onclick="studyChapter(${chapter.id})">Estudar</button>
                        <button class="chapter-btn btn-edit" onclick="editChapter(${chapter.id})">Editar</button>
                        <button class="chapter-btn btn-delete" onclick="deleteChapter(${chapter.id})">Excluir</button>
                    </div>
                </div>
            `;
        });
        
        chaptersList.innerHTML = chaptersHTML;
    }
    
    function formatDate(dateString) {
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('pt-BR', options);
    }
    
    function saveChapters() {
        localStorage.setItem('pythonChapters', JSON.stringify(chapters));
    }
    
    function updateProgress() {
        if (chapters.length === 0) {
            progressElement.textContent = '0';
            return;
        }
        
        const completedChapters = chapters.filter(chapter => chapter.completed).length;
        const progressPercentage = Math.round((completedChapters / chapters.length) * 100);
        
        progressElement.textContent = progressPercentage;
    }
    
    // Funções globais para os botões
    window.studyChapter = function(id) {
        const chapter = chapters.find(ch => ch.id === id);
        if (chapter) {
            alert(`Iniciando estudo: ${chapter.title}`);
            // Aqui você pode redirecionar para a página do capítulo
            // window.location.href = `capitulo-${id}.html`;
        }
    };
    
    window.editChapter = function(id) {
        const chapter = chapters.find(ch => ch.id === id);
        if (chapter) {
            document.getElementById('chapter-title').value = chapter.title;
            document.getElementById('chapter-description').value = chapter.description;
            document.getElementById('chapter-date').value = chapter.date;
            
            // Remover o capítulo antigo
            chapters = chapters.filter(ch => ch.id !== id);
            
            addChapterModal.style.display = 'flex';
        }
    };
    
    window.deleteChapter = function(id) {
        if (confirm('Tem certeza que deseja excluir este capítulo?')) {
            chapters = chapters.filter(ch => ch.id !== id);
            saveChapters();
            renderChapters();
            updateProgress();
        }
    };
});