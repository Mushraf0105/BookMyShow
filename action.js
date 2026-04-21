//For clickable card:-
window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.clickable-card').forEach(card => {  
        card.addEventListener('click', () => {
            const link = card.getAttribute('data-link');
            // if (link) window.location.href = link; :- (open in same tab)
            window.open(link, '_blank') //:-open in new tab
        });
    });
//for making number of seat:-
    let seats = document.querySelector(".all-seats");
    for (let i = 0; i < 59; i++) {
        let randint = Math.floor(Math.random() * 2);
        let booked = randint === 1 ? "booked" : "";

        seats.insertAdjacentHTML(   //for making checked seat unavailable/booked.
            "beforeend",
            `<input type="checkbox" name="tickets" id="s${i + 2}"/> 
        <label for="s${i + 2}" class="seat ${booked}"></label>`
        )
    }

    let tickets = seats.querySelectorAll("input");  //for count number of tickets
    tickets.forEach((ticket) => {
        ticket.addEventListener("change", () => {
            let amount = document.querySelector(".amount").innerHTML;
            let count = document.querySelector(".count").innerHTML;

            amount = Number(amount);
            count = Number(count);

            if (ticket.checked) {
                count += 1;
                amount += 200;
            }
            else {
                count -= 1;
                amount -= 200;
            }
            document.querySelector(".amount").innerHTML = amount;
            document.querySelector(".count").innerHTML = count;
        })
    })
});


let popup = document.getElementById("popup");   //to show popup
function openPopup() {
    popup.classList.add("open-popup");
}
function closePopup() {
    popup.classList.remove("open-popup"); 
}



