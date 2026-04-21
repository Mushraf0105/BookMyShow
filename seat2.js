let maxSelectable = 0; // user limit from dropdown

//show time
document.querySelectorAll('.time-slot').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.time-slot').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        const time = button.getAttribute('data-time');
    });
});

//for premimum seat 
const premiumRows = ['R', 'Q', 'P', 'O', 'N', 'M', 'L', 'K', 'J', 'I', 'H', 'G', 'F', 'E'];  //Define row labels
const premiumSeats = document.getElementById('premium-seats');
let premiumSeatData = {}; //Create a data store

const premiumUnavailable = ['R5', 'P12', 'M3', 'J7', 'E10',];  //some seat are unavailable

premiumRows.forEach(row => {
    for (let i = 1; i <= 24; i++) {
        const seatId = `${row}${i}`;  //Create seat ID like 'R1', 'P10'
        const seat = document.createElement('div');       //create a new <div> element (each seat)         
        seat.classList.add('seat');
        seat.textContent = i;  // Show seat number inside the div
        seat.dataset.row = row;
        seat.dataset.seat = i;
        seat.dataset.section = 'premium';

        if (premiumUnavailable.includes(seatId)) {
            seat.classList.add('unavailable');
        } else {
            seat.classList.add('available');
            premiumSeatData[seatId] = false;     //Add click event to toggle selection and update price
            seat.addEventListener('click', () => {
                toggleSeat(seat, premiumSeatData);
                updateSelectedCount();
            });
        }

        premiumSeats.appendChild(seat);
    }
});

const executiveRows = ['D', 'C', 'B', 'A'];
const executiveSeats = document.getElementById('executive-seats');
let executiveSeatData = {};

const executiveUnavailable = ['C10', 'B14', 'A5', 'D5', 'D10', 'D12', 'D11', 'D1', 'D22'];

executiveRows.forEach(row => {
    for (let i = 1; i <= 16; i++) {
        const seatId = `${row}${i}`;
        const seat = document.createElement('div');
        seat.classList.add('seat');
        seat.textContent = i;
        seat.dataset.row = row;
        seat.dataset.seat = i;
        seat.dataset.section = 'executive';
        if (executiveUnavailable.includes(seatId)) {
            seat.classList.add('unavailable');
        } else {
            seat.classList.add('available');
            executiveSeatData[seatId] = false;
            seat.addEventListener('click', () => {
                toggleSeat(seat, executiveSeatData);
                updateSelectedCount();
            });
        }

        executiveSeats.appendChild(seat);
    }
});

//for select number of people or seat.
function toggleSeat(seat, seatData) {
    const seatId = `${seat.dataset.row}${seat.dataset.seat}`;

    const selectedSeats = document.querySelectorAll('.seat.selected');
    if (!seat.classList.contains('selected') && selectedSeats.length >= maxSelectable) {
        alert(`Select no. of people ${maxSelectable} seat(s).`);
        return;
    }

    if (seat.classList.contains('available')) {
        seat.classList.toggle('selected');
        seatData[seatId] = !seatData[seatId];
        updateSelectedCount();
    }
}
document.getElementById('numPeople').addEventListener('change', (e) => {
    maxSelectable = parseInt(e.target.value);
    const selectedSeats = document.querySelectorAll('.seat.selected');
    if (selectedSeats.length > maxSelectable) {
        selectedSeats.forEach(seat => seat.classList.remove('selected'));
    }

    updateSelectedCount();
});

// FOR COUNT PRICE AND NUMBER OF SEAT
function updateSelectedCount() {
    const selectedSeats = document.querySelectorAll('.seat.selected');

    let premiumCount = 0;
    let executiveCount = 0;
    let totalPrice = 0;

    selectedSeats.forEach(seat => {
        const section = seat.dataset.section;

        if (section === 'premium') {
            premiumCount++;
            totalPrice += 500;
        } else if (section === 'executive') {
            executiveCount++;
            totalPrice += 250;
        }
    });

    const totalSelected = premiumCount + executiveCount;

    document.getElementById('seat-count').textContent = totalSelected;
    document.getElementById('total-price').textContent = totalPrice;
}


//for popup
let popup = document.getElementById("popup");
function openPopup() {
    popup.classList.add("open-popup");
}
function closePopup() {
    popup.classList.remove("open-popup");
}