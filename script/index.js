const loadlessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLessons(json.data));
};

const loadlevelword = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displaylevelword(data.data));
};

const displaylevelword = (words) => {
  const wordcontainer = document.getElementById("word-container");
  wordcontainer.innerHTML = "";

// {
//     "id": 82,
//     "level": 1,
//     "word": "Car",
//     "meaning": "গাড়ি",
//     "pronunciation": "কার"
// }

  words.forEach((word) => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = ` <div class="bg-white rounded-xl shadow-sm py-15 px-5 text-center space-y-4">
        <h2 class="text-2xl font-bold">${word.word}</h2>
        <p class="font-semibold">meaning / pronounciation</p>
        <div class=" font-bangla text-2xl font-bold">"${word.meaning} / ${word.pronunciation}"</div>
        <div class="flex justify-between text-center">
          <button class="btn "><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn "><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>`;
    wordcontainer.appendChild(card);
  });
};

const displayLessons = (lessons) => {
  // 1 get the container and empty it
  const levelcontainer = document.getElementById("level-container");
  levelcontainer.innerHTML = "";

  // 2 get into every lesson
  for (let lesson of lessons) {
    // 3 create a div for each lesson
    console.log(lesson);
    const btndiv = document.createElement("div");
    btndiv.innerHTML = `
                <button onclick="loadlevelword(${lesson.level_no})" class="btn btn-outline-primary  mb-3">
                <i class="fa-solid fa-feather"></i>lesson - ${lesson.level_no}
                
                </button>
                  `;
    //   4 append into container
    levelcontainer.appendChild(btndiv);
  }
};

loadlessons();
