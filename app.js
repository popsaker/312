   const characters = [
    {
      title: "Hermione Granger",
      character: "https://avatars.mds.yandex.net/i?id=8adb02bed4e640408b26a041cbbd40af_l-5221501-images-thumbs&n=13",
      keywords: "Актёр: Emma Watson | Пол: женский | факультет: Gryffindor | Палочка: dragon heartstring | Живой: да",
      faculty: "Gryffindor"
    },
    {
      title: "Draco Malfoy",
      character: "https://avatars.mds.yandex.net/i?id=f4eacd9c136c6d56e55816c786d996b6_l-5306229-images-thumbs&n=13",
      keywords: "Актёр: Tom Felton | Пол: мужской | факультет: Slytherin | Палочка: unicorn tail-hair | Живой: да",
      faculty: "Slytherin"
    },
    {
      title: "Harry Potter",
      character: "https://images-s.kinorium.com/movie/shot/291850/w1500_41558291.jpg",
      keywords: "Актёр: Daniel Radcliffe | Пол: мужской | факультет: Gryffindor | Палочка: phoenix feather | Живой: да",
      faculty: "Gryffindor"
    },
    {
      title: "Ron Weasley",
      character: "https://avatars.mds.yandex.net/i?id=2d268288c95b733944cd800f8cda1d54a6d1e099-9229617-images-thumbs&n=13",
      keywords: "Актёр: Rupert Grint | Пол: мужской | факультет: Gryffindor | Палочка: unicorn tail-hair | Живой: да",
      faculty: "Gryffindor"
    },
    {
      title: "Luna Lovegood",
      character: "https://avatars.mds.yandex.net/i?id=8b712203cd1448044468669eadb8b819dd32870c-4488220-images-thumbs&n=13",
      keywords: "Актёр: Evanna Lynch | Пол: женский | факультет: Ravenclaw | Палочка: unknown | Живой: да",
      faculty: "Ravenclaw"
    },
    {
      title: "Cedric Diggory",
      character: "https://avatars.mds.yandex.net/i?id=995d21f4a185781e6c21172f9b751298_l-5384958-images-thumbs&n=13",
      keywords: "Актёр: Robert Pattinson | Пол: мужской | факультет: Hufflepuff | Палочка: unicorn tail-hair | Живой: нет",
      faculty: "Hufflepuff"
    },
    {
      title: "Severus Snape",
      character: "https://avatars.mds.yandex.net/i?id=0a1cee74d1f6e19fcfafba1c355d87cb_l-10289922-images-thumbs&n=13",
      keywords: "Актёр: Alan Rickman | Пол: мужской | факультет: Slytherin | Палочка: unknown | Живой: нет",
      faculty: "Slytherin"
    },
    {
      title: "Cho Chang",
      character: "https://avatars.mds.yandex.net/i?id=2adf2966674327e98bce9692eb4b70a9_l-4365707-images-thumbs&n=13",
      keywords: "Актёр: Katie Leung | Пол: женский | факультет: Ravenclaw | Палочка: unknown | Живой: да",
      faculty: "Ravenclaw"
    }
  ];
  
  
  const input   = document.querySelector('input');
  const school  = document.querySelector('select');
  const cardbox = document.querySelector('.cardbox');
  
  const maxCount = 20;
  

  printCharacters(characters);
  
  function printCharacters(characters) {
  
      if (!characters.length) {
          cardbox.innerHTML = '<p class="empty">Ничего не найдено</p>';
          return;
      }
  
      cardbox.innerHTML = '';
  
      for (let i = 0; i < maxCount && i < characters.length; i++) {
          cardbox.innerHTML +=
          `
              <div class="card">
                  <div class="card-image">
                      <img src="${characters[i].character}" alt="${characters[i].title}">
                  </div>
                  <p class="card-title">${characters[i].title}</p>
                  <p class="card-desc">${characters[i].keywords.split(" | ").map(s => `<span>${s.split(":")[0]}:</span>${s.split(":")[1]}`).join("<br>")}</p>
              </div>
          `;
      }
  }
  
  
  function filterCharacters() {
      const value = input.value.toLowerCase().trim();
      const faculty = school.value;
  
      let newCharacters = [];
  
      characters.forEach((item) => {
          const matchesText = item.title.toLowerCase().includes(value)
                           || item.keywords.toLowerCase().includes(value);
  
          const matchesHouse = !faculty || item.faculty === faculty;
  
          if (matchesText && matchesHouse) {
              newCharacters.push(item);
          }
      });
  
      printCharacters(newCharacters);
  }
  
  
  input.oninput    = filterCharacters;
  school.onchange  = filterCharacters;