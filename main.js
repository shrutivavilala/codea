document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("start-screen");
    const lessonScreen = document.getElementById("lesson-screen");
    const customerScreen = document.getElementById("customer-screen");
    const codingScreen = document.getElementById("coding-screen");

    const startButton = document.getElementById("start-button");
    const startLessonButton = document.getElementById("start-lesson-button");
    const makeDrinkButton = document.getElementById("make-drink-button");
    const nextOrderButton = document.getElementById("next-order-button");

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

    const lesson2Screen = document.getElementById("lesson2-screen");
    const lesson2Title = document.getElementById("lesson2-title");
    const lesson2Text = document.getElementById("lesson2-text");
    const lesson2Progress = document.getElementById("lesson2-progress");
    const lesson2PrevButton = document.getElementById("lesson2-prev-button");
    const lesson2NextButton = document.getElementById("lesson2-next-button");
    const startLesson2Button = document.getElementById("start-lesson2-button");

    const lesson2CustomerScreen = document.getElementById("lesson2-customer-screen");
    const lesson2CodingScreen = document.getElementById("lesson2-coding-screen");

    const lesson2CustomerArea = document.getElementById("lesson2-customer-area");
    const lesson2CustomerImage = document.getElementById("lesson2-customer-image");
    const lesson2SpeechText = document.getElementById("lesson2-speech-text");
    const lesson2MakeDrinkButton = document.getElementById("lesson2-make-drink-button");

    const lesson2CodeInput = document.getElementById("lesson2-code-input");
    const lesson2CheckCodeButton = document.getElementById("lesson2-check-code-button");
    const lesson2ResetCodeButton = document.getElementById("lesson2-reset-code-button");
    const lesson2FeedbackText = document.getElementById("lesson2-feedback-text");
    const lesson2DrinkStack = document.getElementById("lesson2-drink-stack");
    const lesson2CodingOrder = document.getElementById("lesson2-coding-order");
    const lesson2NextOrderButton = document.getElementById("lesson2-next-order-button");

    let isRunning = false;
    let currentOrderIndex = 0;

    let currentLesson2Slide = 0;
    let lesson2IsRunning = false;
    let currentLesson2OrderIndex = 0;
    let hiddenMoney = 0;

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

    const lesson2Orders = [
        {
            customerPath: "assets/customers/customer1/happy.PNG",
            speech: "idk how much money i have, but if i have more than 5 bucks add boba. if not, don't ♡",
            codingText: "rule: if money > 5, add boba",
            tea: "milk tea",
            topping: "boba",
            conditionLine: "if money > 5",
            operator: ">",
            threshold: 5
        },
        {
            customerPath: "assets/customers/customer2/happy.PNG",
            speech: "idk how much money i have, but if i have at least 7 dollars add whipped cream ♡",
            codingText: "rule: if money >= 7, add whipped cream",
            tea: "fruit tea",
            topping: "whipped cream",
            conditionLine: "if money >= 7",
            operator: ">=",
            threshold: 7
        },
        {
            customerPath: "assets/customers/customer3/happy.PNG",
            speech: "idk how much money i have, but if i have less than 5 dollars add boba ♡",
            codingText: "rule: if money < 5, add boba",
            tea: "matcha",
            topping: "boba",
            conditionLine: "if money < 5",
            operator: "<",
            threshold: 5
        }
    ];

    function showScreen(screenToShow) {
        document.querySelectorAll(".screen").forEach((screen) => {
            screen.classList.remove("active-screen");
        });

        screenToShow.classList.add("active-screen");
    }

    function wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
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

    function addCupBase(targetStack = drinkStack) {
        const cupLayer = document.createElement("img");
        cupLayer.src = "assets/drinks/cup/cup.svg";
        cupLayer.className = "drink-cup-layer";
        targetStack.appendChild(cupLayer);
    }

    function addTeaLayer(tea, targetStack = drinkStack) {
        if (!tea) {
            return;
        }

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
        targetStack.appendChild(teaLayer);
    }

    function addToppingLayer(topping, targetStack = drinkStack) {
        if (!topping) {
            return;
        }

        const toppingLayer = document.createElement("img");

        if (topping === "boba") {
            toppingLayer.src = "assets/drinks/toppings/boba.svg";
            toppingLayer.className = "drink-boba-layer";
        }

        if (topping === "whipped cream") {
            toppingLayer.src = "assets/drinks/toppings/whipped cream.svg";
            toppingLayer.className = "drink-whipped-cream-layer";
        }

        targetStack.appendChild(toppingLayer);
    }

    function addCupOutline(targetStack = drinkStack) {
        const outlineLayer = document.createElement("img");
        outlineLayer.src = "assets/drinks/cup/cup outline.svg";
        outlineLayer.className = "drink-outline-layer";
        targetStack.appendChild(outlineLayer);
    }

    function addLid(targetStack = drinkStack) {
        const lidLayer = document.createElement("img");
        lidLayer.src = "assets/drinks/cup/lid.svg";
        lidLayer.className = "drink-lid-layer";
        targetStack.appendChild(lidLayer);
    }

    function addStraw(targetStack = drinkStack) {
        const strawLayer = document.createElement("img");
        strawLayer.src = "assets/drinks/cup/straw.svg";
        strawLayer.className = "drink-straw-layer";
        targetStack.appendChild(strawLayer);
    }

    function resetDrink() {
        drinkStack.innerHTML = "";
        addCupBase(drinkStack);
        addCupOutline(drinkStack);
    }

    function renderDrink(tea, topping, finished) {
        drinkStack.innerHTML = "";

        addCupBase(drinkStack);
        addTeaLayer(tea, drinkStack);
        addToppingLayer(topping, drinkStack);
        addCupOutline(drinkStack);

        if (finished) {
            addLid(drinkStack);
            addStraw(drinkStack);
        }
    }

    function getLines() {
        return codeInput.value
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line.length > 0);
    }

    async function runCodeStepByStep() {
        if (isRunning) {
            return;
        }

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

        for (const line of lines) {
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

                /* ===== lesson 2 additions start ===== */
                currentLesson2Slide = 0;
                renderLesson2Slide();
                showScreen(lesson2Screen);
                /* ===== lesson 2 additions end ===== */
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

    function getCurrentLesson2Order() {
        return lesson2Orders[currentLesson2OrderIndex];
    }

    function evaluateMoneyCondition(operator, threshold, money) {
        if (operator === ">") {
            return money > threshold;
        }

        if (operator === ">=") {
            return money >= threshold;
        }

        if (operator === "<") {
            return money < threshold;
        }

        return false;
    }

    function loadCurrentLesson2OrderIntoScreens() {
        const order = getCurrentLesson2Order();

        lesson2CustomerImage.src = order.customerPath;
        lesson2SpeechText.textContent = order.speech;
        lesson2CodingOrder.textContent = order.codingText;
    }

    function resetLesson2Drink() {
        lesson2DrinkStack.innerHTML = "";
        addCupBase(lesson2DrinkStack);
        addCupOutline(lesson2DrinkStack);
    }

    function renderLesson2Drink(tea, topping, finished) {
        lesson2DrinkStack.innerHTML = "";

        addCupBase(lesson2DrinkStack);
        addTeaLayer(tea, lesson2DrinkStack);
        addToppingLayer(topping, lesson2DrinkStack);
        addCupOutline(lesson2DrinkStack);

        if (finished) {
            addLid(lesson2DrinkStack);
            addStraw(lesson2DrinkStack);
        }
    }

    function getLesson2Lines() {
        return lesson2CodeInput.value
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line.length > 0);
    }

    function prepareLesson2CustomerScreen() {
        hiddenMoney = Math.floor(Math.random() * 10) + 1;
        loadCurrentLesson2OrderIntoScreens();
        lesson2MakeDrinkButton.style.display = "none";

        lesson2CustomerArea.classList.remove("walk-in");
        void lesson2CustomerArea.offsetWidth;
        lesson2CustomerArea.classList.add("walk-in");

        setTimeout(() => {
            lesson2MakeDrinkButton.style.display = "block";
        }, 2000);
    }

    async function runLesson2CodeStepByStep() {
        if (lesson2IsRunning) {
            return;
        }

        lesson2IsRunning = true;
        lesson2CheckCodeButton.disabled = true;
        lesson2ResetCodeButton.disabled = true;
        lesson2NextOrderButton.style.display = "none";

        const lines = getLesson2Lines();
        const currentOrder = getCurrentLesson2Order();

        let currentTea = null;
        let currentTopping = null;
        let madeDrink = false;
        let invalidLine = null;
        let typedConditionLine = null;
        let pendingConditionResult = null;

        lesson2FeedbackText.textContent = "checking your code... ♡";
        resetLesson2Drink();
        await wait(500);

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            if (line === 'addTea("milk tea")') {
                currentTea = "milk tea";
                lesson2FeedbackText.textContent = "adding milk tea...";
                renderLesson2Drink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTea("fruit tea")') {
                currentTea = "fruit tea";
                lesson2FeedbackText.textContent = "adding fruit tea...";
                renderLesson2Drink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === 'addTea("matcha")') {
                currentTea = "matcha";
                lesson2FeedbackText.textContent = "adding matcha...";
                renderLesson2Drink(currentTea, currentTopping, false);
                await wait(700);
                continue;
            }

            if (line === "if money > 5" || line === "if money >= 7" || line === "if money < 5") {
                typedConditionLine = line;

                if (line === "if money > 5") {
                    pendingConditionResult = hiddenMoney > 5;
                }

                if (line === "if money >= 7") {
                    pendingConditionResult = hiddenMoney >= 7;
                }

                if (line === "if money < 5") {
                    pendingConditionResult = hiddenMoney < 5;
                }

                lesson2FeedbackText.textContent = "checking the money rule...";
                await wait(700);
                continue;
            }

            if (line === 'addTopping("boba")') {
                if (pendingConditionResult === null || pendingConditionResult === true) {
                    currentTopping = "boba";
                }

                lesson2FeedbackText.textContent = "checking whether to add boba...";
                renderLesson2Drink(currentTea, currentTopping, false);
                pendingConditionResult = null;
                await wait(700);
                continue;
            }

            if (line === 'addTopping("whipped cream")') {
                if (pendingConditionResult === null || pendingConditionResult === true) {
                    currentTopping = "whipped cream";
                }

                lesson2FeedbackText.textContent = "checking whether to add whipped cream...";
                renderLesson2Drink(currentTea, currentTopping, false);
                pendingConditionResult = null;
                await wait(700);
                continue;
            }

            if (line === "makeDrink()") {
                madeDrink = true;
                lesson2FeedbackText.textContent = "finishing the drink...";
                renderLesson2Drink(currentTea, currentTopping, true);
                await wait(700);
                continue;
            }

            invalidLine = line;
            break;
        }

        const shouldAddTopping = evaluateMoneyCondition(
            currentOrder.operator,
            currentOrder.threshold,
            hiddenMoney
        );

        if (invalidLine) {
            lesson2FeedbackText.textContent = `this command doesn't exist: ${invalidLine}`;
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (!currentTea) {
            lesson2FeedbackText.textContent = "you forgot to add a tea (｡•́︿•̀｡)";
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (!typedConditionLine) {
            lesson2FeedbackText.textContent = "you forgot the if statement (｡•́︿•̀｡)";
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (!madeDrink) {
            lesson2FeedbackText.textContent = "you forgot to use makeDrink() (｡•́︿•̀｡)";
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (currentTea !== currentOrder.tea) {
            lesson2FeedbackText.textContent = `the tea is wrong — the customer wanted ${currentOrder.tea} ♡`;
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (typedConditionLine !== currentOrder.conditionLine) {
            lesson2FeedbackText.textContent = "the if statement rule is wrong (｡•́︿•̀｡)";
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (shouldAddTopping && currentTopping !== currentOrder.topping) {
            lesson2FeedbackText.textContent = `i had $${hiddenMoney}, so i should have gotten ${currentOrder.topping} (｡•́︿•̀｡)`;
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (!shouldAddTopping && currentTopping !== null) {
            lesson2FeedbackText.textContent = `i had $${hiddenMoney}, so i should not have gotten a topping (｡•́︿•̀｡)`;
            lesson2IsRunning = false;
            lesson2CheckCodeButton.disabled = false;
            lesson2ResetCodeButton.disabled = false;
            return;
        }

        if (shouldAddTopping) {
            lesson2FeedbackText.textContent = `i had $${hiddenMoney}, so i got ${currentOrder.topping} ♡`;
        } else {
            lesson2FeedbackText.textContent = `i had $${hiddenMoney}, so i skipped the topping today ♡`;
        }

        if (currentLesson2OrderIndex < lesson2Orders.length - 1) {
            lesson2NextOrderButton.style.display = "inline-block";
        } else {
            lesson2FeedbackText.textContent += " yayy! lesson 2 complete ♡";
        }

        lesson2IsRunning = false;
        lesson2CheckCodeButton.disabled = false;
        lesson2ResetCodeButton.disabled = false;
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
        if (isRunning) {
            return;
        }

        codeInput.value = "";
        feedbackText.textContent = "";
        nextOrderButton.style.display = "none";
        resetDrink();
    });

    nextOrderButton.addEventListener("click", () => {
        if (currentOrderIndex < orders.length - 1) {
            currentOrderIndex += 1;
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
        currentLesson2OrderIndex = 0;
        prepareLesson2CustomerScreen();
        showScreen(lesson2CustomerScreen);
    });

    lesson2MakeDrinkButton.addEventListener("click", () => {
        loadCurrentLesson2OrderIntoScreens();
        showScreen(lesson2CodingScreen);
        lesson2CodeInput.value = "";
        lesson2FeedbackText.textContent = "";
        lesson2NextOrderButton.style.display = "none";
        resetLesson2Drink();
    });

    lesson2CheckCodeButton.addEventListener("click", async () => {
        await runLesson2CodeStepByStep();
    });

    lesson2ResetCodeButton.addEventListener("click", () => {
        if (lesson2IsRunning) {
            return;
        }

        lesson2CodeInput.value = "";
        lesson2FeedbackText.textContent = "";
        lesson2NextOrderButton.style.display = "none";
        resetLesson2Drink();
    });

    lesson2NextOrderButton.addEventListener("click", () => {
        if (currentLesson2OrderIndex < lesson2Orders.length - 1) {
            currentLesson2OrderIndex += 1;
            showScreen(lesson2CustomerScreen);
            prepareLesson2CustomerScreen();
        }
    });

    renderLesson2Slide();
    resetLesson2Drink();

    resetDrink();
});