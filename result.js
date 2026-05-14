// ambil data dari URL
const params = new URLSearchParams(window.location.search);

const user = {
  concentration: params.get("concentration"),
  gender: params.get("gender"),
  scent: params.getAll("scent")
};

const container = document.getElementById("resultContainer");

fetch("hasilparfum.json")
  .then(res => res.json())
  .then(data => {

    let scored = data.map(item => {

      let score = 0;

      // cek concentration
      if (
        user.concentration &&
        item[`concentration_${user.concentration}`]
      ) score++;

      // cek gender
      if (
        user.gender &&
        item[`department_${user.gender}`]
      ) score++;

      // cek scent
      user.scent.forEach(s => {
        if (item[`scents_${s}`]) score++;
      });

      return { ...item, score };
    });

    // urutkan skor tertinggi
scored.sort((a, b) => b.score - a.score);

const item = scored[0];

const descriptions = {
  "Warm Sweet Feminine":
    "This combination creates a “heavy”, long-lasting, and warm scent.",

  "Fresh Sensual Sweet":
    "Provides a sensual touch that remains soft/sweet on the skin.",
  
    "Maskulin Strong":
    "A classic blend for a clean yet bold men's scent.",

    "Romantic Classic":
    "It provides a timeless, deep, and storytelling scent, like classic perfumes of old."
  };

// ambil definisi, kalau tidak ada tampilkan default
const description =
  descriptions[item.cluster_label] ||
  "A profile that reflects your unique scent preference.";

container.innerHTML = `
  <div class="card">
    <h3>${item.cluster_label}</h3>
    <p>${description}</p>
  </div>
`;
  });