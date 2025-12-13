var rewards = [
    "$10 Cash", "$20 Cash","$50 Cash","$100 Cash","$250 Cash","$500 Cash",
    "Amazon Gift Card $10","Amazon Gift Card $25","Amazon Gift Card $50",
    "1 Month Netflix Subscription","3 Months Netflix Subscription",
    "Spotify Premium 1 Month","Disney+ 1 Month Subscription","iPhone 15",
    "Sony WH-1000XM5 Headphones","Apple AirPods Pro","Apple Watch Series 9",
    "PlayStation 5","Nintendo Switch","Smart TV 43 inch","Bluetooth Speaker",
    "Gaming Mouse","Mechanical Keyboard","Fitness Band","Gold Coin 1g","Air Fryer",
    "Microwave Oven","Flight Ticket (Domestic)","Hotel Stay (2 Nights)",
    "Movie Tickets for 2","Grocery Voucher $20","Grocery Voucher $50","Fuel Card $25",
    "Fuel Card $50","Uber Ride Credit $10","Dominos Meal Voucher","Starbucks Gift Card $10","Gym Membership 1 Month","Spa & Massage Voucher", "T-Shirt","Hoodie",
    "Bluetooth Earbuds","Portable Power Bank","Wireless Charger","Amazon Echo Dot",
    "VR Headset (Basic)","Backpack","Sunglasses","Gift Hamper","Mystery Box Reward"];

    const transition=new Audio('./trasition.wav')
    const success=new Audio('./success.wav');
// console.log(rewards);
let lottery=document.getElementById("lottery-box");
let p=document.getElementById("para");
let button=document.getElementById("btn");


rewards.forEach((element,index) => {
    let html=`<div class="prizes" id=${index + 1}>${index + 1}. ${element}</div>`;
    lottery.insertAdjacentHTML("beforeend",html);
}); 
    button.addEventListener('click', function () {

    // Disable button to prevent multiple clicks
    button.disabled = true;
    button.classList.add("disabled");

    // Remove previous winning markers
    for (let i = 1; i <= rewards.length; i++) {
        document.getElementById(i).classList.remove("winning");
    }

    p.textContent = "please wait....";

    let seconds = 0;

    const interval = setInterval(function () {
        seconds++;
    
        const random = Math.floor(Math.random() * rewards.length) + 1;

        // Clear previous highlights
        for (let i = 1; i <= rewards.length; i++) {
            document.getElementById(i).classList.remove("highlight");
        }
        transition.pause;
        transition.currentTime=0;
        transition.play();

        // Add highlight to random box
        document.getElementById(random).classList.add("highlight");

        // Stop after 10 seconds
        if (seconds === 10) {

            const count = Math.floor(Math.random() * rewards.length) + 1;
            const prize = `You got number ${count}, and reward is ( ${rewards[count - 1]} )`;

            success.pause;
            success.currentTime=0;
            success.play();

            // Clear highlight from all
            for (let i = 1; i <= rewards.length; i++) {
                document.getElementById(i).classList.remove("highlight");
            }

            // Add winning class
            document.getElementById(count).classList.add("winning");

            // jsConfetti.addConfetti({emojis: ['🌈', '⚡️', '💥', '✨', '💫', '🌸'],});

            p.textContent = prize;
            clearInterval(interval);
        
            // Re-enable the button
            button.disabled = false;
            button.classList.remove("disabled");
        }

    }, 1000);
});




