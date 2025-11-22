// MOBILE MENU TOGGLE
      const menuBtn = document.getElementById("menuBtn");
      const mobileMenu = document.getElementById("mobileMenu");

      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });

      // ALERT POPUP (REUSABLE)
      function showAlert(message, type = "success") {
        const alert = document.createElement("div");
        alert.className = 
          "fixed top-5 right-5 px-4 py-3 rounded-xl shadow-lg text-white text-sm " + 
          (type === "success" ? "bg-green-600" : "bg-red-600");

        alert.textContent = message;
        document.body.appendChild(alert);

        setTimeout(() => alert.remove(), 2000);
      }

      // EXPENSE FORM HANDLING
      const form = document.getElementById("expenseForm");
      const expenseList = document.getElementById("expenseList");

      form.addEventListener("submit", (e) => {
        e.preventDefault();

        const desc = document.getElementById("desc").value.trim();
        const amount = document.getElementById("amount").value.trim();
        const category = document.getElementById("category").value;
        const date = document.getElementById("date").value;

        if (!desc || !amount || !category || !date) {
          showAlert("Please fill all fields", "error");
          return;
        }

        // Create new expense entry
        const item = document.createElement("div");
        item.className = "p-3 border rounded-xl flex justify-between";

        item.innerHTML = `
          <div>
            <p class="font-medium">${desc}</p>
            <p class="text-xs text-gray-500">${category} • ${date}</p>
          </div>
          <p class="font-semibold">₦${parseFloat(amount).toLocaleString()}</p>
        `;

        // Remove "no expenses" text if present
        if (expenseList.children.length === 1 && expenseList.children[0].tagName === "P") {
          expenseList.innerHTML = "";
        }

        expenseList.appendChild(item);

        showAlert("Expense added successfully!");

        form.reset();
      });