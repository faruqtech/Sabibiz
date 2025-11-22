
      // MOBILE MENU TOGGLE
      const menuBtn = document.getElementById("menuBtn");
      const mobileMenu = document.getElementById("mobileMenu");

      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });

      // ALERT POPUP
      function showAlert(message, type = "success") {
        const popup = document.createElement("div");
        popup.className =
          "fixed top-5 right-5 px-4 py-3 rounded-xl shadow-lg text-white text-sm z-50 " +
          (type === "success" ? "bg-green-600" : "bg-red-600");

        popup.textContent = message;
        document.body.appendChild(popup);

        setTimeout(() => popup.remove(), 2000);
      }

      // SAVE SALE FUNCTIONALITY
      const saveBtn = document.getElementById("saveBtn");
      const salesBody = document.getElementById("salesBody");

      saveBtn.addEventListener("click", () => {
        const item = document.getElementById("item").value.trim();
        const amount = document.getElementById("amount").value.trim();
        const quantity = document.getElementById("quantity").value.trim();
        const date = document.getElementById("date").value;
        const payment = document.getElementById("paymentMethod").value;

        if (!item || !amount || !quantity || !date || !payment) {
          showAlert("Please fill all fields", "error");
          return;
        }

        const row = document.createElement("tr");
        row.className = "border-b";

        row.innerHTML = `
          <td class="py-3 px-4 whitespace-normal">${item}</td>
          <td class="py-3 px-4">₦${parseFloat(amount).toLocaleString()}</td>
          <td class="py-3 px-4">${quantity}</td>
          <td class="py-3 px-4">${date}</td>
          <td class="py-3 px-4">${payment}</td>
        `;

        salesBody.appendChild(row);

        showAlert("Sale added successfully!");

        // RESET FORM
        document.getElementById("salesForm").reset();
      });