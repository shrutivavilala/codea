document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("start-screen");
    const lessonScreen = document.getElementById("lesson-screen");
    const customerScreen = document.getElementById("customer-screen");
    const codingScreen = document.getElementById("coding-screen");

    const startButton = document.getElementById("start-button");
    const startLessonButton = document.getElementById("start-lesson-button");
    const makeDrinkButton = document.getElementById("make-drink-button");
    const nextOrderButton = document.getElementById("next-order-button");
    const lesson2Screen = document.getElementById("lesson2-screen");

    const lesson2Title = document.getElementById("lesson2-title");
    const lesson2Text = document.getElementById("lesson2-text");
    const lesson2Progress = document.getElementById("lesson2-progress");
    const lesson2PrevButton = document.getElementById("lesson2-prev-button");
    const lesson2NextButton = document.getElementById("lesson2-next-button");
    const startLesson2Button = document.getElementById("start-lesson2-button");
    
    const customerArea = document.getElementById("customer-area");
    const customerImage = document.getElementById("customer-image");
    const speechText = document.getElementById("speech-text");
    const codingOrder = document.getElementById("coding-order");

    const codeInput = document.getElementById("code-input");
    const checkCodeButton = document.getElementById("check-code-button");
    const resetCodeButton = document.getElementById("reset-code-button");
    const feedbackText = document.getElementById("feedback-text");
    const drinkStack = document.getElementById("drink-stack");

    const bgMusic = document.getElementById("bg-music");

    let isRunning = false;
    let currentOrderIndex = 0;
    let currentLesson2Slide = 0;


    const lesson2Slides = [
    {
        title: "lesson 2: if statements ♡",
        text: `an if statement lets your code make a choice.<br><br>
        if something is true, the code does the action.<br>
        if it is false, the code skips it.`
            },
    {
        title: "how it works ♡",
        text: `your code checks a condition.<br><br>
        example:<br>
        if money > 5<br>
        addTopping("boba")`
    },
    {
        title: "what that means ♡",
        text: `if the condition is true, the action happens.<br><br>
        if the condition is false, the action is skipped.`
    },
    {
        title: "in this lesson ♡",
        text: `the customer might say:<br><br>
        "idk how much money i have, but if i have more than 5 bucks add boba. if not, don't."<br><br>
        your code will decide what happens.`
    }
];


    const orders = [
        {
            customerPath: "assets/customers/customer1/happy.PNG",
            speech: "can i get a milk tea with boba?",
            codingText: "order: milk tea + boba",
            tea: "milk tea",
            topping: "boba"
        },
        {
            customerPath: "assets/customers/customer2/happy.PNG",
            speech: "can i get a fruit tea with whipped cream?",
            codingText: "order: fruit tea + whipped cream",
            tea: "fruit tea",
            topping: "whipped cream"
        },
        {
            customerPath: "assets/customers/customer3/happy.PNG",
            speech: "can i get a matcha with boba?",
            codingText: "order: matcha + boba",
            tea: "matcha",
            topping: "boba"
        },
        {
            customerPath: "assets/customers/customer4/happy.PNG",
            speech: "can i get a milk tea with whipped cream?",
            codingText: "order: milk tea + whipped cream",
            tea: "milk tea",
            topping: "whipped cream"
        }
    ];

    function showScreen(screenToShow) {
        document.querySelectorAll(".screen").forEach(screen => {
            screen.classList.remove("active-screen");
        });
        screenToShow.classList.add("active-screen");
    }

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function playMusic() {
        if (bgMusic) {
            bgMusic.volume = 0.4;
            bgMusic.play().catch(() => {});
        }
    }

    function renderLesson2Slide() {
        const slide = lesson2Slides[currentLesson2Slide];

        lesson2Title.innerHTML = slide.title;
        lesson2Text.innerHTML = slide.text;
        lesson2Progress.textContent = `slide ${currentLesson2Slide + 1} of ${lesson2Slides.length}`;

    if (currentLesson2Slide === 0) {
        lesson2PrevButton.style.display = "none";
    } else {
        lesson2PrevButton.style.display = "inline-block";
    }

    if (currentLesson2Slide === lesson2Slides.length - 1) {
        lesson2NextButton.style.display = "none";
        startLesson2Button.style.display = "inline-block";
    } else {
        lesson2NextButton.style.display = "inline-block";
        startLesson2Button.style.display = "none";
    }
}

    function getCurrentOrder() {
        return orders[currentOrderIndex];
    }

    function loadCurrentOrderIntoScreens() {
        const order = getCurrentOrder();
        customerImage.src = order.customerPath;
        speechText.textContent = order.speech;
        codingOrder.textContent = order.codingText;
    }

    function addCupBase() {
        const cupLayer = document.createElement("img");
        cupLayer.src = "assets/drinks/cup/cup.svg";
        cupLayer.className = "drink-cup-layer";
        drinkStack.appendChild(cupLayer);
    }

    function addTeaLayer(tea) {
        if (!tea) return;
        const teaLayer = document.createElement("img");

        if (tea === "milk tea") {
            teaLayer.src = "assets/drinks/teas/milktea/milktea 100%.svg";
        }
        if (tea === "fruit tea") {
            teaLayer.src = "assets/drinks/teas/fruittea/fruittea 100%.svg";
        }
        if (tea === "matcha") {
            teaLayer.src = "assets/drinks/teas/matcha/matcha 100%.svg";
        }

        teaLayer.className = "drink-fill-layer";
        drinkStack.appendChild(teaLayer);
    }

    function addToppingLayer(topping) {
        if (!topping) return;
        const toppingLayer = document.createElement("img");

        if (topping === "boba") {
            toppingLayer.src = "assets/drinks/toppings/boba.svg";
            toppingLayer.className = "drink-boba-layer";
        }
        if (topping === "whipped cream") {
            toppingLayer.src = "assets/drinks/toppings/whipped cream.svg";
            toppingLayer.className = "drink-whipped-cream-layer";
        }

        drinkStack.appendChild(toppingLayer);
    }

    function addCupOutline() {
        const outlineLayer = document.createElement("img");
        outlineLayer.src = "assets/drinks/cup/cup outline.svg";
        outlineLayer.className = "drink-outline-layer";
        drinkStack.appendChild(outlineLayer);
    }

    function addLid() {
        const lidLayer = document.createElement("img");
        lidLayer.src = "assets/drinks/cup/lid.svg";
        lidLayer.className = "drink-lid-layer";
        drinkStack.appendChild(lidLayer);
    }

    function addStraw() {
        const strawLayer = document.createElement("img");
        strawLayer.src = "assets/drinks/cup/straw.svg";
        strawLayer.className = "drink-straw-layer";
        drinkStack.appendChild(strawLayer);
    }

    function resetDrink() {
        drinkStack.innerHTML = "";
        addCupBase();
        addCupOutline();
    }

    function renderDrink(tea, topping, finished) {
        drinkStack.innerHTML = "";
        addCupBase();
        addTeaLayer(tea);
        addToppingLayer(topping);
        addCupOutline();
        if (finished) {
            addLid();
            addStraw();
        }
    }

    function getLines() {
        return codeInput.value
            .split("\n")
            .map(line => line.trim())
            .filter(line => line.length > 0);
    }

    async function runCodeStepByStep() {
        if (isRunning) return;

        isRunning = true;
        checkCodeButton.disabled = true;
        resetCodeButton.disabled = true;
        nextOrderButton.style.display = "none";

        const lines = getLines();
        const currentOrder = getCurrentOrder();

        let currentTea = null;
        let currentTopping = null;
        let madeDrink = false;
        let invalidLine = null;

        feedbackText.textContent = "checking your code... ♡";
        resetDrink();
        await wait(500);

        for (let line of lines) {
            if (line === 'addTea("milk tea")') {
                currentTea = "milk tea";
                feedbackText.textContent = "adding milk tea...";
                renderDrink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTea("fruit tea")') {
                currentTea = "fruit tea";
                feedbackText.textContent = "adding fruit tea...";
                renderDrink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTea("matcha")') {
                currentTea = "matcha";
                feedbackText.textContent = "adding matcha...";
                renderDrink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTopping("boba")') {
                currentTopping = "boba";
                feedbackText.textContent = "adding boba...";
                renderDrink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTopping("whipped cream")') {
                currentTopping = "whipped cream";
                feedbackText.textContent = "adding whipped cream...";
                renderDrink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === "makeDrink()") {
                madeDrink = true;
                feedbackText.textContent = "finishing the drink...";
                renderDrink(currentTea, currentTopping, true);
                await wait(700);
                continue;
            }

            invalidLine = line;
            break;
        }

        if (invalidLine) {
            feedbackText.textContent = `this command doesn't exist: ${invalidLine}`;
        } else if (!currentTea) {
            feedbackText.textContent = "you forgot to add a tea (｡•́︿•̀｡)";
        } else if (!currentTopping) {
            feedbackText.textContent = "you forgot to add a topping (｡•́︿•̀｡)";
        } else if (!madeDrink) {
            feedbackText.textContent = "you forgot to use makeDrink() (｡•́︿•̀｡)";
            renderDrink(currentTea, currentTopping, false);
        } else if (currentTea !== currentOrder.tea) {
            feedbackText.textContent = `the order is wrong — the customer wanted ${currentOrder.tea} ♡`;
        } else if (currentTopping !== currentOrder.topping) {
            feedbackText.textContent = `the order is wrong — the customer wanted ${currentOrder.topping} ♡`;
        } else {
            feedbackText.textContent = "yayy! the order is correct ♡";
            if (currentOrderIndex < orders.length - 1) {
                nextOrderButton.style.display = "inline-block";
            } else {
                feedbackText.textContent = "yayy! lesson 1 complete ♡";
                await wait(1400);
                currentLesson2Slide = 0;
                renderLesson2Slide();
                showScreen(lesson2Screen);
            }
        }

        isRunning = false;
        checkCodeButton.disabled = false;
        resetCodeButton.disabled = false;
    }

    function prepareCustomerScreen() {
        loadCurrentOrderIntoScreens();
        makeDrinkButton.style.display = "none";
        customerArea.classList.remove("walk-in");
        void customerArea.offsetWidth;
        customerArea.classList.add("walk-in");

        setTimeout(() => {
            makeDrinkButton.style.display = "block";
        }, 2000);
    }

    startButton.addEventListener("click", () => {
        playMusic();
        showScreen(lessonScreen);
    });

    startLessonButton.addEventListener("click", () => {
        currentOrderIndex = 0;
        prepareCustomerScreen();
        showScreen(customerScreen);
    });

    makeDrinkButton.addEventListener("click", () => {
        loadCurrentOrderIntoScreens();
        showScreen(codingScreen);
        codeInput.value = "";
        feedbackText.textContent = "";
        nextOrderButton.style.display = "none";
        resetDrink();
    });

    checkCodeButton.addEventListener("click", async () => {
        await runCodeStepByStep();
    });

    resetCodeButton.addEventListener("click", () => {
        if (isRunning) return;
        codeInput.value = "";
        feedbackText.textContent = "";
        nextOrderButton.style.display = "none";
        resetDrink();
    });

    nextOrderButton.addEventListener("click", () => {
        if (currentOrderIndex < orders.length - 1) {
            currentOrderIndex++;
            showScreen(customerScreen);
            prepareCustomerScreen();
        }
    });

    lesson2NextButton.addEventListener("click", () => {
    if (currentLesson2Slide < lesson2Slides.length - 1) {
        currentLesson2Slide += 1;
        renderLesson2Slide();
    }
});

lesson2PrevButton.addEventListener("click", () => {
    if (currentLesson2Slide > 0) {
        currentLesson2Slide -= 1;
        renderLesson2Slide();
    }
});

startLesson2Button.addEventListener("click", () => {
    alert("next: lesson 2 gameplay ♡");
});
    renderLesson2Slide();
    resetDrink();
});