// MOBILE MENU
      const mobileMenu = document.getElementById("mobileMenu");
      const menuBtn = document.getElementById("menuBtn");
      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });

      // POPUP
      const popup = document.getElementById("popup");
      const popupMessage = document.getElementById("popupMessage");
      function showPopup(message) {
        popupMessage.textContent = message;
        popup.style.display = "flex";
      }
      function closePopup() {
        popup.style.display = "none";
      }

      // ---- DYNAMIC DATA ----
      let sales = JSON.parse(localStorage.getItem("salesData")) || [];
      let expenses = JSON.parse(localStorage.getItem("expensesData")) || [];

      // Make sure data is numeric
      sales = sales.map(n => parseFloat(n) || 0);
      expenses = expenses.map(n => parseFloat(n) || 0);

      const totalSales = sales.reduce((a, b) => a + b, 0);
      const totalExpenses = expenses.reduce((a, b) => a + b, 0);
      const profit = totalSales - totalExpenses;

      // Update summary cards
      document.getElementById("salesAmount").textContent = "₦" + totalSales.toLocaleString();
      document.getElementById("expensesAmount").textContent = "₦" + totalExpenses.toLocaleString();
      document.getElementById("profitAmount").textContent = "₦" + profit.toLocaleString();

      // PIE CHART: Profit vs Expenses
      new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
          labels: ["Profit", "Expenses"],
          datasets: [{
            data: [profit > 0 ? profit : 0, totalExpenses],
            backgroundColor: ["#2606D2", "#FF3B30"]
          }]
        },
        options: {
          responsive: true,
          plugins: {
            tooltip: {
              callbacks: {
                label: function(context) {
                  return context.label + ": ₦" + context.raw.toLocaleString();
                }
              }
            }
          }
        }
      });

      // SALES TREND
      new Chart(document.getElementById("salesChart"), {
        type: "line",
        data: {
          labels: sales.map((_, i) => "Day " + (i + 1)),
          datasets: [{
            label: "Sales",
            data: sales,
            borderColor: "#2606D2",
            backgroundColor: "#2606D2",
            tension: 0.3,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true }
          }
        }
      });

      // EXPENSES TREND
      new Chart(document.getElementById("expensesChart"), {
        type: "line",
        data: {
          labels: expenses.map((_, i) => "Day " + (i + 1)),
          datasets: [{
            label: "Expenses",
            data: expenses,
            borderColor: "#FF3B30",
            backgroundColor: "#FF3B30",
            tension: 0.3,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true }
          }
        }
      });