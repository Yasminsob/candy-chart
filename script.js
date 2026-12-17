// which group candy belongs to
function getType(candy) {
    if (candy.chocolate) return "Chocolate";
    if (candy.fruity) return "Fruity";
    return "Other";
  }
  
  async function start() {
    // load data
    let response = await fetch("./data.json");
    let candies = await response.json();
  
    // keep one type of candy, turn into x/y
    function getPoints(type) {
      return candies
        .filter((candy) => getType(candy) == type)
        .map((candy) => ({ x: candy.price, y: candy.win, name: candy.name }));
    }
  
    // draw chart
    let chart = new Chart(document.getElementById("myChart"), {
      type: "scatter",
      data: {
        datasets: [
          { label: "Chocolate", data: getPoints("Chocolate"), backgroundColor: "#7b4a2d" },
          { label: "Fruity", data: getPoints("Fruity"), backgroundColor: "#e8437a" },
          { label: "Other", data: getPoints("Other"), backgroundColor: "#2a9d8f" },
        ],
      },
      options: {
        maintainAspectRatio: false,
        pointRadius: 6,
        pointHoverRadius: 9,
        scales: {
          x: { min: 0, max: 100, title: { display: true, text: "Price percentile" } },
          y: { min: 0, max: 100, title: { display: true, text: "Win %" } },
        },
        plugins: {
          title: { display: true, text: "Candy price vs. popularity" },
          tooltip: {
            callbacks: {
              label: (item) => `${item.raw.name}: wins ${item.raw.y}%`,
            },
          },
        },
      },
    });
  
    // buttons
    function showType(type) {
      for (let dataset of chart.data.datasets) {
        if (type == "All" || type == dataset.label) {
          dataset.data = getPoints(dataset.label);
        } else {
          dataset.data = [];
        }
      }
  
      chart.update();
    }
  
    for (let button of document.querySelectorAll("button")) {
      button.addEventListener("click", () => showType(button.innerText));
    }
  }
  
  start();