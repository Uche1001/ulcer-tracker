
// ===== Save Foods Permanently =====
const savedSafeFoods = JSON.parse(localStorage.getItem("safeFoods"));
const savedAvoidFoods = JSON.parse(localStorage.getItem("avoidFoods"));

const safeFoods = savedSafeFoods || [
   'Oatmeal',
   'Boiled Rice',
   'Banana',
   'Yoghurt',
   'Boiled Yam',
   "Vegetables"
 ];

const avoidFoods = savedAvoidFoods || [
   'Pepper',
   'Alcohol',
   'Coffee',
   'Fried Foods',
   'Spicy Sauce',
   'Carbonated Drinks'
];


function saveCustomFoods() {
  localStorage.setItem("customFoods", JSON.stringify(customFoods));
}


function saveFoods() {
  localStorage.setItem("safeFoods",JSON.stringify(safeFoods));
  localStorage.setItem("avoidFoods",JSON.stringify(avoidFoods));
}


function renderFoods() {
  const safeList = document.getElementById('safeFoods');
  const avoidList = document.getElementById("avoidFoods");

  safeFoods.forEach(food => {
    const li = document.createElement('li');
    li.textContent = food;
    li.className = "safe";
    safeList.appendChild(li);
  });

  avoidFoods.forEach(food => {
    const li = document.createElement('li');
    li.textContent = food;
    li.className = 'avoid';
    avoidList.appendChild(li);
  });
}


  function checkFood() {
    const food = document.getElementById("foodInput").value.trim();
    const result = document.getElementById("foodResult");

    if (!food) {
      result.textContent = "Please enter a food name";
      return;
    }

    if (safeFoods.map(f => f.toLowerCase()).includes(food.toLowerCase())) {
      result.textContent = '\u{2705} Safe for ulcers';
      result.style.color = 'green';
    }
    else if(avoidFoods.map(f => f.toLowerCase()).includes(food.toLowerCase())) {
      result.textContent = '\u{274C} Avoid this Food (ulcer trigger)';
      result.style.color = 'red';
    }
    else {
      result.textContent = '\u{26A0}\u{FE0F} Eat in moderation and observe symptoms';
      result.style.color = 'orange';
    }
  }


  // ===== Auto-Complete food Suggestions!! ====
  function updatefoodSuggestions() {
    const datalist = document.getElementById("foodSuggestions");
    datalist.innerHTML = "";
    const allFoods = [...safeFoods, ...avoidFoods];
    allFoods.forEach(food => {const option = document.createElement('option');
      option.value = food;
      datalist.appendChild(option);
    });
  }



  // ==== Meal Time Reminder ====
  function setReminder() {
    const time = document.getElementById('mealTime').value;
    if (!time) return;
    localStorage.setItem('mealTime', time);
    
    document.getElementById('reminderMsg').textContent = 'Meal reminder set for ${time}';
  }


  // ===== Symptom logging =====
  function logSymptom() {
    const pain = document.getElementById('painLevel').value;
    if (!pain) return;
    const logs = JSON.parse(localStorage.getItem('symptoms')) || [];
    logs.push({ date: new Date().toLocaleDateString(), pain });
    localStorage.setItem('symptoms', JSON.stringify(logs));

    document.getElementById('logMsg').textContent = 'Symptom saved';
  }


  let customFoods = JSON.parse(localStorage.getItem("customFoods")) || [];

  // ===== To Add Foods =====
  function addCustomFood() {
    const food = document.getElementById("customFood").value.trim();
    const type = document.getElementById("foodType").value;
    const msg = document.getElementById("msg");

    if (!food || !type) {
      msg.textContent = "Enter food and select type";
      msg.style.color = "orange";
      return;
    }

    const foodObj = { name: food, type };
    customFoods.push(foodObj);

    renderNewCustomFood(foodObj);

    customMsg.textContent = "\u{2705} Food added successfully";
    customMsg.style.color = "green";
    setTimeout(() => {
      customMsg.textContent = "";
    }, 3000); // clears message after 3 seconds


    document.getElementById("customFood").value = "";

    document.getElementById("foodType").value = "";
  }


  function renderNewCustomFood(foodObj, index) {
    const list = document.getElementById("customFoodList");
    const li = document.createElement("li");

    // Food name
    const foodText = document.createTextNode(foodObj.name);
    li.appendChild(foodText);

    // Badge
    const badge = document.createElement("span");
    badge.className = "badge " + foodObj.type;
    badge.textContent = foodObj.type === "safe" ? "safe " : "Avoid";

    // Delete Button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "\u274C";
    deleteButton.className = "delete-Button";

    deleteButton.onclick = function () {
      deleteCustomFood(index);
    };

    li.appendChild(badge);
    list.appendChild(deleteButton);
    list.appendChild(li);
  }

  function renderSavedCustomFoods() {
    document.getElementById("customFoodList").innerHTML = "";
    customFoods.forEach((food, index) => {
      renderNewCustomFood(food, index);
    });
  }


  // Delete function
  function deleteCustomFood(index) {
    customFoods.splice(index, 1);
    saveCustomFoods();
    document.getElementById("customFoodList").innerHTML = "";
    localStorage.setItem("customFoods", JSON.stringify(customFoods));
    renderSavedCustomFoods();
    updatefoodSuggestions();
  }
  

  renderFoods();
  renderSavedCustomFoods();
  updatefoodSuggestions();