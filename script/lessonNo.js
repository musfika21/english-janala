// Button lesson number API-1
function loadLessons(){
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLessons(data.data))
}

function displayLessons(lessons){
    const lessonContainer = document.getElementById('lesson-container');
    
    for(let lesson of lessons){

        const lsn = document.createElement('div')
        lsn.innerHTML = `
        <button onclick = "loadLevels('${lesson.level_no}')" class="lesson-btn btn text-[#422AD5] bg-white border-[#422AD5] hover:text-white hover:bg-[#422AD5] hover:shadow-lg transition duration-300"><i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}</button>
        `
        lessonContainer.append(lsn)
    }
    activateLessonButtons();
}


// Function to activate lesson buttons
function activateLessonButtons() {
    const lessonButtons = document.querySelectorAll('.lesson-btn');
    lessonButtons.forEach(button => {
        button.addEventListener("click", function () {
            lessonButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");
        });
    });
}



// words info after click on the lesson buttons API-2
const loadLevels = async (levelNo) =>{
    const response = await fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`)
    
    const data = await response.json();
    displayLevels(data.data)
}

const displayLevels = (levels) => {
    
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = "";
    if(levels.length<1){
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="flex flex-col justify-center items-center gap-8 py-10">
            <img src="assets/alert-error.png" alt="alert error">
            <p class="font-[hind-siliguri] text-sm text-[#56565fac]">এই <span class="font-[poppins]">Lesson</span> এ এখনো কোন <span class="font-[poppins]">Vocabulary</span> যুক্ত করা হয়নি।</p>
            <p class="font-[hind-siliguri] text-4xl">নেক্সট <span class="font-[poppins]">Lesson</span> এ যান</p>
        </div>
        `
        levelContainer.classList.remove("grid", "grid-cols-3", "gap-5")
        levelContainer.appendChild(div)
    }
    
    
    levels.slice(0,6).forEach((level) => {
        const lvl = document.createElement('div');
        lvl.innerHTML = `
        <div class="bg-white px-6 py-3 rounded-2xl hover:shadow-lg">
                    <!-- contents -->
                    <div class="py-10">
                        <h3 class="text-center text-2xl font-bold mb-2">${level.word}</h3>
                        <p class="text-center text-[14px] font-medium mb-2">Meaning/Pronunciation</p>
                        <p class="text-center text-[#18181B90] font-semibold text-base"><span>${level.meaning}</span>/<span>${level.pronunciation}</span></p>
                    </div>
                    <!-- icons -->
                    <div class="flex justify-between px-4 py-2">
                        <i  onclick="my_modal_1.showModal()" class="fa-solid fa-circle-info btn border-none text-[#374957] bg-[#1a91ff10] text-sm p-3 rounded-md cursor-pointer"></i>
                        <i class="fa-solid fa-volume-high btn border-none text-[#374957] bg-[#1a91ff10] text-[13px] p-3 rounded-md cursor-pointer"></i>
                    </div>
                </div>
        `
        levelContainer.classList.add("grid", "grid-cols-3", "gap-5")
        levelContainer.appendChild(lvl);
    });
    
}



// word details after click on the info icon using modal
function loadWords(id){
        fetch(`https://openapi.programming-hero.com/api/word/`)
        .then(res => res.json())
        .then(data => console.log(data))
}


loadLessons();
loadWords();