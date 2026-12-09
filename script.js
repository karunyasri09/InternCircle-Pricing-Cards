const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

billingToggle.addEventListener("change", function () {

    prices.forEach(function (price) {

        if (billingToggle.checked) {
            price.innerHTML = "₹" + price.dataset.yearly + "<span>/year</span>";
        } else {
            price.innerHTML = "₹" + price.dataset.monthly + "<span>/month</span>";
        }

    });

});